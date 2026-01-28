import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'


createRoot(document.getElementById('root')).render(
   //its runs all the  life cycle of react and checks..if any error occurs its through in console..it mount and unmount..when we are working again it back to mount
    <StrictMode> 
   <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
