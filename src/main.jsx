import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { metadata } from './pqc/metadata.js'

const root = document.getElementById('root')
if (location.pathname.replace(/\/?$/, '/') === metadata.path) {
  import('./pqc/Reference.jsx').then(module => {
    const Reference = module.default
    document.title = metadata.title
    const page = <StrictMode><Reference /></StrictMode>
    if (root.hasChildNodes()) hydrateRoot(root, page)
    else createRoot(root).render(page)
  })
} else {
  import('./App.jsx').then(module => {
    const App = module.default
    createRoot(root).render(<StrictMode><App /></StrictMode>)
  })
}
