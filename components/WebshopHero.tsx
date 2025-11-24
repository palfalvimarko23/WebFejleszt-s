export default function WebshopHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmMWY1ZjkiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
            Webshop Felújítás & Redesign
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Elavult webshopod van?
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Újítsuk fel, hogy több vásárlót hozzon.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto font-medium">
          Modern, gyors, konvertáló webshop redesign szolgáltatás
        </p>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Professzionális felújítás, amely növeli a konverziót és javítja a felhasználói élményt
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#kapcsolat"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Ingyenes konzultáció
          </a>
          <a
            href="#megoldas"
            className="px-8 py-4 border-2 border-blue-300 text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200"
          >
            Megoldásaink
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
            <div className="text-sm text-gray-600">Felújított webshop</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">40%</div>
            <div className="text-sm text-gray-600">Átlagos konverzió növekedés</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
            <div className="text-sm text-gray-600">Év tapasztalat</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-sm text-gray-600">Elégedettség</div>
          </div>
        </div>
      </div>
    </section>
  )
}

