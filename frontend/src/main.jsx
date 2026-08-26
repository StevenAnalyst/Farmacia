import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './styles/index.css';

// Configuración de React Hot Toast
const toastConfig = {
  position: 'top-right',
  duration: 4000,
  style: {
    background: 'rgba(7, 10, 18, 0.92)',
    color: '#e2f8ff',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid rgba(0, 229, 255, 0.25)',
    boxShadow: '0 20px 60px -15px rgba(0, 229, 255, 0.35), 0 0 0 1px rgba(255,255,255,0.03)',
    backdropFilter: 'blur(16px)',
    fontFamily: '"Rajdhani", system-ui, sans-serif',
    fontWeight: 600,
    letterSpacing: '0.02em',
  },
  success: {
    duration: 3000,
    iconTheme: {
      primary: '#00ff9d',
      secondary: '#070a12',
    },
  },
  error: {
    duration: 4000,
    iconTheme: {
      primary: '#ff2d55',
      secondary: '#070a12',
    },
  },
  loading: {
    duration: 2000,
    iconTheme: {
      primary: '#00e5ff',
      secondary: '#070a12',
    },
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster 
        position={toastConfig.position}
        toastOptions={toastConfig}
      />
    </BrowserRouter>
  </React.StrictMode>
);