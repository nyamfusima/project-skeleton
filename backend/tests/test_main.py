from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_demo_success():
    response = client.post("/api/demo", json={"message": "hello"})
    assert response.status_code == 200
    assert response.json() == {"result": "Received your request: hello", "mode": "demo"}

def test_demo_rejects_empty_message():
    assert client.post("/api/demo", json={"message": ""}).status_code == 422

def test_demo_rejects_missing_message():
    assert client.post("/api/demo", json={}).status_code == 422
