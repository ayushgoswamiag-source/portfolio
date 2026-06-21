import { lazy, Suspense } from 'react'
import './index.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

// Lazy-load the below-the-fold sections so they are split into
// separate chunks and only downloaded when needed (faster initial load).
const Projects = lazy(() => import('./components/Projects.jsx'))
const Skills = lazy(() => import('./components/Skills.jsx'))
const Resume = lazy(() => import('./components/Resume.jsx'))
const Contact = lazy(() => import('./components/Contact.jsx'))

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="loading">Loading…</div>}>
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </main>
    </>
  )
}

export default App
