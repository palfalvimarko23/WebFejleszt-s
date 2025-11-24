interface Benefit {
  icon: string
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: '🚀',
    title: 'Gyors Szállítás',
    description: '24 órán belül kiszállítás, ingyenes szállítás 50 000 Ft felett',
  },
  {
    icon: '🛡️',
    title: '2 Év Garancia',
    description: 'Minden termékünkre 2 év hivatalos garanciát vállalunk',
  },
  {
    icon: '💬',
    title: '24/7 Támogatás',
    description: 'Folyamatos ügyfélszolgálat, technikai segítség, tanácsadás',
  },
  {
    icon: '💰',
    title: 'Versenyképes Árak',
    description: 'A legjobb árak a piacon, rendszeres akciók és kedvezmények',
  },
  {
    icon: '🔧',
    title: 'Szakértői Segítség',
    description: 'Tapasztalt csapatunk segít a megfelelő felszerelés kiválasztásában',
  },
  {
    icon: '✅',
    title: '100% Elégedettség',
    description: 'Ha nem vagy elégedett, 14 napon belül visszaküldheted',
  },
]

export default function SimRacingBenefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Miért válassz minket?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Prémium szolgáltatás, megbízhatóság, elégedettség
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-8 text-center text-white shadow-2xl shadow-cyan-500/50">
          <h3 className="text-3xl font-bold mb-4">
            Készen állsz? Válassz terméket még ma!
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Prémium minőség, gyors szállítás, 2 év garancia
          </p>
          <a
            href="#termekek"
            className="inline-block px-8 py-4 bg-white text-cyan-600 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Termékek megtekintése
          </a>
        </div>
      </div>
    </section>
  )
}

