interface Brand {
  name: string
  description: string
  logo: string
}

const brands: Brand[] = [
  {
    name: 'Fanatec',
    description: 'Prémium Direct Drive rendszerek és kormányok',
    logo: '🏁',
  },
  {
    name: 'Moza',
    description: 'Innovatív DD base-ek és kiegészítők',
    logo: '⚡',
  },
  {
    name: 'Asetek',
    description: 'Versenyautó minőségű SimRacing felszerelés',
    logo: '🏎️',
  },
  {
    name: 'Logitech',
    description: 'Megbízható gamer és SimRacing megoldások',
    logo: '🎮',
  },
  {
    name: 'Heusinkveld',
    description: 'Prémium pedálok és kiegészítők',
    logo: '🦶',
  },
  {
    name: 'Thrustmaster',
    description: 'Kiváló ár-érték arányú termékek',
    logo: '🎯',
  },
]

export default function SimRacingBrands() {
  return (
    <section id="markak" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Márkák
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A legjobb SimRacing márkák egy helyen
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-black to-gray-900 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 group"
            >
              <div className="text-5xl mb-4 text-center group-hover:scale-110 transition-transform">
                {brand.logo}
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 text-center">
                {brand.name}
              </h3>
              <p className="text-gray-400 text-center">
                {brand.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">
            Minden termékünk hivatalos forgalmazótól származik, garanciával
          </p>
        </div>
      </div>
    </section>
  )
}

