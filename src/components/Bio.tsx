import Reveal from './Reveal'

const specs: [string, string][] = [
  ['Education', 'B.E., Government Engineering College, Rajkot'],
  ['Year', '4th Year'],
  ['CGPA', '7.5'],
  ['Focus', 'AI / ML / Data Science'],
  ['Location', 'Kankot, Rajkot, Gujarat'],
  ['Status', 'Open to opportunities'],
]

export default function Bio() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-28">
      <Reveal className="mb-14 inline-block underline-draw">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">01 — About</p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-paper">
          Building end-to-end AI, not just notebooks
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
        <Reveal delay={80} className="space-y-5 text-paper/55 text-base font-light leading-relaxed max-w-[54ch]">
          <p>
            I'm <strong className="text-paper font-medium">Vatsal Pitroda</strong>, a
            4th-year Engineering student specializing in{' '}
            <strong className="text-paper font-medium">AI, Machine Learning, and Data Science</strong>{' '}
            at Government Engineering College, Rajkot.
          </p>
          <p>
            I work across the full pipeline — from cleaning and modeling data with{' '}
            <strong className="text-paper font-medium">RandomForest, BERT, DistilBERT and RoBERTa</strong>,
            to shipping the result as a live, usable app. Every project I build gets deployed, not just prototyped.
          </p>
          <p>
            Outside of modeling, I work with{' '}
            <strong className="text-paper font-medium">Power BI and SQL</strong> for analysis, and I'm exploring
            workflow automation with <strong className="text-paper font-medium">n8n</strong> to connect AI systems
            to real tools people use.
          </p>
        </Reveal>

        <Reveal delay={160} className="bg-panel/60 border border-hairline rounded-sm overflow-hidden backdrop-blur-sm">
          <div className="font-mono text-[10px] uppercase tracking-widest text-gold/70 px-6 py-3.5 border-b border-hairline">
            Profile
          </div>
          {specs.map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between gap-4 px-6 py-3.5 border-b border-hairline last:border-b-0 text-sm"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-paper/35">{k}</span>
              <span className="font-medium text-paper/85 text-right">{v}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
