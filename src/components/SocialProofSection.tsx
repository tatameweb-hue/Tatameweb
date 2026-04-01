const testimonials = [
  {
    quote:
      "Antes do Tatameweb, eu perdia aluno sem perceber. Agora tenho controle total da frequência e consigo agir antes da evasão. Minha retenção subiu 30%.",
    name: "Professor Ricardo Silva",
    role: "Academia Leão Fight - Jiu-Jitsu BJJ",
    avatar: "RS",
  },
  {
    quote:
      "O controle de graduação é perfeito. Cada aluno tem seu histórico completo de faixas e eu nunca mais perdi uma ficha. Organização total no tatame.",
    name: "Mestre Carlos Mendes",
    role: "CT Mendes - MMA e Muay Thai",
    avatar: "CM",
  },
  {
    quote:
      "Cobrar mensalidade era meu pior pesadelo. Com o Tatameweb, o sistema avisa quem está devendo e até bloqueia o acesso automaticamente. Revolucionou minha gestão.",
    name: "Professora Ana Beatriz",
    role: "Studio Guerreiras - Jiu-Jitsu Feminino",
    avatar: "AB",
  },
];

const stats = [
  { value: "+500", label: "Academias ativas" },
  { value: "+25.000", label: "Alunos gerenciados" },
  { value: "98%", label: "Taxa de satisfação" },
  { value: "-40%", label: "Redução de inadimplência" },
];

export function SocialProofSection() {
  return (
    <section id="depoimentos" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-4xl font-extrabold text-brand-600">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-surface-700">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Depoimentos
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-surface-900 sm:text-4xl">
              Quem vive do tatame já confia no Tatameweb
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col rounded-2xl bg-surface-50 p-8 border border-surface-200"
              >
                {/* Stars */}
                <div className="flex gap-1 text-gold-400">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="mt-4 flex-1 text-surface-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-surface-700">{t.role}</p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
