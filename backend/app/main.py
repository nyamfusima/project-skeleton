from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from app.settings import settings

app = FastAPI(title="Project Skeleton Reference API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

class HealthResponse(BaseModel):
    status: str

class DemoRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)

class DemoResponse(BaseModel):
    result: str
    mode: str

@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok")

@app.post("/api/demo", response_model=DemoResponse)
def demo(payload: DemoRequest) -> DemoResponse:
    """Deterministic placeholder proving the UI-to-API path."""
    return DemoResponse(result=f"Received your request: {payload.message.strip()}", mode="demo")
