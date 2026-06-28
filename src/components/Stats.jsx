const stats = [
  { value: '30', suffix: '+', label: 'Anos de História', desc: 'Décadas de excelência médica' },
  { value: '200', suffix: '+', label: 'Médicos Especializados', desc: 'Profissionais dedicados' },
  { value: '50', suffix: '+', label: 'Especialidades', desc: 'Cobertura médica completa' },
  { value: '98', suffix: '%', label: 'Satisfação dos Pacientes', desc: 'Avaliado pelos nossos pacientes' },
]

export default function Stats() {
  return (
    <section className="bg-[#1B3A6B] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="flex items-end justify-center gap-1 mb-1">
                <span className="text-4xl sm:text-5xl font-black text-white">{stat.value}</span>
                <span className="text-2xl sm:text-3xl font-bold text-[#4CAF82] mb-1">{stat.suffix}</span>
              </div>
              <p className="text-white font-bold text-sm sm:text-base mb-1">{stat.label}</p>
              <p className="text-blue-300 text-xs sm:text-sm">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
