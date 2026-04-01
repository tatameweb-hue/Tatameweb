export function CtaBanner() {
  return (
    <section className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
          Pronto para organizar seu tatame de vez?
        </h2>
        <p className="mt-4 text-lg text-brand-300">
          Junte-se a mais de 500 academias que já transformaram sua gestão com o
          Tatameweb. Comece hoje, sem compromisso.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#precos"
            className="cta-pulse inline-flex items-center justify-center rounded-xl bg-accent-500 px-10 py-4 text-lg font-bold text-white shadow-lg hover:bg-accent-600 transition-all hover:scale-105"
          >
            Teste Grátis por 14 Dias
          </a>
          <p className="text-sm text-brand-400">
            Sem cartão de crédito &bull; Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
}
