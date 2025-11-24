export default function AutoHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxZjFmMWYiIGZpbGwtb3BhY2l0eT0iMC4zIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-red-600 text-white rounded-full text-sm font-semibold mb-6">
            Prémium Autószerviz & Car Detailing
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Autód újra
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-red-500">
            ragyogjon
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto font-medium">
          Professzionális autómosás, polírozás és detailing szolgáltatások
        </p>
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          Prémium minőség, precíz munkavégzés, 100% elégedettség garantálva
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#kapcsolat"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-lg font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Időpontfoglalás
          </a>
          <a
            href="#szolgaltatasok"
            className="px-8 py-4 border-2 border-white/30 text-white rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
          >
            Szolgáltatások
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-blue-500 mb-2">2000+</div>
            <div className="text-sm text-gray-400">Elégedett ügyfél</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-500 mb-2">15+</div>
            <div className="text-sm text-gray-400">Év tapasztalat</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
            <div className="text-sm text-gray-400">Garancia</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-500 mb-2">24/7</div>
            <div className="text-sm text-gray-400">Online foglalás</div>
          </div>
        </div>
      </div>
    </section>
  )
}

