const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
      </svg>
    ),
    title: 'Equipe Multidisciplinar',
    desc: 'Mais de 200 especialistas trabalhando de forma integrada para garantir o melhor tratamento.',
    color: 'bg-blue-50 text-[#1B3A6B]',
    accent: 'bg-[#1B3A6B]',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
      </svg>
    ),
    title: 'Tecnologia de Ponta',
    desc: 'Equipamentos modernos de diagnóstico e tratamento, incluindo ressonância magnética e tomografia.',
    color: 'bg-green-50 text-[#4CAF82]',
    accent: 'bg-[#4CAF82]',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
      </svg>
    ),
    title: 'Segurança e Privacidade',
    desc: 'Prontuário eletrônico seguro e processos rigorosos de controle de infecção hospitalar.',
    color: 'bg-purple-50 text-purple-700',
    accent: 'bg-purple-600',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    title: 'Acreditação Hospitalar',
    desc: 'Certificados pelas principais acreditadoras nacionais e internacionais de qualidade hospitalar.',
    color: 'bg-yellow-50 text-yellow-700',
    accent: 'bg-yellow-500',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
      </svg>
    ),
    title: 'Humanização no Atendimento',
    desc: 'Atendimento acolhedor centrado no paciente, com escuta ativa e comunicação transparente.',
    color: 'bg-red-50 text-red-600',
    accent: 'bg-red-500',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
      </svg>
    ),
    title: 'Programa de Saúde Preventiva',
    desc: 'Check-ups completos e programas de prevenção para cuidar da sua saúde antes que os problemas apareçam.',
    color: 'bg-teal-50 text-teal-700',
    accent: 'bg-teal-600',
  },
]

export default function Structure() {
  return (
    <section id="estrutura" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#4CAF82] text-sm font-bold tracking-widest uppercase">Por que nos escolher</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B3A6B] mt-2 mb-4">
            Nossa Estrutura
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Investimos continuamente em infraestrutura, tecnologia e capacitação humana para oferecer o mais alto padrão de cuidado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <div
              key={i}
              className="rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow duration-200"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feat.color}`}>
                {feat.icon}
              </div>
              <h3 className="font-bold text-[#1B3A6B] text-base mb-2">{feat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Visual highlight bar */}
        <div className="mt-16 bg-[#1B3A6B] rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="flex-1">
            <h3 className="text-white text-2xl font-black mb-2">UTI de Alta Complexidade</h3>
            <p className="text-blue-200 text-sm leading-relaxed">
              Nossa Unidade de Terapia Intensiva conta com 60 leitos equipados com monitoramento contínuo e suporte avançado de vida, operada por intensivistas 24 horas.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 shrink-0">
            {[
              { n: '60', l: 'Leitos de UTI' },
              { n: '24h', l: 'Monitoramento' },
              { n: '100%', l: 'Isolamento' },
              { n: '5★', l: 'Avaliação' },
            ].map((item, i) => (
              <div key={i} className="bg-white bg-opacity-10 rounded-lg p-3 text-center">
                <p className="text-[#4CAF82] font-black text-xl">{item.n}</p>
                <p className="text-blue-200 text-xs">{item.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
