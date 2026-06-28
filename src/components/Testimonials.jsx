const testimonials = [
  {
    name: 'Maria Aparecida Santos',
    age: '62 anos',
    specialty: 'Cardiologia',
    text: 'O cuidado que recebi na cardiologia do Hospital São Lucas foi excepcional. Os médicos me explicaram cada etapa do tratamento com clareza e paciência. Me sinto em débito com todos os profissionais que cuidaram de mim durante a internação.',
    rating: 5,
    initials: 'MA',
    color: 'bg-[#1B3A6B]',
  },
  {
    name: 'Carlos Eduardo Ferreira',
    age: '45 anos',
    specialty: 'Ortopedia',
    text: 'Após minha cirurgia no joelho, a recuperação foi muito mais rápida do que eu esperava. A equipe de fisioterapia é incrível e o acompanhamento pós-operatório foi impecável. Recomendo o Hospital São Lucas de olhos fechados.',
    rating: 5,
    initials: 'CE',
    color: 'bg-[#4CAF82]',
  },
  {
    name: 'Fernanda Oliveira Costa',
    age: '34 anos',
    specialty: 'Pediatria',
    text: 'Minha filha precisou ser internada e eu estava muito assustada. A pediatria do São Lucas nos acolheu com tanto carinho que nos sentimos em casa. Os médicos eram sempre disponíveis para tirar dúvidas. Gratidão eterna!',
    rating: 5,
    initials: 'FO',
    color: 'bg-purple-600',
  },
  {
    name: 'Roberto Mendonça Lima',
    age: '58 anos',
    specialty: 'Oncologia',
    text: 'Passar pelo tratamento oncológico é desafiador, mas a equipe do Hospital São Lucas tornou essa jornada mais leve. O suporte psicológico integrado ao tratamento fez toda a diferença para mim e minha família.',
    rating: 5,
    initials: 'RM',
    color: 'bg-teal-600',
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {[...Array(count)].map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="w-4 h-4 fill-yellow-400">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#4CAF82] text-sm font-bold tracking-widest uppercase">Quem nos conhece, confia</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B3A6B] mt-2 mb-4">
            Depoimentos de Pacientes
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            A satisfação dos nossos pacientes é o maior reconhecimento do trabalho que realizamos todos os dias.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
            >
              <StarRating count={t.rating} />

              <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center shrink-0`}>
                  <span className="text-white text-sm font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="font-bold text-[#1B3A6B] text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.age} · {t.specialty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          {[
            { value: '50.000+', label: 'Pacientes atendidos por ano' },
            { value: '4.9/5', label: 'Avaliação média no Google' },
            { value: '30 anos', label: 'De história e confiança' },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-2xl font-black text-[#1B3A6B]">{item.value}</p>
              <p className="text-gray-500 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
