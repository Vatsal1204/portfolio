import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import Reveal from './Reveal'

const SPECTRUM = ['#C9A24B', '#C97B4B', '#C15B6C', '#9B6FC9', '#6F7FD9', '#4E9E7B']

function hexToRgb(hex: string) {
  const v = hex.replace('#', '')
  const n = parseInt(v, 16)
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`
}

function ProjectCard({ p, delay, color }: { p: (typeof projects)[number]; delay: number; color: string }) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const rgb = hexToRgb(color)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateX = ((y / rect.height) - 0.5) * -6
    const rotateY = ((x / rect.width) - 0.5) * 6
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
  }
  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <Reveal delay={delay}>
      <a
        ref={cardRef}
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative block rounded-sm overflow-hidden border bg-panel/70 aspect-[4/3] transition-[transform,border-color,box-shadow] duration-300 ease-out focus-visible:outline focus-visible:outline-1"
        style={
          {
            borderColor: 'rgba(201,162,75,0.18)',
            transformStyle: 'preserve-3d',
            '--accent': color,
            outlineColor: color,
          } as React.CSSProperties
        }
        onFocus={(e) => (e.currentTarget.style.borderColor = `${color}80`)}
        onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(201,162,75,0.18)')}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(${rgb},0.16), transparent 70%)`,
          }}
        />
        {/* border glow on hover, per-card accent */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ring-1 rounded-sm"
          style={{ boxShadow: `0 0 32px -6px rgba(${rgb},0.45)`, ['--tw-ring-color' as any]: `${color}80` }}
        />

        <div className="absolute top-0 left-0 right-0 flex items-center gap-1.5 px-4 py-2.5 border-b border-hairline bg-ink/40">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: `${color}99` }} />
          <span className="font-mono text-[10px] text-paper/35 ml-1 truncate">{p.id}.py</span>
        </div>

        <div className="absolute inset-0 flex flex-col justify-end p-6 pt-12">
          <h3 className="font-serif font-semibold text-paper text-xl leading-snug mb-2">{p.title}</h3>
          <p className="font-sans font-light text-[13px] text-paper/45 line-clamp-2 mb-4">{p.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] rounded-full px-2.5 py-1 border"
                style={{ color, borderColor: `${color}40` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute top-4 right-4 w-8 h-8 rounded-full border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ borderColor: `${color}50`, color }}
        >
          <ExternalLink size={13} />
        </div>
      </a>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
      <Reveal className="mb-4 inline-block underline-draw">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">03 — Projects</p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-paper">
          Deployed, end to end
        </h2>
      </Reveal>
      <p className="font-mono text-[11px] text-paper/35 mb-10">click any project to open the live app in a new tab</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} delay={(i % 3) * 90} color={SPECTRUM[i % SPECTRUM.length]} />
        ))}
      </div>
    </section>
  )
}
