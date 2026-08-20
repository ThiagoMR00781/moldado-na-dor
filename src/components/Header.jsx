const TABS = [
  { id: 'treinos', label: 'Treinos' },
  { id: 'dicas', label: 'Dicas & Essência' },
];

export default function Header({ activeTab, onTabChange }) {
  return (
    <header className="relative pt-8 border-b border-gold/10 overflow-hidden bg-gradient-to-b from-[#0f0d09] to-bg">
      <div className="pointer-events-none absolute -inset-x-[10%] -top-[40%] h-[260px] bg-[radial-gradient(closest-side,rgba(244,196,48,0.16),transparent_70%)]" />

      <div className="relative max-w-app mx-auto px-4 md:px-6">
        <span className="inline-flex items-center gap-2 text-[11.5px] text-gold bg-gold/10 border border-gold/15 px-2.5 py-1 rounded-full tracking-[0.12em]">
          <span className="w-1.5 h-1.5 rounded-full bg-red shadow-[0_0_0_3px_rgba(193,68,46,0.25)]" />
          PROGRAMA PESSOAL · OLDSCHOOL
        </span>

        <h1
          className="font-display uppercase text-cream leading-[0.92] mt-3.5 text-[38px] sm:text-[52px] md:text-[64px]"
          style={{ textShadow: '0 2px 0 rgba(0,0,0,0.4)' }}
        >
          MOLDADO
          <br />
          <span className="text-gold">NA DOR</span>
        </h1>

        <p className="mt-2.5 text-muted text-[15px] max-w-[52ch] leading-relaxed">
          Treino oldschool completo — 8 semanas, divididas por bloco. Toque num treino, veja séries
          e método, e guarde sua própria foto ou vídeo de execução em cada exercício.
        </p>

        <nav className="flex gap-2 mt-5 pb-3.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 font-label uppercase tracking-wide text-[13.5px] font-semibold text-center px-2.5 py-3 rounded-t-lg border border-b-0 transition-colors
                ${
                  activeTab === tab.id
                    ? 'bg-panel text-gold border-gold/10'
                    : 'text-muted border-transparent hover:text-cream'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
