interface Product {
  name: string
  category: string
  price: string
  originalPrice?: string
  image: string
  features: string[]
}

const products: Product[] = [
  {
    name: 'Fanatec CSL DD',
    category: 'Direct Drive Base',
    price: '299 000 Ft',
    originalPrice: '350 000 Ft',
    image: '🎮',
    features: [
      '8 Nm erő',
      'Ultra alacsony késleltetés',
      'PC & Konzol kompatibilis',
      'QR1 quick release',
    ],
  },
  {
    name: 'Moza R9',
    category: 'Direct Drive Base',
    price: '249 000 Ft',
    image: '🎮',
    features: [
      '9 Nm erő',
      'Ultra sima működés',
      'PC kompatibilis',
      'Kompakt design',
    ],
  },
  {
    name: 'Fanatec V3 Pedals',
    category: 'Pedálok',
    price: '89 000 Ft',
    image: '🦶',
    features: [
      'Load cell brake',
      'Vibrációs motor',
      'Teljesen állítható',
      'Prémium minőség',
    ],
  },
  {
    name: 'Asetek Invicta',
    category: 'Kormány',
    price: '159 000 Ft',
    image: '🏎️',
    features: [
      'Prémium anyagok',
      'Quick release',
      'Programozható gombok',
      'Ergonómikus design',
    ],
  },
  {
    name: 'Logitech G Pro',
    category: 'Kormány',
    price: '199 000 Ft',
    image: '🏎️',
    features: [
      '11 Nm erő',
      'Trueforce technológia',
      'PC & Konzol',
      'Prémium build',
    ],
  },
  {
    name: 'Heusinkveld Sprint',
    category: 'Pedálok',
    price: '125 000 Ft',
    image: '🦶',
    features: [
      'Load cell technológia',
      'Teljesen állítható',
      'Prémium acél',
      'Hosszú élettartam',
    ],
  },
]

export default function SimRacingProducts() {
  return (
    <section id="termekek" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Kiemelt termékek
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A legjobb SimRacing felszerelések egy helyen
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:scale-105 group"
            >
              <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform">
                {product.image}
              </div>
              
              <div className="mb-2">
                <span className="text-xs text-cyan-400 font-semibold uppercase">
                  {product.category}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">
                {product.name}
              </h3>
              
              <div className="mb-4">
                {product.originalPrice && (
                  <div className="text-gray-500 text-sm line-through mb-1">
                    {product.originalPrice}
                  </div>
                )}
                <div className="text-3xl font-bold text-cyan-400">
                  {product.price}
                </div>
              </div>
              
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-cyan-500 mr-2 flex-shrink-0 mt-0.5"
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
              
              <div className="flex gap-3">
                <a
                  href="#kapcsolat"
                  className="flex-1 text-center px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-200"
                >
                  Vásárlás
                </a>
                <a
                  href="#kapcsolat"
                  className="px-4 py-3 border border-cyan-500/50 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all duration-200"
                >
                  Részletek
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-200"
          >
            Összes termék megtekintése
          </a>
        </div>
      </div>
    </section>
  )
}

