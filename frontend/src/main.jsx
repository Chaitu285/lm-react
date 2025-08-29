import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Cop1 from './component/Cop1'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Cop1 />
  </StrictMode>,
)
