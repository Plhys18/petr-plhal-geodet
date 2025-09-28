const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-primary-50 to-primary-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 font-heading">
              Autorizovaný
              <span className="text-primary-600 block">geodet</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Profesionální geodetické služby s více než 15letou praxí.
              Specializuji se na geodetické zaměření, vytyčování a tvorbu map
              pro stavební a investiční projekty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
              >
                Kontaktujte mě
              </button>
              <button
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-lg hover:bg-primary-600 hover:text-white transition-colors font-semibold"
              >
                Moje služby
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="text-center">
                <div className="w-32 h-32 bg-primary-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-16 h-16 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-heading">Ing. Petr Plhal</h3>
                <p className="text-primary-600 font-semibold mb-4">Autorizovaný geodet č. 1234</p>
                <div className="text-sm text-gray-600 space-y-2">
                  <p>📍 Šumperk a okolí</p>
                  <p>📞 +420 777 123 456</p>
                  <p>✉️ info@geodet-plhal.cz</p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-300 rounded-full opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero