"""Rebuild index.html from the editable source (Python 3, no dependencies)."""
from pathlib import Path
from collections import Counter
import json

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
questions = json.loads((SRC / "questions.json").read_text(encoding="utf-8"))
minimum = {"P": 9, "I": 27, "T": 30, "J": 21, "C": 12, "O": 15, "G": 21}
counts = Counter(q["domain"] for q in questions)
assert all(counts[k] >= v for k, v in minimum.items()), "Insufficient questions for the three mocks"
assert len({q["id"] for q in questions}) == len(questions), "Duplicate question IDs"
assert len({q["prompt"] for q in questions}) == len(questions), "Duplicate questions"
assert all(len(q["options"]) == 4 and len(set(q["options"])) == 4 for q in questions)
assert all(q["domain"] in minimum and q["explanation"] and q["topic"] for q in questions)
# Escape script-closing strings to keep user-edited content safe in script blocks.
bank = json.dumps(questions, ensure_ascii=False).replace("</", "<\\/")
html = (SRC / "template.html").read_text(encoding="utf-8")
for marker, value in (
    ("/*__CSS__*/", (SRC / "style.css").read_text(encoding="utf-8")),
    ("/*__BANK__*/", bank),
    ("/*__APP__*/", (SRC / "app.js").read_text(encoding="utf-8")),
):
    assert html.count(marker) == 1, "Missing/duplicate template marker"
    html = html.replace(marker, value)
(ROOT / "index.html").write_text(html, encoding="utf-8")
print(f"index.html created with {len(questions)} questions")
