import React from 'react';
import FeedbackForm from './components/FeedbackForm';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📝 Feedback System</h1>
          <p>Submit your feedback for teachers</p>
        </header>

        <div className="content">
          <FeedbackForm />
        </div>
      </div>
    </div>
  );
}

export default App;

