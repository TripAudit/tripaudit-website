"""Offline TourAudit measurement. Keep all inputs and printed results private."""
import argparse
import csv
import json
from datetime import date, timedelta
from pathlib import Path
from zipfile import ZipFile

GUIDES = Path(__file__).with_name("guides.txt").read_text().splitlines()
PRE = ("2026-11-21", "2026-12-18")
POST = ("2026-12-20", "2027-01-16")


def require(test, message):
    if not test:
        raise ValueError(message)


def rate(n, d):
    return round(100 * n / d, 3) if d else None


def count(value):
    n = int(value)
    require(n >= 0, "Negative count")
    return n


def search(path):
    with ZipFile(path) as z:
        def read(name):
            return z.read(name + ".csv").decode("utf-8-sig").splitlines()
        filters = list(csv.reader(read("Filters")))[1:]
        require(sorted(k for k, v in filters) == ["Date", "Search type"]
                and dict(filters)["Search type"].startswith("Web"), "Expected unfiltered Web export")
        daily = list(csv.DictReader(read("Chart")))
        pages = list(csv.DictReader(read("Pages")))
    dates = [date.fromisoformat(x["Date"]) for x in daily]
    require(dates and all(b - a == timedelta(days=1) for a, b in zip(dates, dates[1:])),
            "Missing or duplicate search dates")
    def totals(rows):
        imp = sum(count(x["Impressions"]) for x in rows)
        clicks = sum(count(x["Clicks"]) for x in rows)
        return dict(clicks=clicks, impressions=imp, ctr_pct=rate(clicks, imp))
    by_url = {x["Top pages"]: x for x in pages}
    require(len(by_url) == len(pages) and len(set(GUIDES)) == 19, "Duplicate or invalid page set")
    cohort = [by_url[u] for u in GUIDES if u in by_url]
    extra = [x for u, x in by_url.items()
             if u.startswith("https://www.touraudit.com/insights/") and u not in GUIDES]
    return dict(window=[dates[0].isoformat(), dates[-1].isoformat()], **totals(daily),
                original_rows=len(cohort), original_observed=totals(cohort) if cohort else None,
                other_guide_rows=len(extra), other_observed=totals(extra) if extra else None,
                guides={f"G{i:02}": totals([by_url[u]]) if u in by_url else None
                        for i, u in enumerate(GUIDES, 1)})


def traffic(path):
    lines = path.read_text(encoding="utf-8-sig").splitlines()
    def stamp(label):
        values = [s.split(": ", 1)[1] for s in lines if s.startswith("# " + label + " date: ")]
        require(len(values) == 1, "Expected a single GA4 date range")
        return date.fromisoformat(values[0]).isoformat()
    require("# Property: touraudit" in lines and "# All Users" in lines, "Check GA4 property and audience")
    rows = list(csv.DictReader(s for s in lines if not s.startswith("#")))
    key = "Session primary channel group (Default Channel Group)"
    require(rows and len({r[key] for r in rows}) == len(rows), "Expected one row per channel")
    sessions = sum(count(r["Sessions"]) for r in rows)
    ai = next((r for r in rows if r[key] == "AI Assistant"), None)
    result = dict(window=[stamp("Start"), stamp("End")], sessions=sessions,
                  ai_sessions=None, share_pct=None, engaged=None, engagement_pct=None)
    if ai:
        n, e = count(ai["Sessions"]), count(ai["Engaged sessions"])
        require(e <= n, "Invalid engagement count")
        result.update(ai_sessions=n, share_pct=rate(n, sessions), engaged=e, engagement_pct=rate(e, n))
    return result


def sources(rows):
    """Aggregate one private GA4 AI Assistant segment without printing raw URLs."""
    hosts = {"chatgpt.com": "ChatGPT", "chat.openai.com": "ChatGPT",
             "perplexity.ai": "Perplexity", "claude.ai": "Claude",
             "gemini.google.com": "Gemini", "copilot.microsoft.com": "Copilot"}
    groups = {}
    for row in rows:
        host = row["source"].lower().strip().rstrip(".")
        assistant = next((label for domain, label in hosts.items()
                          if host == domain or host.endswith("." + domain)), "Unresolved")
        path = row["landing"].split("?")[0].split("#")[0]
        url = "https://www.touraudit.com" + path
        landing = f"G{GUIDES.index(url)+1:02}" if url in GUIDES else (
            "Home" if path == "/" else "Other or unknown")
        key = assistant + " | " + landing
        n, e = count(row["sessions"]), count(row["engaged"])
        require(e <= n, "Invalid engagement count")
        group = groups.setdefault(key, dict(sessions=0, engaged=0))
        group["sessions"] += n
        group["engaged"] += e
    require(groups, "No source rows")
    return groups


def score(rows):
    ids = [row["question"] for row in rows]
    require(sorted(ids) == [f"Q{i}" for i in range(1, 9)], "Supply Q1 to Q8 exactly once")
    for row in rows:
        require(row["status"] in ("valid", "failed", "untested"), "Invalid answer status")
        flags = [row[key] for key in ("mention", "recommendation", "link")]
        require(all(x in ("0", "1", "") for x in flags), "Use 0, 1 or blank")
        if row["status"] != "valid":
            require(not any(flags), "Do not score unavailable answers")
        if row["recommendation"] == "1":
            require(row["mention"] == "1", "Recommendation needs a mention")
    valid = [r for r in rows if r["status"] == "valid"]
    attempted = sum(r["status"] != "untested" for r in rows)
    out = dict(valid=len(valid), attempted=attempted, coverage_pct=rate(len(valid), attempted))
    for key in ("mention", "recommendation", "link"):
        n = sum(r[key] == "1" for r in valid) if valid and all(r[key] for r in valid) else None
        out[key] = n
        out[key + "_pct"] = rate(n, len(valid)) if n is not None else None
    return out


def compare(a, b):
    require(tuple(a["window"]) == PRE and tuple(b["window"]) == POST,
            "Re-export the exact 28-day windows. Exclude release day.")
    delta = {k: round(b[k] - a[k], 3) if a[k] is not None and b[k] is not None else None
            for k in a if k not in ("window", "guides", "original_observed", "other_observed")}

    if "guides" in a:
        matched = [i for i in a["guides"] if a["guides"][i] and b["guides"][i]]
        delta["matched_ids"] = matched
        for metric in ("clicks", "impressions"):
            delta["matched_" + metric] = sum(
                b["guides"][i][metric] - a["guides"][i][metric] for i in matched
            ) if matched else None
    return delta


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("kind", choices=["search", "traffic", "answers", "sources"])
    parser.add_argument("file", type=Path)
    parser.add_argument("--after", type=Path)
    args = parser.parse_args()
    if args.kind in ("answers", "sources"):
        require(not args.after, "Run each export separately")
        with args.file.open(encoding="utf-8-sig", newline="") as f:
            report = (score if args.kind == "answers" else sources)(list(csv.DictReader(f)))
    else:
        parse = search if args.kind == "search" else traffic
        report = parse(args.file)
        if args.after:
            later = parse(args.after)
            report = dict(before=report, after=later, change=compare(report, later))
    print(json.dumps(report, indent=2))
