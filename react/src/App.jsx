// src/App.jsx
import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  // Exemple de bouton qui incrémente la variable count
  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="app">
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={increment}>Count: {count}</button>
        <p>Appelons cela un exemple de composant React.</p>
      </div>
      <p className="read-the-docs">
        Cliquez sur le bouton pour voir le compteur s'incrémenter.
      </p>
    </div>
  );
}

export default App;