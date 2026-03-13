import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const div = document.getElementById('root');

createRoot(div).render(<App />);
