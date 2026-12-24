#!/usr/bin/env python3
"""Generate web/data/study.json for glacial-lake-outburst-glof-wave-clock."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "glof-clock-v1",
  "lakes": [
    {
      "id": "small",
      "label": "Small hanging lake (2 Mm³)",
      "vol_m3": 2000000.0,
      "h_m": 20
    },
    {
      "id": "med",
      "label": "Medium moraine lake (10 Mm³)",
      "vol_m3": 10000000.0,
      "h_m": 25
    },
    {
      "id": "large",
      "label": "South Lhonak-scale (25 Mm³)",
      "vol_m3": 25000000.0,
      "h_m": 30
    },
    {
      "id": "huge",
      "label": "Mega-moraine lake (60 Mm³)",
      "vol_m3": 60000000.0,
      "h_m": 40
    },
    {
      "id": "extreme",
      "label": "Extreme basin (100 Mm³)",
      "vol_m3": 100000000.0,
      "h_m": 50
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
