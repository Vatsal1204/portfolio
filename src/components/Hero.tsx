import { useRef, useCallback, useEffect, useState } from 'react'
import { ArrowDown, Download } from 'lucide-react'

const SPOTLIGHT_RADIUS = 150

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)
  const [isTouch, setIsTouch] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches)
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  const moveSpotlight = useCallback((clientX: number, clientY: number) => {
    const container = containerRef.current
    const reveal = revealRef.current
    if (!container || !reveal) return
    const rect = container.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top
    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      reveal.style.setProperty('--x', `${x}px`)
      reveal.style.setProperty('--y', `${y}px`)
      reveal.style.opacity = '1'
    })
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => moveSpotlight(e.clientX, e.clientY)
  const handleTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0]
    if (t) moveSpotlight(t.clientX, t.clientY)
  }
  const handleLeave = () => {
    if (revealRef.current) revealRef.current.style.opacity = '0'
  }

  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex flex-col items-end justify-end overflow-hidden bg-ink text-paper"
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleLeave}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleLeave}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/photo-base.png`}
          alt="Vatsal Pitroda"
          className="absolute inset-0 w-full h-full object-cover animate-[kenburns_22s_ease-in-out_infinite_alternate]"
          style={{ filter: 'contrast(1.08) saturate(1.1) brightness(1.05)', objectPosition: '50% 12%' }}
          draggable={false}
        />
        {/* gradient only builds up toward the bottom so the face stays clean and visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 0%, transparent 45%, rgba(7,7,10,0.55) 70%, #07070A 96%)' }} />
        <div className="absolute inset-0 grid-veil opacity-10" />

        {/* drifting particles for a quiet futuristic touch */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(7)].map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-gold/50"
              style={{
                width: `${3 + (i % 3)}px`,
                height: `${3 + (i % 3)}px`,
                left: `${8 + i * 13}%`,
                bottom: '-10px',
                animation: `drift-up ${9 + i * 1.6}s linear ${i * 1.1}s infinite`,
                opacity: 0.5,
              }}
            />
          ))}
        </div>

        <div
          ref={revealRef}
          className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300"
          style={
            {
              opacity: isTouch ? 0.85 : 0,
              '--x': '50%',
              '--y': '35%',
              WebkitMaskImage: `radial-gradient(circle ${SPOTLIGHT_RADIUS}px at var(--x) var(--y), black 0%, black 55%, transparent 100%)`,
              maskImage: `radial-gradient(circle ${SPOTLIGHT_RADIUS}px at var(--x) var(--y), black 0%, black 55%, transparent 100%)`,
            } as React.CSSProperties
          }
        >
          <img
            src={`${import.meta.env.BASE_URL}images/photo-reveal.jpeg`}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-90"
            style={{ filter: 'grayscale(0.55) sepia(0.45) saturate(1.3) contrast(1.05) brightness(0.95)', objectPosition: '50% 15%' }}
            draggable={false}
          />
          <div className="absolute inset-0 ring-1 ring-gold/30" />
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-20 pt-40 text-center flex flex-col items-center gap-7">
        <span
          className="font-mono text-sm uppercase tracking-[0.35em] text-gold flex items-center gap-3 transition-all duration-700 ease-out"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(14px)' }}
        >
          <span className="w-8 h-px bg-gold/60" />
          AI &middot; ML &middot; Data Science
          <span className="w-8 h-px bg-gold/60" />
        </span>

        <h1
          className="font-serif font-semibold text-6xl sm:text-8xl leading-[1.05] tracking-tight transition-all duration-700 ease-out"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(18px)', transitionDelay: '100ms' }}
        >
          Vatsal <span className="gold-shimmer italic">Pitroda</span>
        </h1>

        <p
          className="font-sans font-light text-lg sm:text-xl text-paper/70 max-w-xl leading-relaxed transition-all duration-700 ease-out"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(18px)', transitionDelay: '200ms' }}
        >
          4th-year Engineering student crafting end-to-end machine learning
          systems — trained, refined, and deployed as real, working products.
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-4 mt-3 transition-all duration-700 ease-out"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(18px)', transitionDelay: '320ms' }}
        >
          <a
            href="#projects"
            className="btn-sweep font-mono text-sm tracking-wide uppercase bg-gold text-ink px-8 py-4 rounded-sm hover:bg-gold-soft hover:scale-[1.03] transition-all duration-300 shadow-gold"
          >
            View Projects
          </a>
          <a
            href={`${import.meta.env.BASE_URL}resume/Vatsal_Pitroda_Resume.pdf`}
            download
            className="btn-sweep font-mono text-sm tracking-wide uppercase border border-gold/40 text-paper px-8 py-4 rounded-sm hover:border-gold hover:text-gold hover:scale-[1.03] transition-all duration-300 flex items-center gap-2"
          >
            <Download size={15} /> Resume
          </a>
        </div>

        {isTouch && (
          <p className="font-mono text-xs text-paper/30 mt-1">drag your finger across the photo</p>
        )}
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-gold/50 hover:text-gold transition-colors duration-300 float-slow"
      >
        <ArrowDown size={20} strokeWidth={1.5} />
      </a>
    </section>
  )
}
