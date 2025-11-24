interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Mennyi ideig tart egy edzés?',
    answer: 'A személyi edzések általában 60 percig tartanak, de ez a programtól és a céloktól függően változhat. Az első konzultáció során egyeztetünk a pontos időtartamról.',
  },
  {
    question: 'Hol zajlanak az edzések?',
    answer: 'Az edzések a saját edzőtermemben vagy online zajlanak, a választott csomagtól függően. A helyszínt az első konzultáció során egyeztetjük.',
  },
  {
    question: 'Kezdőként is tudok hozzád jönni?',
    answer: 'Természetesen! Sokan kezdőként kezdik el velem az edzést. Minden programot a te szintedhez és céljaidhoz igazítok, így biztonságosan és hatékonyan haladhatunk előre.',
  },
  {
    question: 'Mit tartalmaz a táplálkozási tanácsadás?',
    answer: 'A táplálkozási tanácsadás tartalmaz egy személyre szabott étrendet, makró- és mikrotápanyag számításokat, valamint praktikus tanácsokat az egészséges életmódhoz. A csomagtól függően heti vagy napi követés is lehetséges.',
  },
  {
    question: 'Mikor látom az első eredményeket?',
    answer: 'Az első észrevehető változások általában 4-6 hét után jelentkeznek, ha követed a programot és a táplálkozási tervet. A pontos időtartam egyéni tényezőktől függ.',
  },
  {
    question: 'Lehetőség van online edzésre is?',
    answer: 'Igen, van online edzésprogramom is! Video demonstrációkkal, online konzultációkkal és folyamatos támogatással. Tökéletes azoknak, akik otthonról szeretnének edzeni.',
  },
  {
    question: 'Mennyi idő alatt érhetem el a céljaimat?',
    answer: 'Ez teljes mértékben egyéni, és a céloktól, a kezdő állapottól és a következetességtől függ. Az első konzultáció során reális időkereteket állapítunk meg együtt.',
  },
  {
    question: 'Mi történik, ha lemondok egy edzést?',
    answer: 'Az edzéseket 24 órával korábban le kell mondani. A lemondott edzések átszervezhetők, de ez a csomagtól függően változhat. A részleteket a szerződés tartalmazza.',
  },
]

export default function TrainerFAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gyakori kérdések
          </h2>
          <p className="text-xl text-gray-600">
            Válaszok a leggyakoribb kérdésekre
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <summary className="cursor-pointer font-semibold text-gray-900 text-lg mb-2 flex items-center justify-between">
                <span>{faq.question}</span>
                <svg
                  className="w-5 h-5 text-blue-600 flex-shrink-0 ml-4"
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
              <p className="text-gray-700 mt-4 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Van még kérdésed? Írj bátran!
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Kapcsolat
          </a>
        </div>
      </div>
    </section>
  )
}

