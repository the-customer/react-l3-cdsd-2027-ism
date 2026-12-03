import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Hello } from './Hello.jsx';




const rootDiv = document.getElementById('root');
createRoot(rootDiv).render(
  <StrictMode>
    <App/>

    {/* <Hello/> */}
    {/* <Hello></Hello> */}
  </StrictMode>,
)
