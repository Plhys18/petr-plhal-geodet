const Services = () => {
  const services = [
    {
      icon: "📐",
      title: "Geodetické zaměření",
      description: "Přesné zaměření pozemků, budov a inženýrských sítí pomocí moderní technologie GPS a tachymetrů.",
      features: ["GPS zaměření", "Tachymetrické měření", "3D skenování", "Výškopisné zaměření"]
    },
    {
      icon: "🗺️",
      title: "Tvorba map a plánů",
      description: "Vytváření technických map, situačních plánů a geometrických plánů pro stavební řízení.",
      features: ["Katastrální mapy", "Situační plány", "Výškopisné plány", "Digitální mapy"]
    },
    {
      icon: "🏗️",
      title: "Vytyčování staveb",
      description: "Přesné vytyčení stavebních objektů, inženýrských sítí a pozemkových hranic.",
      features: ["Vytyčení staveb", "Vytyčení sítí", "Kontrolní měření", "Zaměření skutečného provedení"]
    },
    {
      icon: "📋",
      title: "Znalecká činnost",
      description: "Soudní znalecká činnost v oboru geodézie a kartografie pro právní řízení.",
      features: ["Soudní znalectví", "Posudky", "Arbitráže", "Konzultace"]
    },
    {
      icon: "🔍",
      title: "Kontrolní měření",
      description: "Kontrola kvality prováděných stavebních prací a dodržování projektové dokumentace.",
      features: ["Kontrola přesnosti", "Měření deformací", "Monitorování", "Technické dozory"]
    },
    {
      icon: "📱",
      title: "Digitální služby",
      description: "Moderní digitální služby včetně 3D modelování a GIS analýz.",
      features: ["3D modely", "GIS analýzy", "Cloudové služby", "Online mapy"]
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
            Geodetické služby
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Poskytují komplexní geodetické služby s využitím nejmodernějších technologií
            a postupů. Každý projekt řeším individuálně s důrazem na přesnost a rychlost.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 font-heading">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            Poptat služby
          </button>
        </div>
      </div>
    </section>
  )
}

export default Services