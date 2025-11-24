interface Testimonial {
  name: string
  program: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Kovács Anna',
    program: 'Prémium Csomag',
    rating: 5,
    text: 'A legjobb döntés volt, hogy Péterrel kezdtem el edzeni! 6 hónap alatt 17 kg-ot fogytam, és olyan erőnlétet értem el, amit korábban elképzelni sem tudtam. A személyre szabott program és a folyamatos támogatás hihetetlen!',
    date: '2024. január',
  },
  {
    name: 'Nagy Péter',
    program: 'VIP Csomag',
    rating: 5,
    text: 'Professzionális edzés, pontos táplálkozási terv és folyamatos motiváció. 4 hónap alatt jelentősen növeltem az izomtömegemet és javítottam az erőnlétemen. Minden forintot megért!',
    date: '2024. február',
  },
  {
    name: 'Szabó Márta',
    program: 'Prémium Csomag',
    rating: 5,
    text: 'Több mint 8 hónapja edzek Péterrel, és az eredmények hihetetlenek! Nem csak a fogyásról szól, hanem az egész életstílusom megváltozott. Most már magabiztos vagyok és egészségesen élek.',
    date: '2024. március',
  },
  {
    name: 'Tóth János',
    program: 'Alapcsomag',
    rating: 5,
    text: 'Az edzések mindig változatosak és kihívásokkal teli. Péter mindig figyel a formára és a biztonságra. 5 hónap alatt 13 kg-ot fogytam, miközben megtartottam az izomtömegemet.',
    date: '2024. január',
  },
  {
    name: 'Horváth Zsuzsanna',
    program: 'Online Edzés',
    rating: 5,
    text: 'Az online program tökéletesen működik! A video demonstrációk világosak, és a heti konzultációk segítenek a motivációban. Otthonról is ugyanolyan jó eredményeket érek el.',
    date: '2024. február',
  },
  {
    name: 'Varga Gábor',
    program: 'VIP Csomag',
    rating: 5,
    text: 'A legprofesszionálisabb edző, akivel valaha dolgoztam. A napi progressz követés és a prioritásos támogatás garantálja, hogy mindig a célokra fókuszálunk. Abszolút ajánlom!',
    date: '2024. március',
  },
]

export default function TrainerTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ügyfélvélemények
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Olvasd el, mit mondanak rólam elégedett ügyfeleim
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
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

              <div className="border-t border-blue-200 pt-4">
                <div className="font-semibold text-gray-900">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {testimonial.program} • {testimonial.date}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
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
              4.9/5 átlagos értékelés • 200+ vélemény
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

