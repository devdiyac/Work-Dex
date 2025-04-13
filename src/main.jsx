import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'

// Force light mode for initial load by removing any 'dark' class
document.documentElement.classList.remove('dark');

// Get the current stored state
const storedState = localStorage.getItem('todo-app-storage');
if (storedState) {
  try {
    // Parse the stored state
    const state = JSON.parse(storedState);
    // Force darkMode to false
    if (state.state && state.state.darkMode !== false) {
      state.state.darkMode = false;
      // Save the updated state back to localStorage
      localStorage.setItem('todo-app-storage', JSON.stringify(state));
    }
  } catch (e) {
    console.error('Error processing stored state:', e);
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster position="top-right" />
  </React.StrictMode>,
)
