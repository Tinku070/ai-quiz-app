import React, { useState } from "react";

export default function QuizForm({ onGenerate, loading }) {
  const [url, setUrl] = useState("");
  const [topic, setTopic] = useState("");
  const [numQuestions, setNumQuestions] = useState(5);

  const submit = (e) => {
    e.preventDefault();
    // prefer url if provided; else use topic
    if (!url && !topic) {
      alert("Please enter a Wikipedia URL or a topic.");
      return;
    }
    onGenerate({
      url: url || undefined,
      topic: url ? undefined : topic,
      num_questions: Number(numQuestions) || 5
    });
  };

  return (
    <form onSubmit={submit} className="card">
      <h2>Generate Quiz</h2>

      <label className="label">Wikipedia URL (preferred)</label>
      <input
        className="input"
        placeholder="https://en.wikipedia.org/wiki/Alan_Turing"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <div style={{ textAlign: "center", margin: "8px 0", color: "#666" }}>— OR —</div>

      <label className="label">Topic (will construct Wikipedia URL)</label>
      <input
        className="input"
        placeholder="e.g., Alan Turing or Python (programming language)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <label className="label">Number of Questions</label>
      <input
        type="number"
        min="1"
        max="15"
        className="input"
        value={numQuestions}
        onChange={(e) => setNumQuestions(e.target.value)}
      />

      <button type="submit" className="btn" disabled={loading}>
        {loading ? "Generating..." : "Generate Quiz"}
      </button>
    </form>
  );
}
