const steps = [
  {
    number: "01",
    title: "Crie sua conta grátis",
    description:
      "Cadastre-se em menos de 2 minutos. Sem cartão de crédito, sem burocracia. Já sai usando.",
  },
  {
    number: "02",
    title: "Configure sua academia",
    description:
      "Cadastre modalidades (Jiu-Jitsu, MMA, Muay Thai), planos, horários e importe seus alunos de uma planilha ou cadastre manualmente.",
  },
  {
    number: "03",
    title: "Gerencie tudo em um painel",
    description:
      "Mensalidades, graduações, frequência e relatórios: tudo centralizado em um dashboard simples e visual. Acesse de qualquer lugar.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-surface-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Como Funciona
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-surface-900 sm:text-4xl">
            Do caos à organização em 3 passos simples
          </h2>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute top-12 left-1/2 hidden h-0.5 w-full bg-brand-200 lg:block" />
              )}

              <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg">
                <span className="font-heading text-3xl font-bold">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-xl font-bold text-surface-900">
                {step.title}
              </h3>
              <p className="mt-3 text-surface-700 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
