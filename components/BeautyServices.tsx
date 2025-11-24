interface Service {
  category: string
  items: {
    name: string
    price: string
    duration?: string
  }[]
}

const services: Service[] = [
  {
    category: 'Fodrászat',
    items: [
      { name: 'Női vágás', price: '4 500 Ft', duration: '45 perc' },
      { name: 'Férfi vágás', price: '3 500 Ft', duration: '30 perc' },
      { name: 'Festés (rövid haj)', price: '8 500 Ft', duration: '2 óra' },
      { name: 'Festés (hosszú haj)', price: '12 000 Ft', duration: '2.5 óra' },
      { name: 'Melírozás', price: '15 000 Ft', duration: '3 óra' },
      { name: 'Balayage', price: '18 000 Ft', duration: '3.5 óra' },
      { name: 'Fodrász csomag (vágás + szárítás)', price: '6 500 Ft', duration: '1 óra' },
    ],
  },
  {
    category: 'Kozmetika',
    items: [
      { name: 'Arckezelés (hidratáló)', price: '8 500 Ft', duration: '60 perc' },
      { name: 'Arckezelés (tisztító)', price: '9 500 Ft', duration: '75 perc' },
      { name: 'Arckezelés (anti-aging)', price: '12 000 Ft', duration: '90 perc' },
      { name: 'Szemöldök formázás', price: '3 500 Ft', duration: '20 perc' },
      { name: 'Szemöldök festés', price: '2 500 Ft', duration: '15 perc' },
      { name: 'Szemöldök laminálás', price: '8 000 Ft', duration: '45 perc' },
      { name: 'Szempilla lifting', price: '6 500 Ft', duration: '60 perc' },
    ],
  },
  {
    category: 'Műköröm',
    items: [
      { name: 'Géllakk (saját körömmel)', price: '4 500 Ft', duration: '45 perc' },
      { name: 'Géllakk eltávolítás', price: '2 500 Ft', duration: '30 perc' },
      { name: 'Épített műköröm', price: '8 000 Ft', duration: '90 perc' },
      { name: 'Műköröm frissítés', price: '6 500 Ft', duration: '60 perc' },
      { name: 'Műköröm eltávolítás', price: '3 500 Ft', duration: '45 perc' },
      { name: 'Manikűr', price: '4 000 Ft', duration: '40 perc' },
      { name: 'Pedikűr', price: '6 000 Ft', duration: '60 perc' },
    ],
  },
  {
    category: 'Masszázs',
    items: [
      { name: 'Részleges masszázs (30 perc)', price: '5 500 Ft', duration: '30 perc' },
      { name: 'Teljes testmasszázs (60 perc)', price: '9 500 Ft', duration: '60 perc' },
      { name: 'Teljes testmasszázs (90 perc)', price: '13 500 Ft', duration: '90 perc' },
      { name: 'Lábmasszázs', price: '4 500 Ft', duration: '30 perc' },
      { name: 'Hátmasszázs', price: '6 000 Ft', duration: '45 perc' },
    ],
  },
]

export default function BeautyServices() {
  return (
    <section id="szolgaltatasok" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Szolgáltatásaink
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Széles választék prémium kezeléseinkből, hogy megtaláld a számodra legmegfelelőbbet
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-pink-200">
                {service.category}
              </h3>
              <div className="space-y-4">
                {service.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {item.name}
                      </h4>
                      <span className="text-pink-600 font-bold text-lg whitespace-nowrap ml-2">
                        {item.price}
                      </span>
                    </div>
                    {item.duration && (
                      <p className="text-xs text-gray-500 flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {item.duration}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            * Az árak tájékoztató jellegűek, a pontos árakat telefonon vagy személyesen tudjuk megadni
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Időpontfoglalás
          </a>
        </div>
      </div>
    </section>
  )
}

