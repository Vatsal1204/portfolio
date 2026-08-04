import { Mail, Phone, Github, Linkedin, Download } from 'lucide-react'
import Reveal from './Reveal'
import { withBase } from '../lib/url'

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
      <Reveal>
        <div className="relative border border-hairline rounded-sm p-10 sm:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-sapphire/20 to-transparent pointer-events-none" />
          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-4">07 — Contact</p>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl mb-4 text-paper">
              Let's build something.
            </h2>
            <p className="font-light text-paper/50 mb-10 max-w-md mx-auto">
              Open to internships, roles, and collaborations in AI/ML &amp; Data Science.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:pitrodavatsal1242005@gmail.com"
                className="btn-sweep flex items-center gap-2 font-mono text-xs uppercase tracking-wide bg-gold text-ink px-5 py-3.5 rounded-sm hover:bg-gold-soft hover:scale-105 transition-all duration-300"
              >
                <Mail size={14} /> Email
              </a>
              <a
                href="tel:+919979677929"
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide border border-hairline px-5 py-3.5 rounded-sm hover:border-gold/50 hover:text-gold transition-colors duration-300"
              >
                <Phone size={14} /> Call
              </a>
              <a
                href="https://github.com/Vatsal1204"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide border border-hairline px-5 py-3.5 rounded-sm hover:border-gold/50 hover:text-gold transition-colors duration-300"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/vatsal-pitroda-18a43931a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide border border-hairline px-5 py-3.5 rounded-sm hover:border-gold/50 hover:text-gold transition-colors duration-300"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href={withBase('/resume/Vatsal_Pitroda_Resume.pdf')}
                download
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide border border-hairline px-5 py-3.5 rounded-sm hover:border-gold/50 hover:text-gold transition-colors duration-300"
              >
                <Download size={14} /> Resume
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
