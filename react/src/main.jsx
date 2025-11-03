import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PostProvider } from './providers/PostProvider.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PostProvider>
      <App />
    </PostProvider>
  </StrictMode>,
)
