export default function Home() {
  return (
    <main className="min-h-screen bg-white text-purple-900 flex flex-col items-center px-6">

      {/* HERO */}
      <section className="w-full max-w-4xl text-center pt-24 pb-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Eventz
        </h1>

        <p className="text-lg md:text-xl text-purple-700 max-w-2xl mx-auto mb-2">
          Cites a cegues
        </p>

        <p className="text-lg md:text-xl text-purple-700 max-w-2xl mx-auto mb-8">
          Una experiència social anònima per conèixer persones reals sense fotos,
          sense prejudicis i amb total privacitat.
        </p>

        <a
          href="https://tally.so/r/Y5pY5q"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-purple-700 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-purple-600 transition inline-block"
        >
          Apunta-t’hi gratis
        </a>

        <p className="text-sm text-purple-400 mt-4">
          Registre ràpid · Llista d’espera activa · 100% confidencial
        </p>
      </section>

      {/* COM FUNCIONA */}
      <section className="w-full max-w-5xl py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Com funciona
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 border border-purple-200 rounded-2xl">
            <h3 className="font-semibold text-xl mb-2">
              1. T’inscrius
            </h3>

            <p className="text-purple-700">
              Completes un formulari senzill amb les teves preferències bàsiques.
            </p>
          </div>

          <div className="p-6 border border-purple-200 rounded-2xl">
            <h3 className="font-semibold text-xl mb-2">
              2. Compatibilitat
            </h3>

            <p className="text-purple-700">
              Analitzem perfils per trobar persones compatibles amb tu.
            </p>
          </div>

          <div className="p-6 border border-purple-200 rounded-2xl">
            <h3 className="font-semibold text-xl mb-2">
              3. Experiència
            </h3>

            <p className="text-purple-700">
              Organitzem trobades en un entorn segur i discret.
            </p>
          </div>

        </div>
      </section>

      {/* EXPERIÈNCIES */}
      <section className="w-full max-w-5xl py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Experiències recents
        </h2>

        <p className="text-center text-purple-500 mb-10">
          Participants d’arreu de Catalunya ja formen part de la comunitat Eventz.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 border border-purple-100 rounded-2xl">
            <p className="text-purple-700 italic mb-4">
              “No sabia què esperar, però va ser molt natural. Sense pressió ni postureig.”
            </p>

            <p className="font-semibold">
              — Marc · Vic
            </p>
          </div>

          <div className="p-6 border border-purple-100 rounded-2xl">
            <p className="text-purple-700 italic mb-4">
              “Em vaig sentir còmoda des del principi. És molt diferent a les apps tradicionals.”
            </p>

            <p className="font-semibold">
              — Laia · Cambrils
            </p>
          </div>

          <div className="p-6 border border-purple-100 rounded-2xl">
            <p className="text-purple-700 italic mb-4">
              “La conversa va fluir de manera molt natural. Experiència molt positiva.”
            </p>

            <p className="font-semibold">
              — Adrià · Manresa
            </p>
          </div>

          <div className="p-6 border border-purple-100 rounded-2xl">
            <p className="text-purple-700 italic mb-4">
              “És molt més real del que sembla. El fet de no veure fotos canvia tot.”
            </p>

            <p className="font-semibold">
              — Júlia · Barcelona
            </p>
          </div>

          <div className="p-6 border border-purple-100 rounded-2xl">
            <p className="text-purple-700 italic mb-4">
              “Molt ben organitzat i còmode. Repetiria sense dubtar.”
            </p>

            <p className="font-semibold">
              — Carla · Tarragona
            </p>
          </div>

          <div className="p-6 border border-purple-100 rounded-2xl">
            <p className="text-purple-700 italic mb-4">
              “Al principi tenia dubtes, però em vaig sentir segur en tot moment.”
            </p>

            <p className="font-semibold">
              — Pau · Girona
            </p>
          </div>

        </div>
      </section>

      {/* CONFIANÇA */}
      <section className="w-full max-w-4xl py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Comunitat en creixement
        </h2>

        <p className="text-purple-700 leading-relaxed mb-4">
          Centenars de persones a Catalunya ja han mostrat interès en viure l’experiència Eventz.
        </p>

        <p className="text-purple-700 leading-relaxed">
          Treballem amb places limitades per garantir compatibilitat, qualitat i discreció en cada trobada.
        </p>
      </section>

      {/* CTA FINAL */}
      <section className="w-full max-w-3xl text-center py-20">
        <h3 className="text-2xl font-semibold mb-4">
          Preparat per viure una experiència diferent?
        </h3>

        <p className="text-purple-700 mb-8">
          Sol·licita plaça ara i entra a la llista d’espera.
        </p>

        <a
          href="https://tally.so/r/Y5pY5q"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-purple-700 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-purple-600 transition inline-block"
        >
          Vull participar
        </a>
      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-purple-100 py-10 mt-10 text-center text-purple-400 text-sm">
        © {new Date().getFullYear()} Eventz · Cites a cegues · Experiència social anònima
      </footer>

    </main>
  );
}
