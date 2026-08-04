import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { withBase } from '../lib/url'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#dashboards', label: 'Dashboards' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-hairline' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#top" className="font-serif font-semibold text-lg tracking-wide text-paper flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block animate-pulse" />
          Vatsal Pitroda
        </a>

        <div className="hidden md:flex items-center gap-9 font-mono uppercase tracking-widest">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative text-paper/55 hover:text-paper transition-colors duration-300 group text-[13px]">
              {l.label}
              <span
                className="absolute left-0 -bottom-1.5 w-0 h-px transition-all duration-300 group-hover:w-full"
                style={{ background: 'linear-gradient(90deg, #C9A24B, #C15B6C, #6F7FD9)' }}
              />
            </a>
          ))}
          <a
            href={withBase('/resume/Vatsal_Pitroda_Resume.pdf')}
            download
            className="border border-gold/40 text-gold px-4 py-2 rounded-sm hover:bg-gold hover:text-ink transition-colors duration-300"
          >
            Resume
          </a>
        </div>

        <button className="md:hidden p-2 text-paper" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden flex flex-col gap-1 px-6 pb-5 font-mono text-xs uppercase tracking-widest bg-ink/95">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-paper/60 border-b border-hairline"
            >
              {l.label}
            </a>
          ))}
          <a href={withBase('/resume/Vatsal_Pitroda_Resume.pdf')} download className="py-3 text-gold">
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
