import os
import json
from typing import Dict, Any
from dotenv import load_dotenv

load_dotenv()

try:
    import google.generativeai as genai
    GENAI_AVAILABLE = True
except Exception:
    GENAI_AVAILABLE = False

API_KEY = os.getenv("GEMINI_API_KEY")

# default model to call
LLM_MODEL = "models/gemini-2.5-flash"

def call_llm(prompt: str, model_name: str = LLM_MODEL) -> str:
    """
    Calls the Google generative AI library and returns text output.
    Raises Exception with a helpful message if things fail.
    """
    if not GENAI_AVAILABLE:
        raise RuntimeError("google.generativeai package not installed in this environment.")
    if not API_KEY:
        raise RuntimeError("GEMINI_API_KEY not set in environment (.env).")
    try:
        genai.configure(api_key=API_KEY)
        model = genai.GenerativeModel(model_name)
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        # Bubble up with context
        raise RuntimeError(f"LLM error: {e}")

def format_prompt_for_quiz(title: str, content: str, num_questions: int = 5) -> str:
    """
    Compose prompt that asks LLM to output JSON with 'quiz' list of
    objects {question, options, answer}. Also include some concise summary.
    """
    p = f"""
You are an assistant that produces high-quality multiple-choice quizzes based on an article.

Article Title:
{title}

Article Text:
{content[:3000]}

Please produce a JSON object with the following schema:
{{
  "title": "<title>",
  "quiz": [
    {{ "question": "<question text>", "options": ["opt1","opt2","opt3","opt4"], "answer": "<the correct option text>" }},
    ...
  ]
}}

Produce exactly {num_questions} quiz items. Each item must have 3-4 plausible options and an answer that matches one of the options.
Return only valid JSON (no commentary).
"""
    return p

def generate_quiz(title: str, content: str, num_questions: int = 5) -> Dict[str, Any]:
    prompt = format_prompt_for_quiz(title, content, num_questions)
    text = call_llm(prompt)
    # LLM should return JSON; attempt to parse
    try:
        parsed = json.loads(text)
        # sanitize: ensure 'quiz' and 'title' keys exist
        if "quiz" not in parsed:
            raise ValueError("LLM response missing 'quiz' key.")
        return parsed
    except Exception as e:
        # If parsing fails, raise with helpful diagnostics
        raise RuntimeError(f"Failed to parse LLM JSON output: {e}\nRaw output:\n{text}")
