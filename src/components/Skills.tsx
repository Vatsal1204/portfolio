import Reveal from './Reveal'

const groups = [
  { title: 'Data Analyst', items: ['Power BI', 'Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL'], color: '#C15B6C' },
  { title: 'Specialties', items: ['Machine Learning', 'Deep Learning', 'Generative AI', 'n8n'], color: '#6F7FD9' },
  { title: 'Soft Skills', items: ['Communication', 'Time Management', 'Creativity'], color: '#4E9E7B' },
]

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
      <Reveal className="mb-14 inline-block underline-draw">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">02 — Skills</p>
        <h2 className="font-serif font-semibold text-3xl sm:text-4xl tracking-tight text-paper">Toolkit</h2>
      </Reveal>

      <div className="grid sm:grid-cols-3 gap-5">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 100}>
            <div
              className="bg-panel/60 border border-hairline rounded-sm p-6 h-full backdrop-blur-sm transition-colors duration-500"
              style={{ borderColor: 'rgba(201,162,75,0.18)' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${g.color}66`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(201,162,75,0.18)')}
            >
              <h3
                className="font-mono text-[10px] uppercase tracking-widest mb-5"
                style={{ color: g.color }}
              >
                {g.title}
              </h3>
              <Reveal delay={i * 100 + 150} className="flex flex-wrap gap-2 stagger">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] text-paper/65 border border-hairline rounded-full px-3 py-1.5 transition-all duration-300 hover:scale-105"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${g.color}80`
                      e.currentTarget.style.color = g.color
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = ''
                      e.currentTarget.style.color = ''
                    }}
                  >
                    {item}
                  </span>
                ))}
              </Reveal>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
