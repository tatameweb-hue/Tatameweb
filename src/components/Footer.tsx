export function Footer() {
  return (
    <footer className="bg-surface-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white font-heading font-bold text-sm">
                T
              </div>
              <span className="font-heading text-lg font-bold text-white">
                Tatame<span className="text-brand-400">web</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-surface-400 leading-relaxed">
              O sistema de gestão nº1 para academias de artes marciais.
              Organização, controle e crescimento para seu tatame.
            </p>
          </div>

          {/* Produto */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-surface-400">
              Produto
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="#funcionalidades"
                  className="text-sm text-surface-400 hover:text-white transition-colors"
                >
                  Funcionalidades
                </a>
              </li>
              <li>
                <a
                  href="#precos"
                  className="text-sm text-surface-400 hover:text-white transition-colors"
                >
                  Preços
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-sm text-surface-400 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Modalidades */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-surface-400">
              Modalidades
            </h4>
            <ul className="mt-4 space-y-2">
              <li className="text-sm text-surface-400">
                Sistema para Jiu-Jitsu
              </li>
              <li className="text-sm text-surface-400">
                Sistema para MMA
              </li>
              <li className="text-sm text-surface-400">
                Sistema para Muay Thai
              </li>
              <li className="text-sm text-surface-400">
                Sistema para Artes Marciais
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-surface-400">
              Contato
            </h4>
            <ul className="mt-4 space-y-2">
              <li className="text-sm text-surface-400">
                contato@tatameweb.com.br
              </li>
              <li className="text-sm text-surface-400">
                WhatsApp: (11) 99999-0000
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-surface-800 pt-8 text-center">
          <p className="text-sm text-surface-500">
            &copy; {new Date().getFullYear()} Tatameweb. Todos os direitos
            reservados. Sistema para academia de artes marciais.
          </p>
        </div>
      </div>
    </footer>
  );
}
