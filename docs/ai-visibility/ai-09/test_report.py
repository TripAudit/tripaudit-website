import unittest
from report import PRE, POST, compare, score, sources, rate


def sample():
    return [dict(question=f"Q{i}", status="valid", mention="1", recommendation="", link="0")
            for i in range(1, 9)]


class ReportingTests(unittest.TestCase):
    def test_invalid_denominator(self):
        self.assertIsNone(rate(0, 0))
        self.assertEqual(rate(0, 4), 0)

    def test_incomplete(self):
        rows = sample()
        rows[0].update(status="failed", mention="", link="")
        rows[1].update(status="untested", mention="", link="")
        result = score(rows)
        self.assertEqual((result["valid"], result["attempted"]), (6, 7))
        self.assertEqual(result["mention_pct"], 100)
        self.assertIsNone(result["recommendation_pct"])
        self.assertEqual(result["link_pct"], 0)

    def test_duplicate(self):
        with self.assertRaises(ValueError):
            score(sample()[:-1] + sample()[:1])

    def test_impossible_recommendation(self):
        rows = sample()
        rows[0].update(mention="0", recommendation="1")
        with self.assertRaises(ValueError):
            score(rows)

    def test_windows(self):
        with self.assertRaises(ValueError):
            compare(dict(window=["2026-11-20", "2026-12-17"]), dict(window=POST))
        self.assertEqual(compare(dict(window=PRE, clicks=4), dict(window=POST, clicks=1)), {"clicks": -3})

    def test_source_boundaries(self):
        data = sources([dict(source=h, landing="/?secret=sensitive", sessions="2", engaged="1")
                        for h in ["chatgpt.com", "chatgpt.com.invalid", "google.com", "www.perplexity.ai"]])
        self.assertEqual(data["Unresolved | Home"]["sessions"], 4)
        self.assertEqual(data["ChatGPT | Home"]["sessions"], 2)
        self.assertIn("Perplexity | Home", data)
        self.assertNotIn("sensitive", str(data))

    def test_matched_guides(self):
        row = dict(clicks=0, impressions=10)
        a = dict(window=PRE, guides={"G01": row, "G02": None})
        b = dict(window=POST, guides={"G01": row, "G02": row})
        self.assertEqual(compare(a, b)["matched_ids"], ["G01"])
        self.assertEqual(compare(a, b)["matched_impressions"], 0)

    def test_wrong_segment(self):
        with self.assertRaises(ValueError):
            sources([dict(source="example.org", landing="/", sessions=1, engaged=2)])
