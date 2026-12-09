import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/caveat'
import { loadOverrides } from './lib/overrides'
import './styles/index.css'

async function start() {
  await loadOverrides()
  const [{ default: App }, { StudioProvider }] = await Promise.all([import('./App'), import('./context/Studio')])
  createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/vishalkalakaar.github.io">
      <StudioProvider>
        <App />
      </StudioProvider>
    </BrowserRouter>
  </React.StrictMode>,
  )
}
start()

// Easter egg for the curious.
// eslint-disable-next-line no-console
console.log('%c// vishal.build(); vishal.draw();\n// press "/" for the terminal · try the Konami code', 'font-family:monospace;color:#ffc400;background:#12224a;padding:4px')
