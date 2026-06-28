export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient simulating hospital corridor */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0d1f3c] via-[#1B3A6B] to-[#122a50]"
        aria-hidden="true"
      />

      {/* Decorative elements suggesting hospital environment */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#4CAF82] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#4CAF82] to-transparent" />
        {/* Vertical lines suggesting corridor */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-px bg-white opacity-20"
            style={{ left: `${(i + 1) * 12}%` }}
          />
        ))}
      </div>

      {/* Overlay pattern */}
      <div className="absolute inset-0 bg-[#1B3A6B] opacity-60" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#4CAF82] bg-opacity-20 border border-[#4CAF82] border-opacity-40 rounded-full px-4 py-1.5 mb-6">
          <div className="w-2 h-2 rounded-full bg-[#4CAF82] animate-pulse" />
          <span className="text-[#4CAF82] text-sm font-medium tracking-wide">Atendimento 24 horas</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
          Cuidando de você<br />
          <span className="text-[#4CAF82]">com excelência</span>
        </h1>

        <p className="text-blue-200 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Há 30 anos oferecendo saúde de qualidade com tecnologia de ponta,
          humanização no atendimento e os melhores especialistas do Brasil.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contato"
            className="bg-[#4CAF82] hover:bg-[#3d9e72] text-white font-bold text-base px-8 py-4 rounded-lg transition-colors duration-200 shadow-lg"
          >
            Agendar Consulta
          </a>
          <a
            href="#especialidades"
            className="border-2 border-white border-opacity-40 hover:border-opacity-80 text-white font-bold text-base px-8 py-4 rounded-lg transition-all duration-200"
          >
            Nossas Especialidades
          </a>
        </div>

        {/* Emergency badge */}
        <div className="mt-12 inline-flex items-center gap-3 bg-white bg-opacity-10 backdrop-blur rounded-lg px-5 py-3 border border-white border-opacity-20">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <span className="text-white text-sm">
            Emergência 24h: <span className="font-bold text-white">0800 123 4567</span>
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-blue-300 text-xs tracking-widest uppercase">Saiba mais</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-300 to-transparent" />
      </div>
    </section>
  )
}
