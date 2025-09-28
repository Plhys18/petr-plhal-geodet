const About = () => {
  const qualifications = [
    {
      title: "Autorizace geodeta",
      institution: "Český úřad zeměměřický a katastrální",
      year: "2008",
      number: "č. 1234"
    },
    {
      title: "Ing. - Geodézie a kartografie",
      institution: "VUT Brno, Fakulta stavební",
      year: "2005",
      number: ""
    },
    {
      title: "Soudní znalec",
      institution: "Krajský soud v Olomouci",
      year: "2012",
      number: "obor geodézie"
    }
  ]

  const experience = [
    {
      period: "2015 - současnost",
      position: "Autorizovaný geodet",
      company: "Vlastní praxe",
      description: "Komplexní geodetické služby pro stavební firmy, developery a soukromé klienty v regionu Šumperka."
    },
    {
      period: "2008 - 2015",
      position: "Geodet",
      company: "GEOSTAR s.r.o.",
      description: "Specializace na velké infrastrukturní projekty, dálnice a průmyslové stavby."
    },
    {
      period: "2005 - 2008",
      position: "Junior geodet",
      company: "GEODIS Olomouc",
      description: "Získávání praxe v oblasti katastrálního mapování a měření pro stavební účely."
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Personal Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 font-heading">
              O mně
            </h2>

            <div className="prose prose-lg text-gray-600 mb-8">
              <p>
                Jmenuji se <strong>Petr Plhal</strong> a jsem autorizovaný geodet s více než
                15letou praxí v oboru. Specializuji se na poskytování přesných a spolehlivých
                geodetických služeb pro stavební průmysl, developery i soukromé klienty.
              </p>

              <p>
                Moje práce mě baví hlavně proto, že každý den řeším nové výzvy a projekty.
                Od malých rodinných domů až po velké infrastrukturní stavby - každý projekt
                je jedinečný a vyžaduje individuální přístup.
              </p>

              <p>
                Důraz kladu na <strong>přesnost, rychlost a profesionalitu</strong>.
                Využívám nejmodernější technologie včetně GPS systémů, 3D skenování
                a digitálního mapování.
              </p>
            </div>

            {/* Qualifications */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">
                Kvalifikace a certifikace
              </h3>
              <div className="space-y-4">
                {qualifications.map((qual, index) => (
                  <div key={index} className="border-l-4 border-primary-600 pl-4">
                    <h4 className="font-semibold text-gray-900">{qual.title}</h4>
                    <p className="text-gray-600">{qual.institution}</p>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{qual.year}</span>
                      {qual.number && <span>{qual.number}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-primary-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">15+</div>
                <div className="text-sm text-gray-600">let praxe</div>
              </div>
              <div className="bg-primary-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-gray-600">projektů</div>
              </div>
              <div className="bg-primary-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">100%</div>
                <div className="text-sm text-gray-600">spokojenost</div>
              </div>
            </div>
          </div>

          {/* Right Column - Experience */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 font-heading">
              Profesní zkušenosti
            </h3>

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center mb-2">
                    <div className="w-3 h-3 bg-primary-600 rounded-full mr-4"></div>
                    <span className="text-sm font-semibold text-primary-600">{exp.period}</span>
                  </div>
                  <div className="ml-7">
                    <h4 className="text-lg font-bold text-gray-900">{exp.position}</h4>
                    <p className="text-primary-600 font-semibold mb-2">{exp.company}</p>
                    <p className="text-gray-600">{exp.description}</p>
                  </div>
                  {index < experience.length - 1 && (
                    <div className="absolute left-1 top-8 w-0.5 h-16 bg-gray-200"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="mt-12">
              <h3 className="text-xl font-bold text-gray-900 mb-4 font-heading">
                Technologie a vybavení
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    GPS RTK systémy
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Tachymetry Leica
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    3D skenery
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    AutoCAD Civil 3D
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    MicroStation
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    GIS aplikace
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About