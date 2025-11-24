interface BeforeAfter {
  title: string
  beforeDescription: string
  afterDescription: string
}

const beforeAfter: BeforeAfter[] = [
  {
    title: 'E-commerce Webshop',
    beforeDescription: 'Lassú betöltés, elavult design, rossz mobil élmény',
    afterDescription: 'Gyors, modern, mobil-first design, 45% konverzió növekedés',
  },
  {
    title: 'Divat Webshop',
    beforeDescription: 'Nehézkes navigáció, elavult kategóriák, alacsony konverzió',
    afterDescription: 'Intuitív navigáció, modern kategóriák, 60% több vásárlás',
  },
  {
    title: 'Elektronikai Webshop',
    beforeDescription: 'Rossz termékoldalak, hiányzó szűrők, lassú keresés',
    afterDescription: 'Professzionális termékoldalak, fejlett szűrők, 50% gyorsabb keresés',
  },
]

export default function WebshopBeforeAfter() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Előtte – Utána
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nézd meg, milyen eredményeket értünk el ügyfeleinknél
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {beforeAfter.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg border border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {item.title}
              </h3>
              
              <div className="mb-6">
                <div className="bg-red-50 border-l-4 border-red-500 rounded p-4 mb-4">
                  <div className="text-sm font-semibold text-red-700 mb-2">
                    Előtte
                  </div>
                  <p className="text-gray-700 text-sm">
                    {item.beforeDescription}
                  </p>
                </div>
                
                <div className="bg-green-50 border-l-4 border-green-500 rounded p-4">
                  <div className="text-sm font-semibold text-green-700 mb-2">
                    Utána
                  </div>
                  <p className="text-gray-700 text-sm">
                    {item.afterDescription}
                  </p>
                </div>
              </div>
              
              {/* Előtte kép */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                  Előtte
                </div>
                {/* TODO: Replace with real before/after screenshots later */}
                <div className="w-full h-48 bg-gray-300 rounded-xl shadow-md flex items-center justify-center border-2 border-gray-400">
                  <div className="text-center text-gray-600">
                    <div className="bg-gray-400 w-16 h-4 rounded mx-auto mb-2"></div>
                    <div className="bg-gray-400 w-24 h-3 rounded mx-auto mb-4"></div>
                    <p className="text-sm font-medium">ELŐTTE – régi webshop</p>
                  </div>
                </div>
              </div>
              
              {/* Utána kép */}
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                  Utána
                </div>
                {/* TODO: Replace with real before/after screenshots later */}
                <div className="w-full h-48 bg-white rounded-xl shadow-md flex items-center justify-center border-2 border-gray-200">
                  <div className="text-center text-gray-700">
                    <div className="bg-blue-200 w-20 h-4 rounded mx-auto mb-2"></div>
                    <div className="bg-blue-100 w-32 h-3 rounded mx-auto mb-4"></div>
                    <p className="text-sm font-medium">UTÁNA – modern webshop</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

