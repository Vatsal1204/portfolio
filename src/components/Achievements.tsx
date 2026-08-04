import { Award, FileText, ExternalLink, Trophy } from 'lucide-react'
import { certificates, achievements } from '../data/achievements'
import Reveal from './Reveal'
import { withBase } from '../lib/url'

const SPECTRUM = ['#C15B6C', '#6F7FD9', '#4E9E7B', '#C97B4B']

export default function Achievements() {
  return (
    <section id="achievements" className="max-w-5xl mx-auto px-6 py-20">
      <Reveal className="mb-4 inline-block underline-draw">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">06 — Record</p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-paper">
          Certifications &amp; Achievements
        </h2>
      </Reveal>
      <p className="font-mono text-[11px] text-paper/35 mb-10">click a certificate to open it in a new tab</p>

      <div className="grid md:grid-cols-2 gap-5 mb-6">
        {certificates.map((c, i) => {
          const color = SPECTRUM[i % SPECTRUM.length]
          return (
            <Reveal key={c.id} delay={(i % 2) * 100}>
              <a
                href={withBase(c.fileUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 bg-panel/60 border border-hairline rounded-sm p-5 transition-colors duration-300 focus-visible:outline focus-visible:outline-1"
                style={{ ['--tw-outline-color' as any]: color }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}55`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '')}
              >
                <div
                  className="w-9 h-9 rounded-sm border flex items-center justify-center shrink-0"
                  style={{ borderColor: `${color}50`, color }}
                >
                  <FileText size={16} strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm leading-snug mb-1 text-paper/90">{c.title}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wide text-paper/35">
                    {c.issuer} &middot; {c.date}
                  </div>
                </div>
                <ExternalLink
                  size={13}
                  className="text-paper/20 transition-colors duration-300 shrink-0 mt-1"
                  style={{ color: undefined }}
                />
              </a>
            </Reveal>
          )
        })}
      </div>

      {achievements.length > 0 && (
        <Reveal>
          <div className="bg-panel/60 border border-hairline rounded-sm p-6">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-paper/35 mb-5 flex items-center gap-2">
              <Trophy size={13} className="text-gold" strokeWidth={1.5} /> Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((a) => (
                <div key={a.title} className="flex items-start gap-3 group">
                  <Award
                    size={16}
                    className="text-gold shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                    strokeWidth={1.5}
                  />
                  <div>
                    <div className="font-medium text-sm text-paper/90">{a.title}</div>
                    <div className="font-mono text-[11px] text-paper/40 mt-1">{a.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </section>
  )
}
