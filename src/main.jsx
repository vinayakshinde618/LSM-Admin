import { StrictMode } from 'react'
import { ToastContainer } from 'react-toastify'
import { createRoot } from 'react-dom/client'
// import './index.css'
import './style/style.css'
import './style/font.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastContainer/>
    <App />
  </StrictMode>,
)
