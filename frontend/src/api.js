import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export async function generateQuiz(payload) {
  // payload: { url?: string, topic?: string, num_questions?: number }
  const resp = await axios.post(`${API_BASE}/generate_quiz`, payload, {
    headers: { "Content-Type": "application/json" }
  });
  return resp.data;
}
