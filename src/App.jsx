import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import { About, Skills, Experience, Education, Achievements, Contact, Footer } from './components/Sections.jsx'
import { ArrowUp } from 'lucide-react'

export default function App() {
  const [top, setTop] = useState(false)
  useEffect(() => {
    const on = () => setTop(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return (<>
    <Navbar />
    <main><Hero /><About /><Skills /><Experience /><Projects /><Education /><Achievements /><Contact /></main>
    <Footer />
    {top && <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>}
  </>)
}
