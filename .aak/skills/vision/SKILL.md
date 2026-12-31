---
name: vision
description: Analyze screenshots and images with deterministic checks and OCR.
---

# Screenshot analysis

1. Check OCR availability: `python3 -c "from aak.vision import ocr_available; print(ocr_available())"`. If false, only deterministic checks run (size, blank detection, colors).
2. Full analysis: `python3 -c "from aak.vision import analyze_image; import pathlib; print(analyze_image(pathlib.Path('shot.png')))"`.
3. Blank-page detection catches render failures before you waste a review cycle on them.
4. OCR extracts text from screenshots: `python3 -c "from aak.vision import ocr_text; import pathlib; print(ocr_text(pathlib.Path('shot.png')))"`.
5. Combine with the browser skill: `fetch_png` a URL, then `analyze_image` the result to verify the page rendered.
6. Report measured facts (dimensions, color count, extracted text), never impressions.