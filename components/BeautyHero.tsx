export default function BeautyHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYxZjUiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-semibold mb-6">
            Prémium Szépségszalon
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Fedezd fel a
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
            szépséged
          </span>
          nálunk
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
          Prémium szolgáltatások, professzionális kezelések
        </p>
        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          Tapasztalt szakembereink segítenek abban, hogy a legjobb formádban tűnj fel
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#szolgaltatasok"
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Szolgáltatások
          </a>
          <a
            href="#kapcsolat"
            className="px-8 py-4 border-2 border-pink-300 text-pink-600 rounded-lg font-semibold text-lg hover:bg-pink-50 transition-all duration-200"
          >
            Időpontfoglalás
          </a>
        </div>
        
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl font-bold text-pink-500 mb-2">500+</div>
            <div className="text-sm text-gray-600">Elégedett vendég</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-pink-500 mb-2">10+</div>
            <div className="text-sm text-gray-600">Év tapasztalat</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-pink-500 mb-2">50+</div>
            <div className="text-sm text-gray-600">Kezelés</div>
          </div>
        </div>
      </div>
    </section>
  )
}

