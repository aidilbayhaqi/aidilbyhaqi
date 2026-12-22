import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource-variable/hanken-grotesk/index.css';
import '../styles.css';
import { LangProvider } from '../lib/lang.jsx';
import Page from '../pages/Portfolio.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <Page />
    </LangProvider>
  </StrictMode>,
);
