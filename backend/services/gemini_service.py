import os
import json
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("❌ GEMINI_API_KEY not found in .env file.")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("models/gemini-2.5-flash")


def generate_quiz(topic: str, number_of_questions: int, level: str):
    prompt = f"""
    Create a quiz about {topic}.
    Difficulty level: {level}.
    Number of questions: {number_of_questions}.
    
    Return JSON only in this format:

    {{
      "title": "{topic} Quiz",
      "quiz": [
        {{
          "question": "string",
          "options": ["A", "B", "C", "D"],
          "answer": "string"
        }}
      ]
    }}
    """

    response = model.generate_content(prompt)

    try:
        quiz_data = json.loads(response.text)
        return quiz_data
    except Exception:
        raise ValueError("❌ Gemini returned invalid JSON output.")
