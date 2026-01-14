import React from 'react';
import ReactDOM from 'react-dom/client';
// Cette ligne est OBLIGATOIRE pour que le style Bootstrap fonctionne
import 'bootstrap/dist/css/bootstrap.min.css'; 
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);