import { Code2, Workflow, ShieldCheck, Wrench, RefreshCw, Mail, Phone, MessageCircle, Linkedin, Github, GraduationCap, Award, Briefcase } from 'lucide-react'
import { profile as p, about, skills, experience as ex, education as ed, achievements, learning } from '../data/content.js'

const Icons = { Code2, Workflow, ShieldCheck, Wrench, RefreshCw }
const Head = ({ id, t, s }) => (<><h2 className="title reveal">{t}</h2>{s && <p className="sub reveal">{s}</p>}</>)

export const About = () => (
  <section id="about" className="sec alt"><div className="container two">
    <div><Head t="A Little About Me" />{about.map(t => <p key={t} className="muted reveal">{t}</p>)}</div>
    <aside className="card reveal"><h3>Quick Facts</h3>
      <dl><dt>Location</dt><dd>{p.location}</dd><dt>Qualification</dt><dd>Diploma in Informatics (ICT), TUT</dd>
        <dt>Current</dt><dd>WIL Intern, ICEP-TUT</dd><dt>Focus</dt><dd>Business Analysis · Testing · Data</dd><dt>Looking for</dt><dd>Graduate &amp; junior opportunities</dd></dl>
    </aside>
  </div></section>)

export const Skills = () => (
  <section id="skills" className="sec"><div className="container">
    <Head t="Technical Skills" s="Skills I have applied in academic projects and my WIL placement." />
    <div className="grid g3">{skills.map(s => { const I = Icons[s.icon]; return (
      <div key={s.title} className="card reveal"><span className="ico"><I size={22} /></span><h3>{s.title}</h3>
        <div className="chips">{s.items.map(i => <span key={i}>{i}</span>)}</div></div>) })}</div>
  </div></section>)

export const Experience = () => (
  <section id="experience" className="sec alt"><div className="container">
    <Head t="Professional Experience" />
    <div className="timeline"><div className="card reveal"><span className="dot" />
      <p className="cat"><Briefcase size={14} /> {ex.type} · {ex.period}</p><h3>{ex.role}</h3><p className="org">{ex.org}</p>
      <p className="muted">{ex.summary}</p><h4>Responsibilities &amp; contributions</h4><ul>{ex.duties.map(d => <li key={d}>{d}</li>)}</ul>
      <h4>Project environment</h4><div className="chips">{ex.env.map(e => <span key={e}>{e}</span>)}</div>
      <p className="note">University-required Work Integrated Learning placement, not permanent employment.</p></div></div>
  </div></section>)

export const Education = () => (
  <section id="education" className="sec"><div className="container">
    <Head t="Education & Academic Background" />
    <div className="card reveal edu"><span className="ico"><GraduationCap size={24} /></span><div>
      <h3>{ed.qualification}</h3><p className="org">{ed.school}</p><p className="muted">{ed.faculty}</p>
      <p className="status">{ed.status}</p></div></div>
    <div className="card reveal"><h3>Further Studies</h3><p className="muted">{ed.future}</p></div>
  </div></section>)

export const Achievements = () => (
  <section id="achievements" className="sec alt"><div className="container">
    <Head t="Achievements & Recognition" />
    <div className="grid g2">{achievements.map(a => (
      <div key={a.title} className={`card reveal ${a.featured ? 'win' : ''}`}><span className="ico"><Award size={22} /></span>
        <p className="cat">{a.tag}</p><h3>{a.title}</h3><p className="muted">{a.text}</p></div>))}</div>
    <h3 className="reveal sm">Cloud Technology Learning <small>(learning exposure, not professional certifications)</small></h3>
    <div className="grid g2">{learning.map(l => (<div key={l.title} className="card reveal"><h3>{l.title}</h3><div className="chips">{l.items.map(i => <span key={i}>{i}</span>)}</div></div>))}</div>
  </div></section>)

export const Contact = () => {
  const L = [[Mail, 'Email', p.email, `mailto:${p.email}`], [Phone, 'Phone', p.phone, `tel:${p.phoneHref}`],
    [MessageCircle, 'WhatsApp', p.whatsapp, `https://wa.me/${p.whatsappHref}`], [Linkedin, 'LinkedIn', 'Hlulani Isaac Mathye', p.linkedin], [Github, 'GitHub', 'Hlulani-Mathye', p.github]]
  return (
    <section id="contact" className="sec"><div className="container">
      <h2 className="title reveal">Let’s Connect.</h2><p className="sub reveal">Have an opportunity, project or idea in mind? I would love to connect and explore how I can contribute.</p>
      <div className="grid g3">{L.map(([I, l, v, h]) => (
        <a key={l} className="card reveal contact" href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <span className="ico"><I size={22} /></span><div><p className="cat">{l}</p><p>{v}</p></div></a>))}</div>
    </div></section>)
}

export const Footer = () => (
  <footer className="foot"><div className="container">© {new Date().getFullYear()} Hlulani Isaac Mathye. All rights reserved.</div></footer>)
