import { useState } from "react";

function QuizGenerator() {
  const [topic, setTopic] = useState("");
  const [numQuestions, setNumQuestions] = useState(3);
  const [level, setLevel] = useState("easy");
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateQuiz = async () => {
    setLoading(true);
    setError("");
    setQuiz(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/generate_quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          num_questions: Number(numQuestions),
          level,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || "Error generating quiz");
      }

      const data = await response.json();
      setQuiz(data);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>AI Quiz Generator</h1>

      <input
        type="text"
        placeholder="Enter topic (e.g. Python Basics)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <input
        type="number"
        placeholder="Number of Questions"
        value={numQuestions}
        onChange={(e) => setNumQuestions(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "12px",
          borderRadius: "6px",
        }}
      >
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <button
        onClick={generateQuiz}
        disabled={loading}
        style={{
          width: "100%",
          padding: "14px",
          backgroundColor: "#4CAF50",
          border: "none",
          color: "white",
          fontSize: "18px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {loading ? "Generating..." : "Generate Quiz"}
      </button>

      {error && (
        <p style={{ marginTop: "10px", color: "red" }}>Error: {error}</p>
      )}

      {quiz && (
        <div style={{ marginTop: "20px" }}>
          <h2>Generated Quiz</h2>
          {quiz.quiz?.map((q, i) => (
            <div
              key={i}
              style={{
                background: "#f9f9f9",
                padding: "12px",
                marginBottom: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              <p>
                <b>Q{i + 1}: </b>
                {q.question}
              </p>

              <ul>
                {q.options.map((opt, idx) => (
                  <li key={idx}>{opt}</li>
                ))}
              </ul>

              <p>
                <b>Answer:</b> {q.answer}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QuizGenerator;
