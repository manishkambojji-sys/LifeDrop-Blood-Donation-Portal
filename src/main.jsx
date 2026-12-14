import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { PortalProvider } from './context/PortalProvider.jsx';
import '../style.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><PortalProvider><App/></PortalProvider></BrowserRouter></React.StrictMode>);
