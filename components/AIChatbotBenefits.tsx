interface Benefit {
  icon: string
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: '📞',
    title: 'Kevesebb telefon',
    description: 'Az AI chatbot válaszol a leggyakoribb kérdésekre, így kevesebb telefonhívás érkezik',
  },
  {
    icon: '⚡',
    title: 'Gyorsabb válasz',
    description: 'Azonnali válaszadás, 0-24 elérhetőség, ügyfeleid nem várnak',
  },
  {
    icon: '📈',
    title: 'Több lead',
    description: 'Automatikus lead generálás, előszűrés, minősített ügyfelek',
  },
  {
    icon: '🎯',
    title: 'Előszűrés',
    description: 'A chatbot előszűri az ügyfeleket, csak a releváns kérdések kerülnek hozzád',
  },
]

export default function AIChatbotBenefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Előnyök
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Miért érdemes AI chatbotot telepíteni?
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-purple-100"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

