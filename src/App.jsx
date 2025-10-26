// src/App.jsx
import React, { useState } from 'react';
import './App.css';

function App() {
  const [features, setFeatures] = useState([0.5, 1.0, 2.5, 3.2, 0.0, 0.8, 1.1, 0.3, 5.0, 10.0]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const API_URL = "https://300x0qyn61.execute-api.eu-north-1.amazonaws.com/prod/predict"; // <-- replace!

  const handleChange = (i, value) => {
    const next = [...features];
    next[i] = value;
    setFeatures(next);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: features.map(Number) })
      });
      const data = await response.json();
      if (data.prediction !== undefined) setPrediction(data.prediction);
      else if (data.body) {
        // API Gateway might double-wrap JSON
        const inner = JSON.parse(data.body);
        setPrediction(inner.prediction || inner.error);
      }
    } catch (err) {
      setPrediction("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', textAlign: 'center' }}>
      <h2>Lambda Predictor</h2>
      {features.map((val, i) => (
        <input
          key={i}
          value={val}
          onChange={(e) => handleChange(i, e.target.value)}
          placeholder={`Feature ${i}`}
          style={{ display: 'block', margin: '6px auto', width: '100%', padding: '6px' }}
        />
      ))}
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{ marginTop: '10px', padding: '8px 16px' }}
      >
        {loading ? 'Predicting…' : 'Predict'}
      </button>
      {prediction !== null && (
        <p style={{ marginTop: '20px', fontSize: '18px' }}>
          Prediction: <b>{prediction}</b>
        </p>
      )}
    </div>
  );
}

export default App;

