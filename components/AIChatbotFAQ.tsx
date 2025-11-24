interface FAQ {
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    question: 'Mennyi ideig tart a chatbot telepítése?',
    answer: 'A telepítés általában 1-2 hét alatt történik. Először felmérjük az igényeket, majd elkészítjük és telepítjük a chatbotot a weboldaladra.',
  },
  {
    question: 'Milyen platformokra telepíthető a chatbot?',
    answer: 'A chatbot bármilyen weboldalra telepíthető (WordPress, Shopify, egyedi oldalak stb.). Egyszerűen beillesztjük a kódot, és azonnal működik.',
  },
  {
    question: 'Hogyan tanítjátok meg a chatbotot?',
    answer: 'A chatbotot a vállalkozásod adataival, szolgáltatásaival és a leggyakoribb kérdésekkel tanítjuk meg. Folyamatosan frissítjük és fejlesztjük.',
  },
  {
    question: 'Mi történik, ha a chatbot nem tud válaszolni?',
    answer: 'Ha a chatbot nem tud válaszolni egy kérdésre, automatikusan átirányítja az ügyfelet hozzád emailben vagy telefonon. Így nem veszítesz el egyetlen lead-et sem.',
  },
  {
    question: 'Lehetőség van egyedi testreszabásra?',
    answer: 'Igen, a chatbotot teljes mértékben testreszabhatjuk: színek, stílus, üzenetek, branding. Minden a vállalkozásodhoz igazodik.',
  },
  {
    question: 'Hogyan működik a lead generálás?',
    answer: 'A chatbot automatikusan gyűjti az ügyfelek adatait (név, email, telefon), amikor érdeklődnek. Ezeket lead-ként kapod meg emailben vagy CRM-ben.',
  },
  {
    question: 'Van garancia a munkára?',
    answer: 'Igen, minden chatbot telepítésre garanciát vállalunk. Ha nem vagy elégedett, ingyenesen javítjuk vagy módosítjuk.',
  },
  {
    question: 'Lehetőség van későbbi frissítésekre?',
    answer: 'Természetesen! A havidíj tartalmazza a folyamatos frissítéseket, új kérdések hozzáadását és a chatbot fejlesztését.',
  },
]

export default function AIChatbotFAQ() {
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
              className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-purple-100"
            >
              <summary className="cursor-pointer font-semibold text-gray-900 text-lg mb-2 flex items-center justify-between">
                <span>{faq.question}</span>
                <svg
                  className="w-5 h-5 text-purple-600 flex-shrink-0 ml-4"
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
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Kapcsolat
          </a>
        </div>
      </div>
    </section>
  )
}

