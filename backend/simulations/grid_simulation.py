from __future__ import annotations


def geothermal_stability_index(capacity_factor: float, outage_rate: float, storage_support: float) -> float:
    """Simulate a stability index score for renewable-heavy grids."""
    base = capacity_factor * 100
    reliability_penalty = outage_rate * 60
    storage_bonus = storage_support * 25

    index = base - reliability_penalty + storage_bonus
    return round(max(0, min(index, 100)), 2)
