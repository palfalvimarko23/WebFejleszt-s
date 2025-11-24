interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Mennyi ideig tart egy autómosás?',
    answer: 'Az alap csomag általában 1-2 óra, a prémium csomag 3-4 óra, míg a teljes detailing 6-8 óra lehet. A pontos időtartam az autó méretétől és állapotától függ.',
  },
  {
    question: 'Milyen fizetési módokat fogadtok el?',
    answer: 'Készpénzben, bankkártyával és banki átutalással is fizethet. Online foglalás esetén előlegfizetés is lehetséges.',
  },
  {
    question: 'Van garancia a munkára?',
    answer: 'Igen, minden munkánkra garanciát vállalunk. Ha nem vagy elégedett az eredménnyel, ingyenesen javítjuk vagy újra elvégzzük a munkát.',
  },
  {
    question: 'Milyen autókat szervizeltek?',
    answer: 'Minden típusú autót szervizelünk: személyautókat, SUV-okat, sportautókat, luxusautókat. A munkavégzés az autó típusához igazodik.',
  },
  {
    question: 'Mennyi időt kell várnom az időpontra?',
    answer: 'Általában 1-3 napon belül tudunk időpontot adni, de a sürgős esetekben próbálunk azonnali megoldást találni. Online foglalás esetén láthatod a rendelkezésre álló időpontokat.',
  },
  {
    question: 'Mit tartalmaz a ceramic coating?',
    answer: 'A ceramic coating egy prémium védőbevonat, amely 2-5 évig védi autód lakkozását. Könnyebb karbantartást tesz lehetővé, és vízlepergető hatású.',
  },
  {
    question: 'Lehetőség van otthoni szervizre?',
    answer: 'Igen, bizonyos szolgáltatásokhoz (pl. alap mosás) lehetőség van otthoni kiszolgálásra is. A részleteket telefonon vagy emailben egyeztetjük.',
  },
  {
    question: 'Milyen időszakban érdemes autót szervizelni?',
    answer: 'Bármikor, de különösen ajánlott tavasszal és ősszel, amikor az időjárás változásai miatt az autó többet szenved. A téli időszakban a sós víz védelem, nyáron pedig a UV védelem fontos.',
  },
]

export default function AutoFAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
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
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200"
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
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Kapcsolat
          </a>
        </div>
      </div>
    </section>
  )
}

