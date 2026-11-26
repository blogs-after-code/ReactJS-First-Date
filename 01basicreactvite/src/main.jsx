import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import React from 'react'

/* 
this is my way, how react will know it..so, do not use it.
const reactElement = {
    type: "a",
    props: {
        href: "https://www.google.com",
        target: '_blank',
    },
    children: 'click here to visit google' 
} 
*/
// react way
const areactElement = React.createElement (
    'a',  {
        href: 'https://www.google.com',
        target: "_blank",
    },
    'click here to visit google')


createRoot(document.getElementById('root')).render(
    <App />
    //areactElement  
);
