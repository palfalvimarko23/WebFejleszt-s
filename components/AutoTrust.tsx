interface TrustPoint {
  icon: string
  title: string
  description: string
}

const trustPoints: TrustPoint[] = [
  {
    icon: '🏆',
    title: '15+ Év Tapasztalat',
    description: 'Több mint 15 éve vagyunk a piacon, több ezer elégedett ügyféllel',
  },
  {
    icon: '✅',
    title: '100% Garancia',
    description: 'Minden munkánkra garanciát vállalunk, ha nem vagy elégedett, javítjuk',
  },
  {
    icon: '🔧',
    title: 'Professzionális Felszerelés',
    description: 'Csak legjobb minőségű eszközöket és anyagokat használunk',
  },
  {
    icon: '👨‍🔧',
    title: 'Szakértő Csapat',
    description: 'Tapasztalt, képzett szakemberek dolgoznak nálunk',
  },
  {
    icon: '⚡',
    title: 'Gyors Kiszolgálás',
    description: 'Hatékony munkavégzés, rövid várakozási idők',
  },
  {
    icon: '💰',
    title: 'Versenyképes Árak',
    description: 'Prémium minőség, korrekt árazás, nincs rejtett költség',
  },
]

export default function AutoTrust() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Miért minket válassz?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Prémium minőség, megbízhatóság, elégedettség
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{point.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {point.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-red-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-3xl font-bold mb-4">
            Készen állsz? Foglald le az időpontodat még ma!
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Prémium szolgáltatás, professzionális munkavégzés, 100% elégedettség
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Időpontfoglalás
          </a>
        </div>
      </div>
    </section>
  )
}

