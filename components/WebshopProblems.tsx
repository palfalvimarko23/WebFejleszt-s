interface Problem {
  icon: string
  title: string
  description: string
}

const problems: Problem[] = [
  {
    icon: '🐌',
    title: 'Lassú betöltés',
    description: 'A webshopod több másodperc alatt tölt be, a vásárlók elmennek',
  },
  {
    icon: '📱',
    title: 'Rossz mobil élmény',
    description: 'A mobil verzió nem működik jól, nehéz vásárolni telefonról',
  },
  {
    icon: '🎨',
    title: 'Elavult design',
    description: 'A webshop kinézete régi, nem tűnik megbízhatónak',
  },
  {
    icon: '🛒',
    title: 'Alacsony konverzió',
    description: 'Sokan megnézik, de kevesen vásárolnak',
  },
  {
    icon: '🔍',
    title: 'Rossz SEO',
    description: 'Nem jelenik meg a keresőben, nem találják meg a termékeket',
  },
  {
    icon: '💳',
    title: 'Nehézkes vásárlás',
    description: 'A vásárlási folyamat túl bonyolult, sok lépés',
  },
]

export default function WebshopProblems() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ismerős problémák?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ezek a tipikus problémák akadályozzák a webshopod sikerét
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-700 mb-4">
            Ne aggódj! Ezek a problémák megoldhatók egy professzionális redesign-nal.
          </p>
        </div>
      </div>
    </section>
  )
}

