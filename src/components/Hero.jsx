import { MapPin, Github, Linkedin, Mail, Download } from 'lucide-react'
import photo from '../assets/profile.jpg'
import { profile as p } from '../data/content.js'
export default function Hero() {
  return (
    <section id="home" className="hero"><div className="container hero-in">
      <div className="hero-text">
        <span className="badge"><i /> Open to graduate &amp; junior opportunities</span>
        <p className="eyebrow">Informatics Professional</p>
        <h1>{p.name}</h1>
        <h2 className="headline">{p.headline}</h2>
        <p className="tag">“{p.tagline}”</p>
        <p className="muted">{p.intro}</p>
        <p className="loc"><MapPin size={16} /> {p.location}</p>
        <div className="row">
          <a href="#projects" className="btn">Explore My Work</a>
          <a href="#contact" className="btn btn-ghost">Get In Touch</a>
          <a href="/resume.pdf" download className="btn btn-ghost"><Download size={16} /> Download CV</a>
        </div>
        <div className="socials">
          <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
          <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          <a href={`mailto:${p.email}`} aria-label="Email"><Mail size={20} /></a>
        </div>
      </div>
      <div className="photo"><img src={photo} alt="Portrait of Hlulani Isaac Mathye" width="440" height="550" fetchPriority="high" /></div>
    </div></section>)
}
