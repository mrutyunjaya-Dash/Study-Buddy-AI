from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routes.documents import router as documents_router
from backend.routes.chat import router as chat_router
from backend.routes.study import router as study_router
from backend.routes.export import router as export_router

app = FastAPI(
    title="Study Buddy AI API",
    version="1.0.0",
    description="AI-powered PDF study assistant API",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(documents_router)
app.include_router(chat_router)
app.include_router(study_router)
app.include_router(export_router)


@app.get("/")
def root():
    return {
        "message": "Study Buddy AI API is running",
        "version": "1.0.0",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "study-buddy-ai",
    }