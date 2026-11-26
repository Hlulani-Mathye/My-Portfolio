import { useEffect, useState } from 'react'
import { Trophy, X, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content.js'
export default function Projects() {
  const [sel, setSel] = useState(null)
  useEffect(() => {
    const k = e => e.key === 'Escape' && setSel(null)
    document.body.style.overflow = sel ? 'hidden' : ''; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [sel])
  return (
    <section id="projects" className="sec"><div className="container">
      <h2 className="title reveal">Featured Projects</h2>
      <p className="sub reveal">Academic, WIL and hackathon work. Several are solution concepts or prototypes rather than deployed systems.</p>
      <div className="grid g3">
        {projects.map((x, i) => (
          <article key={x.title} className={`card reveal ${x.badge ? 'win' : ''}`} style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            {x.badge && <span className="ribbon"><Trophy size={14} /> {x.badge}</span>}
            <p className="cat">{x.category}</p><h3>{x.title}</h3><p className="muted">{x.desc}</p>
            <div className="chips">{x.tools.map(t => <span key={t}>{t}</span>)}</div>
            <button className="link" onClick={() => setSel(x)}>View details <ArrowUpRight size={16} /></button>
          </article>))}
      </div>
    </div>
      {sel && <div className="modal-bg" onClick={() => setSel(null)}><div className="modal" role="dialog" aria-modal="true" aria-label={sel.title} onClick={e => e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={() => setSel(null)}><X /></button>
        <p className="cat">{sel.category}</p><h3>{sel.title}</h3><p className="muted">{sel.desc}</p>
        <h4>Problem addressed</h4><p className="muted">{sel.problem}</p>
        <h4>My contribution</h4><ul>{sel.contribution.map(c => <li key={c}>{c}</li>)}</ul>
        <h4>Tools &amp; methods</h4><div className="chips">{sel.tools.map(t => <span key={t}>{t}</span>)}</div>
        <p className="note">{sel.note}</p>
      </div></div>}
    </section>)
}
