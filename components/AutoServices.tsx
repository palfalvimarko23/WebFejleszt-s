interface Service {
  name: string
  description: string
  icon: string
}

const services: Service[] = [
  {
    name: 'Karosszéria Polírozás',
    description: 'Professzionális polírozás, karcolás eltávolítás, fényvisszaadás helyreállítás',
    icon: '✨',
  },
  {
    name: 'Belső Takarítás',
    description: 'Részletes belső tisztítás, szőnyeg, ülés, műszerfal professzionális kezelése',
    icon: '🧽',
  },
  {
    name: 'Motor Mosás',
    description: 'Motor részleg alapos tisztítása, korrózió védelem, professzionális kezelés',
    icon: '🔧',
  },
  {
    name: 'Kerék Polírozás',
    description: 'Felnik és gumiabroncsok alapos tisztítása, polírozása, védőbevonat',
    icon: '⚙️',
  },
  {
    name: 'Lakkozás',
    description: 'Teljes karosszéria lakkozás, színjavítás, védőbevonat alkalmazása',
    icon: '🎨',
  },
  {
    name: 'Headlight Polírozás',
    description: 'Fényszórók polírozása, ködösödés eltávolítása, UV védelem',
    icon: '💡',
  },
  {
    name: 'Ceramic Coating',
    description: 'Prémium kerámia bevonat, hosszú távú védelem, könnyű karbantartás',
    icon: '🛡️',
  },
  {
    name: 'Teljes Detailing',
    description: 'Komplett autó detailing, minden szolgáltatás egyben, prémium csomag',
    icon: '🚗',
  },
]

export default function AutoServices() {
  return (
    <section id="szolgaltatasok" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Szolgáltatásaink
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professzionális autószerviz és detailing szolgáltatások prémium minőségben
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {service.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

