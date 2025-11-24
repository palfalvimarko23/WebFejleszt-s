interface Testimonial {
  name: string
  service: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Kovács Péter',
    service: 'VIP Csomag',
    rating: 5,
    text: 'Fantasztikus munkát végeztek! Az autóm úgy néz ki, mintha most vettem volna. A ceramic coating után könnyen karbantartható, és a védelem is kiváló. Mindenképpen ajánlom!',
    date: '2024. január',
  },
  {
    name: 'Nagy Anna',
    service: 'Prémium Csomag',
    rating: 5,
    text: 'Nagyon elégedett vagyok a szolgáltatással! Profi csapat, precíz munkavégzés, és az autóm tökéletes állapotban van. A belső takarítás is kiváló minőségű volt.',
    date: '2024. február',
  },
  {
    name: 'Szabó Gábor',
    service: 'Teljes Detailing',
    rating: 5,
    text: 'A legjobb autószerviz, ahol valaha jártam! A munkavégzés gyors volt, és az eredmény hihetetlen. Az autóm soha nem volt ilyen szép. Köszönöm!',
    date: '2024. március',
  },
  {
    name: 'Tóth Márta',
    service: 'Karosszéria Polírozás',
    rating: 5,
    text: 'A karcolások teljesen eltűntek a polírozás után. A szakemberek nagyon figyelmesek voltak, és mindent elmagyaráztak. Nagyon ajánlom őket!',
    date: '2024. január',
  },
  {
    name: 'Horváth János',
    service: 'Prémium Csomag',
    rating: 5,
    text: 'Kiváló ár-érték arány! A prémium csomag minden funkciója tökéletesen működött. Az autóm úgy néz ki, mintha új lenne. Köszönöm a munkát!',
    date: '2024. február',
  },
  {
    name: 'Varga Eszter',
    service: 'Belső Takarítás',
    rating: 5,
    text: 'A belső takarítás után az autóm belseje teljesen újra épült. Minden részletre odafigyeltek, és az eredmény hihetetlen. Mindenképpen visszatérek!',
    date: '2024. március',
  },
]

export default function AutoTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ügyfélvélemények
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Olvasd el, mit mondanak rólunk elégedett ügyfeleink
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200"
            >
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <div className="font-semibold text-gray-900">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {testimonial.service} • {testimonial.date}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg border border-gray-200">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-700 font-semibold">
              4.9/5 átlagos értékelés • 500+ vélemény
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

