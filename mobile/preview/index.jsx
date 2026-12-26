import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App';
createRoot(document.getElementById('root')).render(
  <App
    initialIllustration={localStorage.getItem('illustration') !== 'false'}
    saveIllustration={value =>
      localStorage.setItem('illustration', String(value))
    }
  />,
);
