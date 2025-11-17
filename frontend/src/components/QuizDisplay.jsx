import React from "react";

/**
 * quiz: array of { question, options[], answer }
 * title, url
 */
export default function QuizDisplay({ title, url, quiz }) {
  if (!quiz || !Array.isArray(quiz) || quiz.length === 0) {
    return null;
  }

  return (
    <div className="result">
      <div className="resultHeader">
        <h2>{title || "Generated Quiz"}</h2>
        {url && (
          <a className="sourceLink" href={url} target="_blank" rel="noreferrer">
            View source
          </a>
        )}
      </div>

      <ol>
        {quiz.map((q, idx) => (
          <li key={idx} className="questionCard">
            <div className="qtext">
              <strong>Q{idx + 1}:</strong> {q.question}
            </div>

            <ul className="optionsList">
              {(q.options || []).map((opt, i) => {
                const isAnswer = String(opt).trim() === String(q.answer).trim();
                return (
                  <li
                    key={i}
                    className={`optionItem ${isAnswer ? "correct" : ""}`}
                    aria-label={isAnswer ? "correct" : "option"}
                  >
                    {opt}
                    {isAnswer && <span className="badge">Answer</span>}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
