from __future__ import annotations

from dataclasses import dataclass

from prediction_models.risk_model import compute_drilling_risk


@dataclass
class DrillingInference:
    site: str
    success_probability: float
    expected_mw: float
    risk_score: float


def estimate_drilling_success(site_data: dict) -> DrillingInference:
    """Mock AI inference based on thermal, porosity, and risk features."""
    temperature = site_data["temperature_c"]
    porosity = site_data["porosity"]

    risk = compute_drilling_risk(
        depth_km=site_data["depth_km"],
        permeability=site_data["permeability"],
        distance_to_grid_km=site_data["distance_to_grid_km"],
    )

    thermal_factor = min(temperature / 260.0, 1.0)
    rock_quality = min(porosity / 0.25, 1.0)

    success_probability = (0.5 * thermal_factor + 0.35 * rock_quality + 0.15 * (1 - risk)) * 100
    expected_mw = ((temperature - 120) * 1.1) * (1 - 0.45 * risk)

    return DrillingInference(
        site=site_data["site"],
        success_probability=round(success_probability, 1),
        expected_mw=round(max(expected_mw, 20), 1),
        risk_score=risk,
    )
