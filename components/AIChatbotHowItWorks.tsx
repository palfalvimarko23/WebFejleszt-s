interface Step {
  number: string
  title: string
  description: string
}

const steps: Step[] = [
  {
    number: '1',
    title: 'Felmérés',
    description: 'Elemezzük a vállalkozásodat, az ügyfeleket és a leggyakoribb kérdéseket',
  },
  {
    number: '2',
    title: 'Telepítés',
    description: 'Személyre szabott chatbot készítése és telepítése a weboldaladra',
  },
  {
    number: '3',
    title: 'Havi frissítés/üzemeltetés',
    description: 'Folyamatos frissítés, új kérdések hozzáadása, teljesítmény optimalizálás',
  },
]

export default function AIChatbotHowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hogyan működik?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Három egyszerű lépésben működik az AI chatbot
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 relative"
            >
              <div className="absolute -top-6 left-8">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-4">
                {step.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

