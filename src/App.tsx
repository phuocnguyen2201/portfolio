import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageProvider'
import { ThemeProvider } from './context/ThemeContext'
import type { Locale } from './i18n/loadLocale'
import NotFound from './pages/NotFound'
import Index from './pages/Index'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import ProjectsPage from './pages/ProjectsPage'
import AccessibilityDemo from './pages/AccessibilityDemo'

function App({ locale }: { locale: Locale }) {
  return (
    <LanguageProvider initial={locale}>
      <ThemeProvider>
        {/* Honour the visitor's "reduce motion" setting for every framer-motion animation. */}
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/portfolio" element={<Index />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/accessibility" element={<AccessibilityDemo />} />
              <Route path="/project/:slug" element={<ProjectDetailsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </MotionConfig>
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default App
