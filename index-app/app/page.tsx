export default function Home() {
  const versions = [
    {
      number: "v1",
      url: "https://v1-app-snowy.vercel.app",
      description: "Versión 1"
    },
    {
      number: "v2",
      url: "https://v2-app-weld.vercel.app",
      description: "Versión 2"
    },
    {
      number: "v3",
      url: "https://v3-app.vercel.app",
      description: "Versión 3"
    },
    {
      number: "v5",
      url: "https://v5-app.vercel.app",
      description: "Versión 5 (Pendiente de desplegar)"
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Propuestas Web
          </h1>
          <p className="text-lg text-slate-600">
            Selecciona una versión para revisar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {versions.map((version) => (
            <a
              key={version.number}
              href={version.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 border-2 border-transparent hover:border-slate-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-5xl font-bold text-slate-800 mb-4 group-hover:text-slate-900 transition-colors">
                  {version.number}
                </div>
                <div className="text-slate-600 mb-4">
                  {version.description}
                </div>
                <div className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
                  Ver versión →
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-slate-500">
          <p>Las versiones se abrirán en una nueva pestaña</p>
        </div>
      </div>
    </main>
  )
}

