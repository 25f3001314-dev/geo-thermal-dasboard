from __future__ import annotations


def compute_drilling_risk(depth_km: float, permeability: float, distance_to_grid_km: float) -> float:
    """Return a normalized risk score from 0 (low risk) to 1 (high risk)."""
    depth_component = min(depth_km / 4.0, 1.0)
    permeability_component = 1.0 - min(max(permeability, 0.0), 1.0)
    grid_component = min(distance_to_grid_km / 100.0, 1.0)

    risk = (0.45 * depth_component) + (0.35 * permeability_component) + (0.20 * grid_component)
    return round(risk, 3)
