from __future__ import annotations

from fastapi import FastAPI

from api.routes import router

app = FastAPI(
    title="GeoSphere Protocol API",
    description="AI-powered geothermal intelligence backend",
    version="0.1.0",
)

app.include_router(router, prefix="/api")


@app.get("/")
def root() -> dict:
    return {"service": "GeoSphere Protocol", "status": "online"}
