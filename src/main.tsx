import React from 'react';
import ReactDOM from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.tsx';

import 'swiper/css';

/* monta antes do evento load: depois dele o navegador desiste de devolver a rolagem ao recarregar */
flushSync(() =>
    ReactDOM.createRoot(document.getElementById('root')!).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    ),
);
