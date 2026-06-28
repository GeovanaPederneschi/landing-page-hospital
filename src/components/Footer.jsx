const links = {
  'Hospital': [
    { label: 'Sobre Nós', href: '#' },
    { label: 'Nossa Equipe', href: '#' },
    { label: 'Acreditações', href: '#' },
    { label: 'Trabalhe Conosco', href: '#' },
  ],
  'Serviços': [
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Exames e Diagnósticos', href: '#' },
    { label: 'Centro Cirúrgico', href: '#' },
    { label: 'UTI', href: '#' },
  ],
  'Pacientes': [
    { label: 'Agendar Consulta', href: '#contato' },
    { label: 'Resultado de Exames', href: '#' },
    { label: 'Convênios Aceitos', href: '#' },
    { label: 'Ouvidoria', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#0d1f3c]">
      {/* Emergency banner */}
      <div className="bg-red-700 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white animate-pulse" />
              <span className="text-white font-bold text-sm uppercase tracking-wide">Emergência 24 horas</span>
            </div>
            <span className="text-red-200 hidden sm:block">|</span>
            <a
              href="tel:08001234567"
              className="text-white font-black text-2xl tracking-wider hover:text-red-200 transition-colors"
            >
              0800 123 4567
            </a>
            <span className="text-red-200 text-sm">Ligue agora — atendimento imediato</span>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#4CAF82] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                </svg>
              </div>
              <span className="text-white font-bold text-lg">Hospital São Lucas</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Há 30 anos cuidando de vidas com excelência, humanização e tecnologia de ponta.
            </p>
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">
                <span className="text-gray-500">Endereço:</span>{' '}
                Av. das Nações, 1500 - Centro, São Paulo - SP
              </p>
              <p className="text-gray-400 text-sm">
                <span className="text-gray-500">Tel:</span>{' '}
                (11) 3000-1234
              </p>
              <p className="text-gray-400 text-sm">
                <span className="text-gray-500">E-mail:</span>{' '}
                contato@saolucas.com.br
              </p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-gray-400 hover:text-[#4CAF82] text-sm transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs text-center sm:text-left">
              © 2026 Hospital São Lucas. Todos os direitos reservados.
              <span className="block sm:inline sm:ml-2">CNPJ: 12.345.678/0001-90 · CRM-SP: 987654</span>
            </p>
            <div className="flex items-center gap-3">
              {['JCI', 'ONA', 'ISO'].map(cert => (
                <div key={cert} className="border border-gray-700 rounded px-2.5 py-1">
                  <span className="text-gray-400 text-xs font-bold">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
