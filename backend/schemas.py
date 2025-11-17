from pydantic import BaseModel
from typing import List

class QuizRequest(BaseModel):
    topic: str
    number_of_questions: int
    level: str = "easy"

class Question(BaseModel):
    question: str
    options: List[str]
    answer: str

class QuizResponse(BaseModel):
    title: str
    quiz: List[Question]
