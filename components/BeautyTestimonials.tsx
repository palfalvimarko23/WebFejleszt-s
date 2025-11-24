interface Testimonial {
  name: string
  service: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Kovács Anna',
    service: 'Melírozás',
    rating: 5,
    text: 'Fantasztikus élmény volt! A fodrászom nagyon profi volt, és pontosan azt kaptam, amit szerettem volna. A szalon hangulata is csodálatos, mindenki nagyon kedves. Mindenképpen visszatérek!',
    date: '2024. január',
  },
  {
    name: 'Nagy Eszter',
    service: 'Arckezelés',
    rating: 5,
    text: 'Az arckezelés után a bőröm olyan sima és fényes lett, mint még soha! A kozmetikusom nagyon alapos volt, és rengeteg hasznos tanáccsal látta el. Abszolút ajánlom!',
    date: '2024. február',
  },
  {
    name: 'Szabó Márta',
    service: 'Műköröm',
    rating: 5,
    text: 'A műkörmöm tökéletesen sikerült, és már több mint 3 hét után is szép állapotban van. A körömlakkozás is nagyon precíz volt. Nagyon elégedett vagyok!',
    date: '2024. március',
  },
  {
    name: 'Tóth Zsuzsanna',
    service: 'Teljes testmasszázs',
    rating: 5,
    text: 'A masszázs után úgy éreztem magam, mintha újjászülettem volna! A masszőr nagyon profi, és pontosan oda figyelt, ahol feszültség volt. Mindenképpen rendszeresen visszatérek.',
    date: '2024. január',
  },
  {
    name: 'Horváth Petra',
    service: 'Balayage',
    rating: 5,
    text: 'A balayage festésem tökéletes lett! A fodrászom nagyon figyelt a kéréseimre, és a végeredmény pontosan olyan, mint amit elképzeltem. A szalon is nagyon prémium környezet.',
    date: '2024. február',
  },
  {
    name: 'Varga Katalin',
    service: 'Szemöldök laminálás',
    rating: 5,
    text: 'A szemöldök laminálás után a szemöldököm tökéletes formában van, és nem kell minden reggel formáznom. A kezelés gyors és kellemes volt. Nagyon ajánlom!',
    date: '2024. március',
  },
]

export default function BeautyTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 to-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vendégeink véleménye
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Olvasd el, mit mondanak rólunk elégedett vendégeink
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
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

