from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse, FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.encoders import jsonable_encoder
from pydantic import BaseModel
import os

from orbitring_flow.engine import run_inspect, run_review

app = FastAPI(title="OrbitRing Consequence Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ReviewRequest(BaseModel):
    goal: str

@app.get("/api/health")
def health_check():
    return {"status": "ok", "orbit": "connected"}

@app.get("/api/inspect")
def inspect():
    return jsonable_encoder(run_inspect())

@app.post("/api/review")
def review(req: ReviewRequest):
    result = run_review(req.goal)
    if not result["success"]:
        return JSONResponse(status_code=400, content=jsonable_encoder(result))
    return jsonable_encoder(result)

# Serve React App
frontend_dist = os.path.join(os.path.dirname(__file__), "dist")
if os.path.exists(frontend_dist):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dist, "assets")), name="assets")
    
    @app.get("/{full_path:path}")
    def serve_frontend(full_path: str):
        file_path = os.path.join(frontend_dist, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(frontend_dist, "index.html"))

if __name__ == "__main__":
    import uvicorn
    print("🚀 Starting OrbitRing Consequence Engine...")
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
