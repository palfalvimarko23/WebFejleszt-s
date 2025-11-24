interface Testimonial {
  name: string
  product: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Kovács Péter',
    product: 'Fanatec CSL DD',
    rating: 5,
    text: 'Fantasztikus vásárlási élmény! A Fanatec CSL DD tökéletes, és a szállítás is gyors volt. A támogatás is kiváló, minden kérdésemre azonnal válaszoltak. Mindenképpen ajánlom!',
    date: '2024. január',
  },
  {
    name: 'Nagy Gábor',
    product: 'Moza R9',
    rating: 5,
    text: 'A Moza R9 egy álom! A Direct Drive érzés hihetetlen, és az ár-érték arány is kiváló. A webshop könnyen használható, és a szállítás is gyors volt. Köszönöm!',
    date: '2024. február',
  },
  {
    name: 'Szabó Márk',
    product: 'Heusinkveld Sprint',
    rating: 5,
    text: 'A Heusinkveld pedálok a legjobbak, amiket valaha használtam! A minőség prémium, és a 2 év garancia is megnyugtató. A vásárlás során minden zökkenőmentes volt.',
    date: '2024. március',
  },
  {
    name: 'Tóth Dávid',
    product: 'Logitech G Pro',
    rating: 5,
    text: 'Kiváló termék, kiváló szolgáltatás! A Logitech G Pro kormány tökéletes, és a Trueforce technológia hihetetlen. A szállítás 24 órán belül megérkezett. Ajánlom!',
    date: '2024. január',
  },
  {
    name: 'Horváth Balázs',
    product: 'Fanatec V3 Pedals',
    rating: 5,
    text: 'A Fanatec V3 pedálok után az autóvezetés teljesen más élmény! A load cell brake fantasztikus, és a vibrációs motor is nagyon jó. Mindenképpen visszatérek!',
    date: '2024. február',
  },
  {
    name: 'Varga Ádám',
    product: 'Asetek Invicta',
    rating: 5,
    text: 'Prémium minőség, prémium szolgáltatás! Az Asetek kormány tökéletes, és a webshop is nagyon professzionális. A 2 év garancia is megnyugtató. Köszönöm!',
    date: '2024. március',
  },
]

export default function SimRacingTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Vásárlói vélemények
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Olvasd el, mit mondanak rólunk elégedett vásárlóink
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-black to-gray-900 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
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

              <p className="text-gray-300 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="border-t border-cyan-500/20 pt-4">
                <div className="font-semibold text-white">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  {testimonial.product} • {testimonial.date}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-br from-black to-gray-900 border border-cyan-500/30 rounded-full px-6 py-3">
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
            <span className="text-gray-300 font-semibold">
              4.9/5 átlagos értékelés • 500+ vélemény
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

