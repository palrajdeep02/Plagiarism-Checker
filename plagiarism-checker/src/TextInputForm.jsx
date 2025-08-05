import React from 'react';

function TextInputForm({ text, setText, onCheck }) {
  return (
    <div>
      <textarea
        rows="10"
        cols="60"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or write your text here"
      />
      <br />
      <button onClick={onCheck}>Check Plagiarism</button>
    </div>
  );
}

export default TextInputForm;
