interface Solution {
  icon: string
  title: string
  description: string
}

const solutions: Solution[] = [
  {
    icon: '⚡',
    title: 'Gyorsaság optimalizálás',
    description: 'Lassú webshopodat gyorsra alakítjuk, hogy a vásárlók ne várjanak',
  },
  {
    icon: '📱',
    title: 'Mobil-first design',
    description: 'Tökéletes mobil élmény, könnyű vásárlás bármilyen eszközről',
  },
  {
    icon: '🎨',
    title: 'Modern UI/UX design',
    description: 'Friss, modern megjelenés, amely megbízhatóságot sugall',
  },
  {
    icon: '🛒',
    title: 'Konverzió optimalizálás',
    description: 'Egyszerűsített vásárlási folyamat, több eladás',
  },
  {
    icon: '🔍',
    title: 'SEO fejlesztés',
    description: 'Jobb keresőoptimalizálás, több látogató, több vásárló',
  },
  {
    icon: '💳',
    title: 'Biztonság & megbízhatóság',
    description: 'SSL tanúsítvány, biztonságos fizetés, megbízható megjelenés',
  },
]

export default function WebshopSolution() {
  return (
    <section id="megoldas" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Mit tartalmaz a redesign?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Mindent, amire szükséged van egy sikeres, modern webshophoz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100"
            >
              <div className="text-4xl mb-4">{solution.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {solution.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {solution.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-3xl font-bold mb-4">
            Készen állsz a változásra?
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Foglald le az ingyenes konzultációt még ma!
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Ingyenes konzultáció
          </a>
        </div>
      </div>
    </section>
  )
}

