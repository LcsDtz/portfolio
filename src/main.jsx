import '@fontsource-variable/jetbrains-mono/wght.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import '@fontsource/architects-daughter/400.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/agents.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
);
