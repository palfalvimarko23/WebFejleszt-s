interface Program {
  name: string
  price: string
  duration: string
  features: string[]
  popular?: boolean
}

const programs: Program[] = [
  {
    name: 'Alapcsomag',
    price: '15 000 Ft/hó',
    duration: '1 hónap',
    features: [
      'Személyre szabott edzésprogram',
      'Heti 2x személyi edzés',
      'Táplálkozási tanácsadás',
      'Progressz követés',
      'Email támogatás',
    ],
  },
  {
    name: 'Prémium Csomag',
    price: '25 000 Ft/hó',
    duration: '1 hónap',
    features: [
      'Személyre szabott edzésprogram',
      'Heti 3x személyi edzés',
      'Részletes táplálkozási terv',
      'Heti progressz beszélgetés',
      '24/7 chat támogatás',
      'Mobil app hozzáférés',
    ],
    popular: true,
  },
  {
    name: 'VIP Csomag',
    price: '40 000 Ft/hó',
    duration: '1 hónap',
    features: [
      'Teljes személyre szabás',
      'Heti 4x személyi edzés',
      'Egyedi táplálkozási terv',
      'Napi progressz követés',
      'Prioritásos támogatás',
      'Mobil app + web platform',
      'Havi body composition analízis',
    ],
  },
  {
    name: 'Online Edzés',
    price: '8 000 Ft/hó',
    duration: '1 hónap',
    features: [
      'Online edzésprogram',
      'Video demonstrációk',
      'Heti 1x online konzultáció',
      'Progressz követés',
      'Email támogatás',
    ],
  },
]

export default function TrainerPrograms() {
  return (
    <section id="programok" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Edzésprogramok
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Válassz a számodra legmegfelelőbb csomagot és kezdj el ma!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${
                program.popular
                  ? 'from-blue-50 to-cyan-50 border-2 border-blue-400 scale-105'
                  : 'from-gray-50 to-blue-50 border border-gray-200'
              } rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              {program.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Népszerű
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {program.name}
              </h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-blue-600">
                  {program.price}
                </span>
                <span className="text-gray-500 text-sm ml-2">
                  / {program.duration}
                </span>
              </div>
              
              <ul className="space-y-3 mb-6">
                {program.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a
                href="#kapcsolat"
                className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  program.popular
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg transform hover:scale-105'
                    : 'bg-white border-2 border-blue-400 text-blue-600 hover:bg-blue-50'
                }`}
              >
                Csomag kiválasztása
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            * Minden csomag tartalmazza az első konzultációt ingyenesen
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Ingyenes konzultáció foglalása
          </a>
        </div>
      </div>
    </section>
  )
}

