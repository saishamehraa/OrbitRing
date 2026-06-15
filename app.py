from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse, FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.encoders import jsonable_encoder
from pydantic import BaseModel
import os

from orbitring_flow.engine import run_inspect, run_review
from orbitring_flow.db import init_db

# Initialize database
init_db()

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
    return {"status": "ok", "orbit": "connected", "database": "connected"}

@app.get("/api/inspect")
def inspect():
    return jsonable_encoder(run_inspect())

@app.post("/api/review")
def review(req: ReviewRequest):
    result = run_review(req.goal)
    from orbitring_flow.db import save_review
    
    validation_status = None
    confidence = None
    rec_data = {}
    
    if "validation" in result:
        val = result["validation"]
        validation_status = val.status_message if hasattr(val, "status_message") else str(val)
        
    if "recommendation" in result:
        rec = result["recommendation"]
        if hasattr(rec, "confidence_percentage"):
            confidence = rec.confidence_percentage
        elif isinstance(rec, dict):
            confidence = rec.get("confidence_percentage")
        from fastapi.encoders import jsonable_encoder
        rec_data = jsonable_encoder(rec)
    
    review_id = save_review(req.goal, rec_data, confidence, validation_status)
    
    encoded_result = jsonable_encoder(result)
    encoded_result["review_id"] = review_id
    return encoded_result

@app.get("/api/reviews")
def get_reviews_endpoint(limit: int = 10):
    from orbitring_flow.db import get_reviews
    return JSONResponse(content={"reviews": get_reviews(limit)})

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
