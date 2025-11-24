interface Testimonial {
  name: string
  company: string
  rating: number
  text: string
  date: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Kovács Anna',
    company: 'Szépségszalon',
    rating: 5,
    text: 'A chatbot telepítése után 70%-kal kevesebb telefon érkezik, és sokkal több időpontfoglalás van. A vásárlók is elégedettebbek, mert azonnal választ kapnak.',
    date: '2024. január',
  },
  {
    name: 'Nagy Péter',
    company: 'Autószerviz',
    rating: 5,
    text: 'Fantasztikus megoldás! A chatbot 24/7 elérhető, válaszol a leggyakoribb kérdésekre, és automatikusan generál lead-eket. Mindenképpen ajánlom!',
    date: '2024. február',
  },
  {
    name: 'Szabó Márta',
    company: 'Webshop',
    rating: 5,
    text: 'A chatbot után jelentősen nőtt az eladás. Az ügyfelek gyorsan választ kapnak, és a lead generálás is automatikus. Kiváló szolgáltatás!',
    date: '2024. március',
  },
  {
    name: 'Tóth Gábor',
    company: 'Személyi Edző',
    rating: 5,
    text: 'A chatbot segít az időpontfoglalásban és a kérdések megválaszolásában. Sokkal kevesebb időt töltök telefonálással, és több új ügyfelem van.',
    date: '2024. január',
  },
  {
    name: 'Horváth Eszter',
    company: 'Masszőr',
    rating: 5,
    text: 'Professzionális megoldás, könnyű használat, és a támogatás is kiváló. A chatbot után sokkal több időpontfoglalás van, és az ügyfelek is elégedettebbek.',
    date: '2024. február',
  },
  {
    name: 'Varga János',
    company: 'E-commerce',
    rating: 5,
    text: 'A chatbot telepítése után 60%-kal kevesebb email és telefon érkezik. Az ügyfelek gyorsan választ kapnak, és a lead generálás is automatikus. Köszönöm!',
    date: '2024. március',
  },
]

export default function AIChatbotTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-indigo-50">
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
              4.9/5 átlagos értékelés • 200+ vélemény
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

