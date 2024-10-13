import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { AliveScope } from 'react-activation';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    // keep alive helps for keepin the state alive when we go to different and click on the back button. it stops the state of the previous page from refreshing.
    <AliveScope>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </AliveScope>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
