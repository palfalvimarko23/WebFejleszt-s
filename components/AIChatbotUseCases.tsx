interface UseCase {
  name: string
  description: string
  icon: string
}

const useCases: UseCase[] = [
  {
    name: 'Szépségszalon',
    description: 'Időpontfoglalás, szolgáltatások, árak, nyitvatartás',
    icon: '💅',
  },
  {
    name: 'Masszőr',
    description: 'Időpontfoglalás, kezelések, árak, kérdések',
    icon: '💆',
  },
  {
    name: 'Webshop',
    description: 'Termék információk, rendelés követés, visszaküldés',
    icon: '🛒',
  },
  {
    name: 'Szerviz',
    description: 'Időpontfoglalás, szolgáltatások, árak, garancia',
    icon: '🔧',
  },
  {
    name: 'Edző',
    description: 'Edzésprogramok, időpontfoglalás, árak, kérdések',
    icon: '💪',
  },
]

export default function AIChatbotUseCases() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Használati esetek
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Milyen vállalkozásoknak ajánljuk?
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 text-center"
            >
              <div className="text-5xl mb-4">{useCase.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {useCase.name}
              </h3>
              <p className="text-gray-600 text-sm">
                {useCase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

