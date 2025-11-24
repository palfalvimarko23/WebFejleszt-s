export default function TrainerAbout() {
  const certifications = [
    'NSCA Certified Personal Trainer',
    'Nutrition Specialist',
    'Functional Movement Specialist',
    'TRX Certified Instructor',
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Rólam
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Több mint 10 éve foglalkozom személyi edzéssel és fitness coachinggal. 
              Célom, hogy segítsek neked elérni az álmaid testét és életstílusát.
            </p>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Hiszek abban, hogy mindenki képes változtatni, csak a megfelelő irányítás 
              és motiváció kell hozzá. Személyre szabott edzésprogramokat készítek, 
              amelyek a te céljaidhoz és életstílusodhoz igazodnak.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Nem csak az edzésről szól az én módszerem – az egészséges táplálkozás, 
              a megfelelő pihenés és a mentális erő is része a folyamatnak.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white border-2 border-blue-200 text-blue-700 rounded-full text-sm font-medium shadow-sm"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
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
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Személyre szabott megközelítés
                  </h3>
                  <p className="text-gray-600">
                    Minden ügyfél egyedi, ezért minden programot személyre szabok
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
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
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Tudományos alapok
                  </h3>
                  <p className="text-gray-600">
                    Legfrissebb kutatások és bevált módszerek alapján dolgozom
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Folyamatos támogatás
                  </h3>
                  <p className="text-gray-600">
                    24/7 elérhetőség és folyamatos motiváció az eredményekért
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

