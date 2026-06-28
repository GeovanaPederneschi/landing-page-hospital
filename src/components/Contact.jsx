import { useState } from 'react'

const specialties = [
  'Cardiologia', 'Ortopedia', 'Pediatria', 'Oncologia',
  'Neurologia', 'Imunologia', 'Ginecologia', 'Oftalmologia', 'Outra',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', specialty: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#4CAF82] text-sm font-bold tracking-widest uppercase">Fale conosco</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B3A6B] mt-2 mb-4">
            Agende sua Consulta
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Preencha o formulário e nossa equipe entrará em contato em até 2 horas úteis para confirmar seu agendamento.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map placeholder */}
          <div className="order-2 lg:order-1">
            <div className="bg-gray-100 rounded-2xl overflow-hidden h-64 flex items-center justify-center relative">
              {/* Stylized map placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="absolute inset-0 opacity-20">
                  {/* Grid lines suggesting a map */}
                  {[...Array(6)].map((_, i) => (
                    <div key={`h${i}`} className="absolute left-0 right-0 h-px bg-[#1B3A6B]" style={{ top: `${(i + 1) * 14}%` }} />
                  ))}
                  {[...Array(8)].map((_, i) => (
                    <div key={`v${i}`} className="absolute top-0 bottom-0 w-px bg-[#1B3A6B]" style={{ left: `${(i + 1) * 11}%` }} />
                  ))}
                </div>
              </div>
              <div className="relative z-10 text-center px-6">
                <div className="w-12 h-12 rounded-full bg-[#1B3A6B] flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <p className="font-bold text-[#1B3A6B] text-base">Hospital São Lucas</p>
                <p className="text-gray-500 text-sm mt-1">Av. das Nações, 1500 - Centro</p>
                <p className="text-gray-500 text-sm">São Paulo - SP, 01310-100</p>
              </div>
            </div>

            {/* Contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              {[
                {
                  icon: <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>,
                  label: 'Telefone',
                  value: '(11) 3000-1234',
                },
                {
                  icon: <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>,
                  label: 'E-mail',
                  value: 'contato@saolucas.com.br',
                },
                {
                  icon: <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>,
                  label: 'Horário',
                  value: 'Seg–Sex: 7h às 19h',
                },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="w-8 h-8 rounded-full bg-[#1B3A6B] bg-opacity-10 flex items-center justify-center mx-auto mb-2">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1B3A6B]">
                      {item.icon}
                    </svg>
                  </div>
                  <p className="text-xs text-gray-400 mb-0.5">{item.label}</p>
                  <p className="text-xs font-bold text-[#1B3A6B]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="order-1 lg:order-2">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#4CAF82] bg-opacity-10 flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#4CAF82]">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-[#1B3A6B] mb-2">Solicitação Enviada!</h3>
                <p className="text-gray-500 text-sm max-w-sm">
                  Nossa equipe entrará em contato em até 2 horas úteis para confirmar seu agendamento. Obrigado!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#4CAF82] text-sm font-bold hover:underline"
                >
                  Fazer nova solicitação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#1B3A6B] mb-1.5">
                      Nome completo <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#1B3A6B] mb-1.5">
                      Telefone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#1B3A6B] mb-1.5">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#1B3A6B] mb-1.5">
                    Especialidade desejada <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="specialty"
                    required
                    value={form.specialty}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors bg-white appearance-none"
                  >
                    <option value="">Selecione uma especialidade</option>
                    {specialties.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#1B3A6B] mb-1.5">
                    Mensagem / Observações
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Descreva brevemente o motivo da consulta ou qualquer observação relevante..."
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors resize-none"
                  />
                </div>

                <p className="text-xs text-gray-400">
                  Seus dados são tratados com total sigilo conforme a LGPD.
                </p>

                <button
                  type="submit"
                  className="w-full bg-[#1B3A6B] hover:bg-[#152d54] text-white font-bold py-4 rounded-lg transition-colors duration-200 text-sm"
                >
                  Solicitar Agendamento
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
