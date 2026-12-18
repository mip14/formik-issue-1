import React from 'react';
import ReactDOM from 'react-dom/client';
import GlobalStyles from '@mui/material/GlobalStyles';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <GlobalStyles styles={{
            ':root': {
                fontFamily: 'system-ui, sans-serif',
                color: '#172033',
                background: '#f3f5f9',
            },
            body: { margin: 0 },
        }} />
        <App />
    </React.StrictMode>
);
