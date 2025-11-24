export default function AIChatbotHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-purple-50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmMWY1ZjkiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
            AI Chatbot Megoldások
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          AI chatbot a weboldaladra,
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
            ami 0–24 válaszol az ügyfeleidnek.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto font-medium">
          Automatizált ügyfélszolgálat, több lead, kevesebb munka
        </p>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Professzionális AI chatbot telepítés és üzemeltetés vállalkozásoknak
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#demo"
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Demó kipróbálása
          </a>
          <a
            href="#kapcsolat"
            className="px-8 py-4 border-2 border-purple-300 text-purple-600 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-all duration-200"
          >
            Ajánlatot kérek
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
            <div className="text-sm text-gray-600">Válaszadás</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">80%</div>
            <div className="text-sm text-gray-600">Kevesebb telefon</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">3x</div>
            <div className="text-sm text-gray-600">Több lead</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">5mp</div>
            <div className="text-sm text-gray-600">Átlagos válaszidő</div>
          </div>
        </div>
      </div>
    </section>
  )
}

