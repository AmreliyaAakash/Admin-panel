import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { ContextProvider } from './context/ContextProvider.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <ContextProvider>
    <ToastProvider>
      <App />
    </ToastProvider>
  </ContextProvider>
);
