export default function TrainerFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Személyi Edző
              </span>
            </h3>
            <p className="text-gray-400">
              Prémium személyi edzés és fitness coaching szolgáltatások
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Gyors linkek
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#programok" className="hover:text-blue-400 transition-colors">
                  Edzésprogramok
                </a>
              </li>
              <li>
                <a href="#velemenyek" className="hover:text-blue-400 transition-colors">
                  Vélemények
                </a>
              </li>
              <li>
                <a href="#kapcsolat" className="hover:text-blue-400 transition-colors">
                  Kapcsolat
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Elérhetőség
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>1051 Budapest, Széchenyi tér 1.</li>
              <li>+36 30 123 4567</li>
              <li>info@szemelyiedzo.hu</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Személyi Edző. Minden jog fenntartva.</p>
        </div>
      </div>
    </footer>
  )
}

