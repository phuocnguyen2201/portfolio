import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { detectLanguage } from './i18n/languages.ts'
import { englishLocale, loadLocale } from './i18n/loadLocale.ts'

// Load the language before the first render, so the page never flashes English first.
loadLocale(detectLanguage())
  .catch(() => englishLocale)
  .then((locale) => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App locale={locale} />
      </StrictMode>,
    )
  })
