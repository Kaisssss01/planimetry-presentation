import json
from pathlib import Path

bundle = {}
for path in sorted(Path("slides").rglob("*.md")):
    bundle[path.as_posix()] = path.read_text(encoding="utf-8")

with open("slides-bundle.js", "w", encoding="utf-8") as f:
    f.write("window.SLIDES_BUNDLE = ")
    json.dump(bundle, f, ensure_ascii=False, indent=2)
    f.write(";\n")

print(f"Готово! Упаковано слайдов: {len(bundle)}")
