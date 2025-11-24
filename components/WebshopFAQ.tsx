interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Mennyi ideig tart egy webshop redesign?',
    answer: 'Ez a csomagtól függ. Az alap csomag általában 4-6 hét, a prémium csomag 8-12 hét, míg a VIP csomag 12-16 hét lehet. A pontos időtartamot az első konzultáció során egyeztetjük.',
  },
  {
    question: 'Mi történik a meglévő webshopommal a redesign alatt?',
    answer: 'A webshopod továbbra is működik és elérhető marad. A redesign-ot általában staging környezetben végezzük, és csak amikor minden kész, akkor váltjuk át az éles oldalra.',
  },
  {
    question: 'Megtartjátok a meglévő termékeket és adatokat?',
    answer: 'Igen, minden meglévő terméket, kategóriát és adatot megőrzünk. A redesign csak a megjelenést és a funkcionalitást érinti, nem törlünk semmit.',
  },
  {
    question: 'Mit tartalmaz az ingyenes konzultáció?',
    answer: 'Az ingyenes konzultáció során elemezzük a jelenlegi webshopodat, beszéljük meg a problémákat, és javaslatokat teszünk a megoldásra. Nincs kötelezettség a konzultáció után.',
  },
  {
    question: 'Van garancia a munkára?',
    answer: 'Igen, minden munkánkra garanciát vállalunk. Ha nem vagy elégedett az eredménnyel, ingyenesen javítjuk vagy újra elvégzzük a munkát.',
  },
  {
    question: 'Milyen fizetési módokat fogadtok el?',
    answer: 'Bankkártyával, banki átutalással és részletfizetéssel is fizethet. A részleteket a szerződés tartalmazza.',
  },
  {
    question: 'Támogatást kapok a redesign után?',
    answer: 'Igen, minden csomag tartalmaz támogatást. Az alap csomag 2 hónapot, a prémium 6 hónapot, a VIP csomag pedig 12 hónapot tartalmaz.',
  },
  {
    question: 'Lehetőség van további fejlesztésekre később?',
    answer: 'Természetesen! Bármikor hozzáadhatunk új funkciókat, fejlesztéseket vagy módosításokat a webshopodhoz. A részleteket egyeztetjük.',
  },
]

export default function WebshopFAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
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
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Kapcsolat
          </a>
        </div>
      </div>
    </section>
  )
}

