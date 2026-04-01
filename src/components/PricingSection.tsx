const plans = [
  {
    name: "Essencial",
    description: "Para academias em crescimento",
    price: "97",
    period: "/mês",
    features: [
      "Até 100 alunos",
      "Controle de mensalidades",
      "Cadastro de alunos",
      "Controle de graduações",
      "Relatórios básicos",
      "Suporte por e-mail",
    ],
    cta: "Começar Teste Grátis",
    highlighted: false,
  },
  {
    name: "Profissional",
    description: "O mais escolhido pelos mestres",
    price: "197",
    period: "/mês",
    features: [
      "Alunos ilimitados",
      "Tudo do plano Essencial",
      "Controle de acesso / catraca",
      "App mobile para alunos",
      "Lembretes automáticos",
      "Relatórios avançados",
      "Suporte prioritário WhatsApp",
    ],
    cta: "Começar Teste Grátis",
    highlighted: true,
  },
  {
    name: "Rede",
    description: "Para múltiplas unidades",
    price: "Sob consulta",
    period: "",
    features: [
      "Multi-unidades",
      "Tudo do plano Profissional",
      "Painel consolidado",
      "API de integração",
      "Gerente de conta dedicado",
      "Onboarding personalizado",
    ],
    cta: "Falar com Consultor",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section id="precos" className="bg-surface-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Preços
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-surface-900 sm:text-4xl">
            Invista menos do que uma mensalidade de aluno
          </h2>
          <p className="mt-4 text-lg text-surface-700">
            Todos os planos incluem <strong>14 dias grátis</strong>. Sem
            compromisso, sem cartão de crédito.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-brand-900 text-white ring-4 ring-brand-500 scale-105 shadow-2xl"
                  : "bg-white border border-surface-200 shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                  Mais popular
                </div>
              )}

              <h3
                className={`font-heading text-xl font-bold ${
                  plan.highlighted ? "text-white" : "text-surface-900"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`mt-1 text-sm ${
                  plan.highlighted ? "text-brand-300" : "text-surface-700"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                {plan.price !== "Sob consulta" && (
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-brand-300" : "text-surface-700"
                    }`}
                  >
                    R$
                  </span>
                )}
                <span
                  className={`font-heading text-5xl font-extrabold ${
                    plan.highlighted ? "text-white" : "text-surface-900"
                  }`}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-brand-300" : "text-surface-700"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        plan.highlighted ? "text-green-400" : "text-brand-600"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      className={
                        plan.highlighted ? "text-brand-100" : "text-surface-700"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`mt-8 block rounded-xl py-3.5 text-center text-sm font-bold transition-colors ${
                  plan.highlighted
                    ? "bg-accent-500 text-white hover:bg-accent-600 cta-pulse"
                    : "bg-brand-600 text-white hover:bg-brand-700"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className="mt-12 text-center">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-surface-700">
            <svg
              className="h-5 w-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                clipRule="evenodd"
              />
            </svg>
            Garantia de 14 dias. Se não gostar, cancele sem custo algum.
          </p>
        </div>
      </div>
    </section>
  );
}
