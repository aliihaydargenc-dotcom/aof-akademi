#!/usr/bin/env python3
"""Independent verification script for AÖF Akademi v2.2 600-question final bank + baseline."""
import json
import os
import re
import sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    with open(os.path.join(ROOT, "docs/SOURCE_REGISTRY.json"), "r", encoding="utf-8") as f:
        reg = json.load(f)
    valid_sources = {s["id"] for s in reg["sources"]}

    with open(os.path.join(ROOT, "src/data/final-questions-2026.json"), "r", encoding="utf-8") as f:
        final_bank = json.load(f)

    all_ids = set()
    course_modules = {}
    baseline_count = 0

    for cid in ["python", "algorithms", "structures", "math", "ai"]:
        with open(os.path.join(ROOT, f"src/data/{cid}.json"), "r", encoding="utf-8") as f:
            units = json.load(f)
        mods = set()
        for u in units:
            for m in u["modules"]:
                mods.add(m["n"])
            for q in u["bank"]:
                qid = q.get("id")
                if qid:
                    key = f"{cid}:{qid}"
                    assert key not in all_ids, f"Duplicate baseline ID: {key}"
                    all_ids.add(key)
                baseline_count += 1
        course_modules[cid] = mods

    errors = []
    leak_pat = re.compile(r"(doğru cevap|doğru yanıt|cevap\s*[:=]\s*[A-E])", re.I)

    total_new = 0
    diff_counter = Counter()
    for cid, qs in final_bank.items():
        if len(qs) != 120:
            errors.append(f"{cid}: expected 120 questions, got {len(qs)}")
        unit_counts = Counter()
        for q in qs:
            total_new += 1
            qid = q.get("id", "")
            if not qid or qid in all_ids:
                errors.append(f"Duplicate or missing ID: {qid}")
            all_ids.add(qid)

            mod = q.get("module", "")
            if mod not in course_modules.get(cid, set()):
                errors.append(f"{qid}: invalid module {mod} for {cid}")
            if not mod.startswith(("5.", "6.", "7.", "8.")):
                errors.append(f"{qid}: module {mod} not in Units 5-8")
            unit_counts[mod.split(".")[0]] += 1

            src = q.get("sourceId", "")
            if src not in valid_sources:
                errors.append(f"{qid}: invalid sourceId {src}")

            opts = q.get("opts", [])
            if len(opts) != 5 or len(set(str(x) for x in opts)) != 5:
                errors.append(f"{qid}: must have 5 unique opts")

            wr = q.get("wrongReasons", [])
            if len(wr) != 5:
                errors.append(f"{qid}: wrongReasons must have 5 elements, got {len(wr)}")

            corr = q.get("correct")
            if not isinstance(corr, int) or not (0 <= corr <= 4):
                errors.append(f"{qid}: invalid correct index {corr}")

            diff = q.get("difficultyLevel")
            if diff not in {"temel", "orta", "ileri"}:
                errors.append(f"{qid}: invalid difficultyLevel {diff}")
            diff_counter[diff] += 1

            for field in ["objective", "hint", "explanation", "origin"]:
                if not str(q.get(field, "")).strip():
                    errors.append(f"{qid}: empty {field}")

            if q.get("verified") is not True:
                errors.append(f"{qid}: verified must be true")

            if leak_pat.search(q.get("q", "")) or leak_pat.search(q.get("hint", "")):
                errors.append(f"{qid}: potential answer leak in q or hint")

        for u in ["5", "6", "7", "8"]:
            if unit_counts[u] != 30:
                errors.append(f"{cid} Unit {u}: expected 30 questions, got {unit_counts[u]}")

    print(f"Baseline JSON questions: {baseline_count}")
    print(f"New v2.2 final questions: {total_new}")
    print(f"New difficulty breakdown: {dict(diff_counter)}")
    if errors:
        print("ERRORS:")
        for e in errors[:30]:
            print(" -", e)
        sys.exit(1)
    print("ALL 600 NEW QUESTIONS VERIFIED SUCCESSFULLY!")

if __name__ == "__main__":
    main()
