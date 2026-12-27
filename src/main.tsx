import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { startSync } from './lib/sync'
import { App } from './ui/App'
import './styles.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

startSync()

if (import.meta.env.PROD && 'serviceWorker' in navigator) void navigator.serviceWorker.register('./sw.js')
// Ask the browser not to clear the saved progress when space runs low.
void navigator.storage?.persist?.()
