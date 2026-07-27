import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { Toaster } from 'sonner';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Toaster 
      position="top-right" 
      toastOptions={{
        style: {
          background: 'rgba(11, 11, 11, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          color: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        },
        className: 'glass-toast',
        classNames: {
          title: 'text-white font-medium text-[15px]',
          description: 'text-white/70 text-sm mt-1',
          success: 'text-emerald-400',
          error: 'text-red-400',
          icon: 'mt-0.5',
        }
      }} 
    />
  </React.StrictMode>,
);