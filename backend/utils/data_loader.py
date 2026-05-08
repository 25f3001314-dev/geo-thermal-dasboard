from __future__ import annotations

import json
from pathlib import Path
from typing import Any

DATASET_DIR = Path(__file__).resolve().parents[1] / "datasets"


def load_json_dataset(file_name: str) -> Any:
    """Load a dataset file from backend/datasets."""
    dataset_path = DATASET_DIR / file_name
    with dataset_path.open("r", encoding="utf-8") as handle:
        return json.load(handle)
