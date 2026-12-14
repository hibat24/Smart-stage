import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// import { getStages, getStageById } from "./services/stageService"

// getStages().then((data) => console.log("Liste :", data));
// getStageById(2).then((data) => console.log("Stage 2 :", data));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
