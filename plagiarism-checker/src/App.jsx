import React, { useState } from 'react';
import TextInputForm from './TextInputForm';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    const response = await fetch('http://localhost:5000/api/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    setResult(data);
  };


  return (
    <div style={{ padding: '2rem' }}>
      <h1>AI Plagiarism Checker</h1>
      <TextInputForm text={text} setText={setText} onCheck={handleCheck} />
      {result && (
        <div style={{ marginTop: '1rem' }}>
          <p>Similarity: {(result.similarity * 100).toFixed(2)}%</p>
          {result.plagiarized ? (
            <p style={{ color: 'red' }}>! Plagiarism Detected</p>
          ) : (
            <p style={{ color: 'green' }}>👍 No Plagiarism</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
