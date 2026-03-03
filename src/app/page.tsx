const topics = [
  {
    id: 'adn',
    emoji: '🧬',
    title: 'ADN',
    description: 'Estructura de doble hélice de Watson-Crick, pares de bases nitrogenadas y replicación del ADN.',
  },
  {
    id: 'packing',
    emoji: '🔬',
    title: 'Empaquetamiento Cromosómico',
    description: 'Del ADN desnudo a los nucleosomas, fibra de 30 nm y cromosoma metafásico completo.',
  },
  {
    id: 'vacio',
    emoji: '🌌',
    title: 'Vacío Cuántico',
    description: 'Campo de vacío cuántico con fluctuaciones descritas por ruido fractal de Brownian motion.',
  },
  {
    id: 'einstein',
    emoji: '⚡',
    title: 'Relatividad de Einstein',
    description: 'Curvatura del espacio-tiempo, geodésicas y pozos gravitacionales según la Relatividad General.',
  },
  {
    id: 'darwin',
    emoji: '🦋',
    title: 'Evolución de Darwin',
    description: 'Motor de mutación aleatoria con selección natural, deriva genética e historia evolutiva.',
  },
  {
    id: 'celula',
    emoji: '🔴',
    title: 'Ensamblaje Celular',
    description: 'Membrana plasmática, orgánulos y arquitectura intracelular con animaciones dinámicas.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <span className="text-2xl">🔭</span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-cyan-400">Ciencia</h1>
            <p className="text-xs text-gray-500">Next.js Boilerplate · Exploración Académica</p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <div className="text-6xl mb-6">🧬</div>
        <h2 className="text-4xl font-bold text-white mb-4">
          Sistema de Reconstrucción Académica
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
          Visualización interactiva de conceptos científicos: biología molecular, física
          relativista y evolución darwiniana. Página creada recientemente con Next.js y Three.js.
        </p>
        <a
          href="https://github.com/donato-jj/666688/pull/1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Ver app 3D completa →
        </a>
      </section>

      {/* Topics Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
          Temas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-cyan-700 transition-colors"
            >
              <div className="text-3xl mb-3">{topic.emoji}</div>
              <h4 className="text-white font-semibold mb-2">{topic.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-4 text-center text-xs text-gray-600">
        Ciencia · Next.js Boilerplate ·{' '}
        <a
          href="https://github.com/donato-jj/github.com-donato-jj-nextjs-boilerplate"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-800 hover:text-cyan-600"
        >
          GitHub
        </a>
      </footer>
    </main>
  );
}
