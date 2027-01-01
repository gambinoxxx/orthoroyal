import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.css';
import 'react-multi-carousel/lib/styles.css';
import './icons.css';
import './index.css';
import './components/Carousel.css';
import App from './App';
import { initAnalytics } from './analytics';
import { rememberVisit } from './leads';

rememberVisit();

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Production pages are pre-rendered (scripts/prerender.js); the dev server's are not.
if (container.hasChildNodes()) ReactDOM.hydrateRoot(container, app);
else ReactDOM.createRoot(container).render(app);

initAnalytics();
