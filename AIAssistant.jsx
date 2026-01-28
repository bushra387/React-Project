import React, { useState } from 'react';

const AIAssistant = ({ field }) => {
  const [data, setData] = useState({ question: "Ready to start your test?", answer: "" });
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(false);

  const getNewQuestion = async () => {
    setLoading(true);
    setShowAnswer(false);
    try {
      // Ensure this endpoint (/get-test) matches your Python @app.post exactly
      const res = await fetch("http://localhost:8000/get-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field: field }),
      });
      
      if (!res.ok) throw new Error("Backend not found (404)");
      
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error(err);
      setData({ question: "Connection Error: Is the Python server running on port 8000?", answer: "" });
    }
    setLoading(false);
  };

  return (
    <section className="card ai-section">
      <div className="ai-header">
        <h3>{field} AI Diagnostic Assistant</h3>
        <span className={`status-dot ${loading ? 'pulse' : ''}`}></span>
      </div>
      
      <div className="ai-display glass-effect">
        <p className="ai-question">{loading ? "Generative AI is thinking..." : data.question}</p>
        {showAnswer && (
          <div className="answer-box animate-in">
            <strong>Correct Diagnosis:</strong> {data.answer}
          </div>
        )}
      </div>

      <div className="btn-row">
        <button onClick={getNewQuestion} disabled={loading} className="btn-primary">
          {loading ? "Processing..." : "Generate Case"}
        </button>
        <button onClick={() => setShowAnswer(!showAnswer)} className="btn-secondary">
          {showAnswer ? "Hide Answer" : "Check Answer"}
        </button>
      </div>
    </section>
  );
};

export default AIAssistant;