import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Welcome to React on Azure</h1>
        <p>Simple React App Deployed on Azure Static Web Apps</p>
        
        <div className="card">
          <h2>Interactive Counter</h2>
          <div className="counter-display">{count}</div>
          <div className="button-group">
            <button onClick={() => setCount(count + 1)}>
              Increment +
            </button>
            <button onClick={() => setCount(0)}>
              Reset
            </button>
            <button onClick={() => setCount(count - 1)}>
              Decrement -
            </button>
          </div>
        </div>

        <div className="info-section">
          <h3>✅ Technologies Used:</h3>
          <ul>
            <li>React 18</li>
            <li>Azure Static Web Apps</li>
            <li>GitHub Actions (CI/CD)</li>
          </ul>
        </div>

        <footer>
          <p>Built with ❤️ for Cloud Computing Assignment</p>
        </footer>
      </header>
    </div>
  );
}

export default App;
