import { Download, Image as ImageIcon, LayoutDashboard } from 'lucide-react'
import { dashboards } from '../data/dashboards'
import Reveal from './Reveal'
import { withBase } from '../lib/url'

const SPECTRUM = ['#6F7FD9', '#4E9E7B', '#C97B4B']

export default function Dashboards() {
  if (dashboards.length === 0) return null

  return (
    <section id="dashboards" className="max-w-5xl mx-auto px-6 py-20">
      <Reveal className="mb-4 inline-block underline-draw">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">05 — Dashboards</p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-paper">
          Data, visualized
        </h2>
      </Reveal>
      <p className="font-mono text-[11px] text-paper/35 mb-10">
        download the source file, or view a page — opens in a new tab
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        {dashboards.map((d, i) => {
          const color = SPECTRUM[i % SPECTRUM.length]
          return (
            <Reveal key={d.id} delay={i * 100}>
              <div
                className="bg-panel/60 border border-hairline rounded-sm p-5 transition-colors duration-300"
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}55`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '')}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-sm border flex items-center justify-center shrink-0"
                    style={{ borderColor: `${color}50`, color }}
                  >
                    <LayoutDashboard size={18} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-serif font-semibold text-base text-paper/90">{d.title}</span>
                      <span
                        className="font-mono text-[9px] uppercase tracking-wide border rounded-full px-2 py-0.5 shrink-0"
                        style={{ borderColor: `${color}50`, color }}
                      >
                        {d.tool}
                      </span>
                    </div>
                    <p className="font-sans font-light text-[13px] text-paper/45">{d.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {d.fileUrl && (
                    <a
                      href={withBase(d.fileUrl)}
                      download
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] border rounded-sm px-3 py-2 transition-colors duration-300 hover:brightness-110"
                      style={{ borderColor: `${color}40`, color }}
                    >
                      <Download size={12} /> {d.fileLabel ?? 'Download'}
                    </a>
                  )}
                  {d.screenshots.map((s) => (
                    <a
                      key={s.src}
                      href={withBase(s.src)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] border border-hairline rounded-sm px-3 py-2 text-paper/60 transition-colors duration-300 hover:text-paper hover:border-paper/30"
                    >
                      <ImageIcon size={12} /> {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
