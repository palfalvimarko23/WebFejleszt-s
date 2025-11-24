interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Mennyi ideig tart a szállítás?',
    answer: 'Rendeléseid 24 órán belül feladjuk, és általában 1-3 munkanapon belül megérkeznek. Ingyenes szállítás 50 000 Ft feletti rendelés esetén.',
  },
  {
    question: 'Milyen fizetési módokat fogadtok el?',
    answer: 'Bankkártyával, banki átutalással, PayPal-lal és részletfizetéssel is fizethet. Online rendelés esetén azonnali fizetés lehetséges.',
  },
  {
    question: 'Van garancia a termékekre?',
    answer: 'Igen, minden termékünkre 2 év hivatalos garanciát vállalunk. A garanciális javításokat vagy cseréket ingyenesen végezzük.',
  },
  {
    question: 'Kompatibilisek a termékek PC-vel és konzollal?',
    answer: 'A legtöbb termékünk PC-kompatibilis, és sok termék konzolokkal is működik (PlayStation, Xbox). A termékoldalakon részletesen feltüntetjük a kompatibilitást.',
  },
  {
    question: 'Lehetőség van visszaküldésre?',
    answer: 'Igen, 14 napon belül visszaküldheted a terméket, ha nem vagy elégedett. A terméknek eredeti állapotban, csomagolásban kell lennie.',
  },
  {
    question: 'Segítetek a megfelelő felszerelés kiválasztásában?',
    answer: 'Természetesen! Ügyfélszolgálatunk 24/7 elérhető, és szívesen segítünk a megfelelő termék kiválasztásában. Írj nekünk vagy hívj fel!',
  },
  {
    question: 'Rendelkeztek készlettel?',
    answer: 'Igen, a legnépszerűbb termékekből mindig van készletünk. Ha egy termék nincs raktáron, jelezzük, és értesítünk, amikor újra elérhető.',
  },
  {
    question: 'Lehetőség van részletfizetésre?',
    answer: 'Igen, bizonyos termékeknél részletfizetési lehetőség is rendelkezésre áll. A részleteket a termékoldalon vagy ügyfélszolgálatunknál tájékozódhatsz.',
  },
]

export default function SimRacingFAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Gyakori kérdések
          </h2>
          <p className="text-xl text-gray-300">
            Válaszok a leggyakoribb kérdésekre
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-200"
            >
              <summary className="cursor-pointer font-semibold text-white text-lg mb-2 flex items-center justify-between">
                <span>{faq.question}</span>
                <svg
                  className="w-5 h-5 text-cyan-400 flex-shrink-0 ml-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <p className="text-gray-300 mt-4 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">
            Van még kérdésed? Írj bátran!
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-200"
          >
            Kapcsolat
          </a>
        </div>
      </div>
    </section>
  )
}

