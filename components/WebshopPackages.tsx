interface Package {
  name: string
  price: string
  originalPrice?: string
  features: string[]
  popular?: boolean
}

const packages: Package[] = [
  {
    name: 'Alap Csomag',
    price: '450 000 Ft',
    features: [
      'Design felújítás',
      'Mobil optimalizálás',
      'Gyorsaság javítás',
      'Alap SEO fejlesztés',
      '2 hónap támogatás',
    ],
  },
  {
    name: 'Prémium Csomag',
    price: '850 000 Ft',
    originalPrice: '1 000 000 Ft',
    features: [
      'Teljes redesign',
      'Mobil-first design',
      'Teljesítmény optimalizálás',
      'Részletes SEO fejlesztés',
      'Konverzió optimalizálás',
      '6 hónap támogatás',
      'Ingyenes karbantartás',
    ],
    popular: true,
  },
  {
    name: 'VIP Csomag',
    price: '1 500 000 Ft',
    originalPrice: '1 800 000 Ft',
    features: [
      'Prémium csomag minden funkciója',
      'Egyedi design',
      'Teljes funkcionalitás fejlesztés',
      'Advanced SEO stratégia',
      'A/B tesztelés',
      '12 hónap támogatás',
      'Prioritásos karbantartás',
      'Havi elemzési jelentés',
    ],
  },
]

export default function WebshopPackages() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Csomagok & Árak
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Válassz a számodra legmegfelelőbb csomagot
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                pkg.popular
                  ? 'border-blue-500 scale-105'
                  : 'border-gray-200'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Legnépszerűbb
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {pkg.name}
              </h3>
              
              <div className="mb-6">
                {pkg.originalPrice && (
                  <div className="text-gray-500 text-sm line-through mb-1">
                    {pkg.originalPrice}
                  </div>
                )}
                <div className="text-3xl font-bold text-blue-600">
                  {pkg.price}
                </div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, featureIndex) => (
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
                  pkg.popular
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-100 border-2 border-gray-300 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Csomag kiválasztása
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            * Minden csomag tartalmazza az ingyenes előzetes felmérést
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Ingyenes konzultáció
          </a>
        </div>
      </div>
    </section>
  )
}

