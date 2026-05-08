from __future__ import annotations

from fastapi import APIRouter

from geothermal_ai.drilling_ai import estimate_drilling_success
from simulations.grid_simulation import geothermal_stability_index
from utils.data_loader import load_json_dataset

router = APIRouter()


@router.get("/health")
def health() -> dict:
    return {"status": "ok", "platform": "GeoSphere Protocol"}


@router.get("/datasets/india-sites")
def india_sites() -> dict:
    return {"data": load_json_dataset("geothermal_india_sites.json")}


@router.get("/predictions/drilling")
def drilling_predictions() -> dict:
    sites = load_json_dataset("geothermal_india_sites.json")
    predictions = [estimate_drilling_success(site).__dict__ for site in sites]
    return {"predictions": predictions}


@router.get("/analytics/grid-stability")
def grid_stability() -> dict:
    score = geothermal_stability_index(capacity_factor=0.91, outage_rate=0.06, storage_support=0.78)
    return {
        "renewable_stability_index": score,
        "summary": "Geothermal baseload keeps stability above 85 in high-renewable scenarios.",
    }
