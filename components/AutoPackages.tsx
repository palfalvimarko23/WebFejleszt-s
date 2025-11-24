interface Package {
  name: string
  price: string
  originalPrice?: string
  features: string[]
  popular?: boolean
  color: 'blue' | 'red'
}

const packages: Package[] = [
  {
    name: 'Alap Csomag',
    price: '15 000 Ft',
    features: [
      'Külső mosás',
      'Kerék tisztítás',
      'Belső porszívózás',
      'Műszerfal tisztítás',
      'Ablak tisztítás',
    ],
    color: 'blue',
  },
  {
    name: 'Prémium Csomag',
    price: '35 000 Ft',
    originalPrice: '45 000 Ft',
    features: [
      'Alap csomag minden funkciója',
      'Karosszéria polírozás',
      'Belső részletes takarítás',
      'Motor mosás',
      'Kerék polírozás',
      'Védőbevonat',
    ],
    popular: true,
    color: 'red',
  },
  {
    name: 'VIP Csomag',
    price: '65 000 Ft',
    originalPrice: '85 000 Ft',
    features: [
      'Prémium csomag minden funkciója',
      'Teljes detailing',
      'Ceramic coating',
      'Headlight polírozás',
      'Lakkozás',
      '2 év garancia',
      'Ingyenes kontroll',
    ],
    color: 'blue',
  },
  {
    name: 'Teljes Detailing',
    price: '95 000 Ft',
    originalPrice: '120 000 Ft',
    features: [
      'VIP csomag minden funkciója',
      'Többlépcsős polírozás',
      'Prémium ceramic coating',
      'Belső teljes újraépítés',
      'Motor részleg restaurálás',
      '3 év garancia',
      'Éves karbantartás',
    ],
    color: 'red',
  },
]

export default function AutoPackages() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Csomagok & Árak
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Válassz a számodra legmegfelelőbb csomagot
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${
                pkg.color === 'red'
                  ? 'from-red-900/50 to-red-800/30'
                  : 'from-blue-900/50 to-blue-800/30'
              } border-2 ${
                pkg.popular
                  ? 'border-red-500 scale-105 shadow-2xl'
                  : 'border-gray-700'
              } rounded-xl p-6 hover:shadow-2xl transition-all duration-300`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-red-600 to-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Legnépszerűbb
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-4">
                {pkg.name}
              </h3>
              
              <div className="mb-6">
                {pkg.originalPrice && (
                  <div className="text-gray-400 text-sm line-through mb-1">
                    {pkg.originalPrice}
                  </div>
                )}
                <div className="text-3xl font-bold text-white">
                  {pkg.price}
                </div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className={`w-5 h-5 ${
                        pkg.color === 'red' ? 'text-red-400' : 'text-blue-400'
                      } mr-2 flex-shrink-0 mt-0.5`}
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
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a
                href="#kapcsolat"
                className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:shadow-lg transform hover:scale-105'
                    : pkg.color === 'red'
                    ? 'bg-red-600/20 border-2 border-red-500 text-red-400 hover:bg-red-600/30'
                    : 'bg-blue-600/20 border-2 border-blue-500 text-blue-400 hover:bg-blue-600/30'
                }`}
              >
                Csomag kiválasztása
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">
            * Minden csomag tartalmazza az ingyenes előzetes felmérést
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Időpontfoglalás
          </a>
        </div>
      </div>
    </section>
  )
}

