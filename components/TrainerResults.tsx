interface Result {
  name: string
  beforeWeight: string
  afterWeight: string
  duration: string
  description: string
}

const results: Result[] = [
  {
    name: 'Kovács Anna',
    beforeWeight: '85 kg',
    afterWeight: '68 kg',
    duration: '6 hónap',
    description: '17 kg fogyás, izomtömeg növelés, teljes életstílus változás',
  },
  {
    name: 'Nagy Péter',
    beforeWeight: '72 kg',
    afterWeight: '78 kg',
    duration: '4 hónap',
    description: '6 kg izomtömeg növelés, erőnlét javítás, versenykészülés',
  },
  {
    name: 'Szabó Márta',
    beforeWeight: '92 kg',
    afterWeight: '72 kg',
    duration: '8 hónap',
    description: '20 kg fogyás, egészséges táplálkozás, önbizalom növelés',
  },
  {
    name: 'Tóth János',
    beforeWeight: '95 kg',
    afterWeight: '82 kg',
    duration: '5 hónap',
    description: '13 kg fogyás, izomtömeg megtartás, állóképesség javítás',
  },
]

export default function TrainerResults() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Eredmények
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nézd meg, mit értek el ügyfeleim velem!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {results.map((result, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-2">Előtte</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {result.beforeWeight}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-2">Utána</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {result.afterWeight}
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {result.name}
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  Időtartam: {result.duration}
                </p>
                <p className="text-gray-700">{result.description}</p>
              </div>
              
              <div className="flex items-center text-blue-600">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-semibold">Sikeres cél elérés</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Készen állsz a változásra?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Csatlakozz több mint 500 elégedett ügyfélhez, akik már elérték céljaikat velem!
          </p>
          <a
            href="#kapcsolat"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Ingyenes konzultáció foglalása
          </a>
        </div>
      </div>
    </section>
  )
}

