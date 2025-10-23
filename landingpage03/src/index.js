import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Global styles if any, otherwise you can remove this import
import App from './App';
// import reportWebVitals from './reportWebVitals'; // Optional

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you're using Create React App, you can uncomment this:
// reportWebVitals();