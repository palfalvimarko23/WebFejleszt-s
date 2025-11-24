interface Testimonial {
  name: string
  company: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Kovács Péter',
    company: 'Divat Webshop',
    rating: 5,
    text: 'Fantasztikus eredmények! A redesign után a konverzió 60%-kal nőtt, és a mobil vásárlások száma megduplázódott. Profi csapat, precíz munkavégzés!',
    date: '2024. január',
  },
  {
    name: 'Nagy Anna',
    company: 'Elektronikai Webshop',
    rating: 5,
    text: 'A webshopom teljesen megújult! Gyorsabb, modern, és sokkal több vásárló van. A támogatás is kiváló volt az egész folyamat alatt.',
    date: '2024. február',
  },
  {
    name: 'Szabó Gábor',
    company: 'E-commerce',
    rating: 5,
    text: 'A legjobb döntés volt, hogy velük dolgoztam! A redesign után 45%-kal nőtt az eladás, és a vásárlók is elégedettebbek. Mindenképpen ajánlom!',
    date: '2024. március',
  },
  {
    name: 'Tóth Márta',
    company: 'Kozmetikai Webshop',
    rating: 5,
    text: 'Kiváló szolgáltatás! A mobil élmény tökéletes lett, és a konverzió jelentősen javult. A csapat mindig elérhető volt, és minden kérdésemre válaszoltak.',
    date: '2024. január',
  },
  {
    name: 'Horváth János',
    company: 'Sport Webshop',
    rating: 5,
    text: 'Professzionális munkavégzés, pontos határidők, kiváló eredmények! A webshopom most modern, gyors és könnyen használható. Köszönöm!',
    date: '2024. február',
  },
  {
    name: 'Varga Eszter',
    company: 'Bútor Webshop',
    rating: 5,
    text: 'A redesign után a webshopom teljesen más! Sokkal több vásárló, jobb konverzió, és a vásárlók is elégedettebbek. Abszolút ajánlom!',
    date: '2024. március',
  },
]

export default function WebshopTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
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
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-100"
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
                <div className="text-sm text-gray-600 mt-1">
                  {testimonial.company} • {testimonial.date}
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
              4.9/5 átlagos értékelés • 150+ vélemény
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

