import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
const links = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Achievements', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(l => { const el = document.getElementById(l.toLowerCase()); el && io.observe(el) }); return () => io.disconnect()
  }, [])
  return (
    <header className="nav"><div className="container nav-in">
      <a href="#home" className="logo" aria-label="Home"><span>HM</span>.</a>
      <nav className={open ? 'links open' : 'links'} aria-label="Primary">
        {links.slice(0, -1).map(l => <a key={l} href={`#${l.toLowerCase()}`} className={active === l.toLowerCase() ? 'active' : ''} onClick={() => setOpen(false)}>{l}</a>)}
        <a href="#contact" className="btn btn-sm" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div></header>)
}
