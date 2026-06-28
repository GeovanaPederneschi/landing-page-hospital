const specialties = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402C1 3.199 3.503.5 6.5.5c1.972 0 3.805 1.078 4.5 3 .695-1.922 2.528-3 4.5-3C18.497.5 21 3.199 21 7.191c0 4.105-5.37 8.863-11 14.402z"/>
      </svg>
    ),
    name: 'Cardiologia',
    desc: 'Diagnóstico e tratamento completo de doenças do coração e sistema cardiovascular.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M11 20h2V8h3l-4-4-4 4h3zm0 0h2v2h-2z M6.5 17.5c.83 0 1.5-.67 1.5-1.5S7.33 14.5 6.5 14.5 5 15.17 5 16s.67 1.5 1.5 1.5zm11 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5z"/>
      </svg>
    ),
    name: 'Ortopedia',
    desc: 'Tratamento de lesões ósseas, musculares e articulares com técnicas avançadas.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    name: 'Pediatria',
    desc: 'Cuidado especializado para crianças e adolescentes, do nascimento à adolescência.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
    ),
    name: 'Oncologia',
    desc: 'Centro oncológico completo com tratamentos modernos e suporte humanizado.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/>
      </svg>
    ),
    name: 'Neurologia',
    desc: 'Diagnóstico e tratamento de distúrbios do sistema nervoso central e periférico.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
      </svg>
    ),
    name: 'Imunologia',
    desc: 'Tratamento de doenças autoimunes e alergias com abordagem multidisciplinar.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    ),
    name: 'Ginecologia',
    desc: 'Saúde feminina integral com acompanhamento preventivo e tratamentos especializados.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
      </svg>
    ),
    name: 'Oftalmologia',
    desc: 'Cuidados visuais completos com tecnologia de diagnóstico e cirurgia de alta precisão.',
  },
]

export default function Specialties() {
  return (
    <section id="especialidades" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#4CAF82] text-sm font-bold tracking-widest uppercase">O que oferecemos</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B3A6B] mt-2 mb-4">
            Nossas Especialidades
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Contamos com mais de 50 especialidades médicas para oferecer cuidado completo e integrado a você e sua família.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((spec, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#4CAF82] hover:border-opacity-50 transition-all duration-200 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-[#1B3A6B] bg-opacity-10 flex items-center justify-center mb-4 text-[#1B3A6B] group-hover:bg-[#4CAF82] group-hover:text-white transition-all duration-200">
                {spec.icon}
              </div>
              <h3 className="font-bold text-[#1B3A6B] text-lg mb-2">{spec.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{spec.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
