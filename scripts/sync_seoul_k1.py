#!/usr/bin/env python3
"""Auto-sync Seoul K1 Video Records, Slides & BTVN from Google Sheet htmlview into js/seoul_k1_lectures.js."""
import datetime
import html as html_lib
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

SHEET_URL = (
    "https://docs.google.com/spreadsheets/d/"
    "1ezwjNrax4pCCBoSbaE2O4QjHwkA9NjMq7RuKki27_Sk/htmlview/sheet?headers=true&gid=131417737"
)
TARGET_JS = Path(__file__).resolve().parent.parent / "js" / "seoul_k1_lectures.js"


def to_drive_preview(url: str) -> str:
    m = re.search(r"drive\.google\.com/file/d/([A-Za-z0-9_-]+)", url or "")
    return f"https://drive.google.com/file/d/{m.group(1)}/preview" if m else ""


def extract_href(cell_html: str) -> str:
    for m in re.finditer(r'href="([^"]+)"', cell_html):
        u = html_lib.unescape(m.group(1))
        if u.startswith("#"):
            continue
        qm = re.search(r"[?&]q=([^&]+)", u)
        if qm:
            u = urllib.parse.unquote(qm.group(1))
        if u.startswith("http"):
            return u
    return ""


def clean_text(cell_html: str) -> str:
    txt = re.sub(r"<[^>]+>", " ", cell_html)
    txt = html_lib.unescape(txt)
    return re.sub(r"\s+", " ", txt).strip()


def load_existing_quizzes() -> dict:
    if not TARGET_JS.exists():
        return {}
    raw = TARGET_JS.read_text(encoding="utf-8")
    quizzes = {}
    for m in re.finditer(
        r"id:\s*'([^']+)'.*?reviewQuiz:\s*(\[[\s\S]*?\n\s*\])", raw
    ):
        quizzes[m.group(1)] = m.group(2)
    return quizzes


def main():
    req = urllib.request.Request(SHEET_URL, headers={"User-Agent": "Mozilla/5.0 HangulNote-Sync"})
    with urllib.request.urlopen(req, timeout=25) as resp:
        page_html = resp.read().decode("utf-8", errors="replace")

    existing_quizzes = load_existing_quizzes()
    lectures = []
    rows = re.findall(r"<tr[^>]*>(.*?)</tr>", page_html, flags=re.S)
    idx = 0
    for row in rows:
        cells = re.findall(r"<td[^>]*>(.*?)</td>", row, flags=re.S)
        texts = [clean_text(c) for c in cells]
        urls = [extract_href(c) for c in cells]
        # Match rows where column 1 looks like "Buổi N"
        buoi_idx = next((i for i, t in enumerate(texts) if re.match(r"^Buổi\s+\d+", t)), None)
        if buoi_idx is None:
            continue
        idx += 1
        date_str = texts[buoi_idx - 1] if buoi_idx > 0 else ""
        session = texts[buoi_idx]
        title = texts[buoi_idx + 1] if buoi_idx + 1 < len(texts) else session
        details = texts[buoi_idx + 2] if buoi_idx + 2 < len(texts) else ""
        slide_url = urls[buoi_idx + 3] if buoi_idx + 3 < len(urls) else ""
        video_url = urls[buoi_idx + 4] if buoi_idx + 4 < len(urls) else ""
        btvn_url = urls[buoi_idx + 5] if buoi_idx + 5 < len(urls) else ""
        lec_id = f"k1-b{idx}"
        lectures.append({
            "id": lec_id,
            "date": date_str,
            "session": session,
            "title": title,
            "details": details,
            "slideUrl": slide_url,
            "slideEmbed": to_drive_preview(slide_url),
            "videoUrl": video_url,
            "videoEmbed": to_drive_preview(video_url),
            "btvnUrl": btvn_url,
        })

    if not lectures:
        print("No lecture rows parsed; aborting to preserve existing file.")
        return

    today = datetime.date.today().isoformat()
    lines = [
        "// HangulNote — Auto-Synced Khóa Tiếng Hàn Sơ Cấp K1 (Giáo trình Seoul) Video Records, Slides & Review Exercises",
        "// Source: https://docs.google.com/spreadsheets/d/1ezwjNrax4pCCBoSbaE2O4QjHwkA9NjMq7RuKki27_Sk/htmlview#gid=131417737",
        f"// Last synced: {today}",
        "",
        "export const SEOUL_K1_META = {",
        "  sheetUrl: 'https://docs.google.com/spreadsheets/d/1ezwjNrax4pCCBoSbaE2O4QjHwkA9NjMq7RuKki27_Sk/htmlview#gid=131417737',",
        f"  lastSynced: '{today}'",
        "};",
        "",
        "export const SEOUL_K1_LECTURES = [",
    ]
    for i, lec in enumerate(lectures):
        q_block = existing_quizzes.get(lec["id"])
        lines.append("  {")
        for k in ["id", "date", "session", "title", "details", "slideUrl", "slideEmbed", "videoUrl", "videoEmbed", "btvnUrl"]:
            lines.append(f"    {k}: {json.dumps(lec[k], ensure_ascii=False)},")
        if q_block:
            lines.append(f"    reviewQuiz: {q_block}")
        comma = "," if i < len(lectures) - 1 else ""
        lines.append(f"  }}{comma}")
    lines.append("];")
    lines.append("")

    TARGET_JS.write_text("\n".join(lines), encoding="utf-8")
    print(f"Synced {len(lectures)} Seoul K1 lectures successfully.")


if __name__ == "__main__":
    main()
