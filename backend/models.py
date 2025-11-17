from sqlalchemy import Column, Integer, String
from .database import Base

class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(Integer, primary_key=True, index=True)
    topic = Column(String, index=True)
    level = Column(String)
    questions = Column(String)  # store JSON string
