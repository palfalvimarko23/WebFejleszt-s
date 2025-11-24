export default function SimRacingHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4zIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      {/* Animated grid lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-2 bg-cyan-500/20 border border-cyan-500 text-cyan-400 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
            Prémium SimRacing Felszerelés
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Építsd fel a
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-red-500 animate-pulse">
            tökéletes rig-et
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto font-medium">
          Prémium kormányok, pedálok, DD base-ek és gamer felszerelés
        </p>
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          A legjobb márkák, legfrissebb termékek, gyors szállítás
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#termekek"
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200 shadow-lg shadow-cyan-500/50"
          >
            Termékek megtekintése
          </a>
          <a
            href="#markak"
            className="px-8 py-4 border-2 border-cyan-500/50 text-cyan-400 rounded-lg font-semibold text-lg hover:bg-cyan-500/10 transition-all duration-200 backdrop-blur-sm"
          >
            Márkák
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">5000+</div>
            <div className="text-sm text-gray-400">Elégedett vásárló</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">24h</div>
            <div className="text-sm text-gray-400">Szállítás</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">2 év</div>
            <div className="text-sm text-gray-400">Garancia</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
            <div className="text-sm text-gray-400">Támogatás</div>
          </div>
        </div>
      </div>
    </section>
  )
}

