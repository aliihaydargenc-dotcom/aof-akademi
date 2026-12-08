"""Check trusted curriculum examples; shell commands are outside this check."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

SHELL_EXAMPLES = {"1.2", "1.4", "1.6", "1.7"}
EXPECTED_ERRORS = {"3.4": "TypeError"}

def main():
    data = Path(__file__).resolve().parent.parent / "src/data/python.json"
    units = json.loads(data.read_text(encoding="utf-8"))
    count = 0
    for unit in units:
        for lesson in unit["modules"]:
            code = "\n".join(lesson["code"])
            lesson_id = lesson["n"]
            if not code or lesson_id in SHELL_EXAMPLES:
                continue
            with tempfile.TemporaryDirectory(prefix="aof-example-") as directory:
                result = subprocess.run(
                    [sys.executable, "-I", "-c", code], cwd=directory,
                    stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=3,
                )
            expected = EXPECTED_ERRORS.get(lesson_id)
            if (expected and (result.returncode == 0 or expected + ":" not in result.stderr)) or (
                not expected and result.returncode != 0
            ):
                raise RuntimeError(f"{lesson_id}: {result.stderr}")
            count += 1
    print(f"{count} Python örneği kontrol edildi. {len(SHELL_EXAMPLES)} kabuk örneği kapsam dışında.")

if __name__ == "__main__":
    main()
