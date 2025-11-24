export default function AIChatbotDemo() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Próbáld ki a demót
          </h2>
          <p className="text-xl text-gray-600">
            Nézd meg, hogyan működik az AI chatbot
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-2xl p-8 shadow-xl border border-gray-200">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                <span className="font-semibold">AI Chatbot</span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="p-6 space-y-4 h-96 overflow-y-auto">
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4 max-w-xs">
                  <p className="text-gray-800">Szia! Miben segíthetek?</p>
                </div>
              </div>
              
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg p-4 max-w-xs">
                  <p>Mikor van szabad időpont?</p>
                </div>
              </div>
              
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4 max-w-xs">
                  <p className="text-gray-800">Természetesen! Melyik napra szeretnél időpontot foglalni?</p>
                </div>
              </div>
              
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg p-4 max-w-xs">
                  <p>Holnap délutánra</p>
                </div>
              </div>
              
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4 max-w-xs">
                  <p className="text-gray-800">Rendben! Holnap délután 14:00-ra és 16:00-ra van szabad időpont. Melyiket választod?</p>
                </div>
              </div>
              
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg p-4 max-w-xs">
                  <p>14:00-ra</p>
                </div>
              </div>
              
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4 max-w-xs">
                  <p className="text-gray-800">Tökéletes! Az időpontot lefoglaltam. Küldök egy megerősítő emailt is.</p>
                </div>
              </div>
            </div>

            {/* Chat Input Placeholder */}
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Írj üzenetet..."
                  disabled
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-400 cursor-not-allowed"
                />
                <button
                  disabled
                  className="ml-2 px-6 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
                >
                  Küldés
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                * Ez egy demó, a chat nem funkcionális
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

