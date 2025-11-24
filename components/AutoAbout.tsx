export default function AutoAbout() {
  const values = [
    {
      title: 'Minőség',
      description: 'Csak legjobb minőségű anyagokat és eszközöket használunk',
    },
    {
      title: 'Precizitás',
      description: 'Minden részletre odafigyelünk, tökéletes eredményért',
    },
    {
      title: 'Megbízhatóság',
      description: '15+ év tapasztalat, több ezer elégedett ügyfél',
    },
    {
      title: 'Innováció',
      description: 'Folyamatosan követjük a legújabb technológiákat és módszereket',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Rólunk
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Több mint 15 éve foglalkozunk autószerviz és car detailing 
              szolgáltatásokkal. Célunk, hogy autód mindig a legjobb formájában 
              legyen, mintha most vetted volna.
            </p>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Tapasztalt csapatunk professzionális eszközökkel és prémium 
              minőségű anyagokkal dolgozik. Minden munkánkra garanciát vállalunk, 
              mert hiszünk abban, amit csinálunk.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Nem csak autót mosunk – mi új életet adunk autódnak. Minden 
              részletre odafigyelünk, hogy a végeredmény tökéletes legyen.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200"
                >
                  <h3 className="font-bold text-gray-900 mb-1">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white shadow-xl">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold mb-1">
                    Professzionális Csapat
                  </h3>
                  <p className="text-gray-300">
                    Tapasztalt, képzett szakemberek dolgoznak nálunk
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold mb-1">
                    Gyors Kiszolgálás
                  </h3>
                  <p className="text-gray-300">
                    Hatékony munkavégzés, rövid várakozási idők
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                      viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold mb-1">
                    100% Garancia
                  </h3>
                  <p className="text-gray-300">
                    Minden munkánkra garanciát vállalunk
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

