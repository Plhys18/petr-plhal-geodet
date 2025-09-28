const Projects = () => {
  const projects = [
    {
      title: "Rezidenční komplex Šumperk",
      description: "Kompletní geodetické služby pro výstavbu 120 bytových jednotek včetně vytyčení a kontrolního měření.",
      category: "Rezidenční výstavba",
      year: "2023",
      location: "Šumperk",
      services: ["Geodetické zaměření", "Vytyčování", "Kontrolní měření", "Zaměření sítí"]
    },
    {
      title: "Průmyslová hala TECH PARK",
      description: "Zaměření a vytyčení průmyslové haly o rozloze 8000m² včetně přilehlých komunikací a parkovišť.",
      category: "Průmyslová výstavba",
      year: "2023",
      location: "Zábřeh",
      services: ["3D zaměření", "Vytyčení stavby", "Výškopisné zaměření", "Situační plán"]
    },
    {
      title: "Rekonstrukce historického centra",
      description: "Geodetické práce pro rekonstrukci městského náměstí včetně dokumentace historických staveb.",
      category: "Rekonstrukce",
      year: "2022",
      location: "Jeseník",
      services: ["Architektonické zaměření", "3D dokumentace", "Kontrolní měření", "Digitální plány"]
    },
    {
      title: "Infrastruktura - obchvat města",
      description: "Geodetické služby pro výstavbu 12km obchvatu včetně mostních objektů a křižovatek.",
      category: "Infrastruktura",
      year: "2022-2023",
      location: "Mohelnice",
      services: ["Trasování", "Výškopisné zaměření", "Kontrola přesnosti", "Dokumentace"]
    },
    {
      title: "Solární park Vikýřovice",
      description: "Zaměření a vytyčení fotovoltaické elektrárny na ploše 25 hektarů s přesností na centimetry.",
      category: "Energetika",
      year: "2023",
      location: "Vikýřovice",
      services: ["GPS zaměření", "Vytyčení polí", "Kontrolní body", "Digitální model terénu"]
    },
    {
      title: "Aquapark Šumperk",
      description: "Komplexní geodetické služby pro výstavbu aquaparku včetně bazénových technologií.",
      category: "Rekreační zařízení",
      year: "2021-2022",
      location: "Šumperk",
      services: ["Detailní zaměření", "Výškové body", "Kontrolní měření", "3D model"]
    }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
            Realizované projekty
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Přehled významných projektů, na kterých jsem pracoval v posledních letech.
            Každý projekt představuje unikátní výzvu a příležitost prokázat odbornost.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-primary-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-primary-700 font-semibold">{project.category}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900 font-heading">
                    {project.title}
                  </h3>
                  <span className="text-sm text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    {project.year}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 text-sm">
                  {project.description}
                </p>

                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-2">
                    <span className="font-semibold">Lokace:</span> {project.location}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Poskytované služby:</p>
                  <div className="flex flex-wrap gap-1">
                    {project.services.map((service, serviceIndex) => (
                      <span key={serviceIndex} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Máte podobný projekt? Rádi vám připravím nabídku na míru.
          </p>
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            Poptat projekt
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projects