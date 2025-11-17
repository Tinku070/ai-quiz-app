from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
# from .schemas import QuizRequest, QuizResponse
# from .services.gemini_service import generate_quiz
# from .database import Base, engine
from schemas import QuizRequest, QuizResponse
from services.gemini_service import generate_quiz
from database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Quiz Generator")

# Allow frontend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/generate_quiz", response_model=QuizResponse)
async def generate_quiz_api(req: QuizRequest):

    try:
        quiz = generate_quiz(req.topic, req.number_of_questions, req.level)
        return quiz

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
