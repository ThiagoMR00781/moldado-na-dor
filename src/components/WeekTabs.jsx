export default function WeekTabs({ weeks, activeWeek, onSelect }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2.5 px-0.5 no-scrollbar">
      {weeks.map((w) => {
        const active = w.id === activeWeek;
        const choque = w.accent === 'red';
        return (
          <button
            key={w.id}
            onClick={() => onSelect(w.id)}
            className={`shrink-0 min-w-[150px] text-left rounded-xl border px-4 py-3 transition-colors
              ${
                active
                  ? choque
                    ? 'bg-gradient-to-br from-red/15 to-red/[0.02] border-redDeep shadow-[inset_0_0_0_1px_rgba(193,68,46,0.35)]'
                    : 'bg-gradient-to-br from-gold/15 to-gold/[0.02] border-goldDeep shadow-[inset_0_0_0_1px_rgba(244,196,48,0.25)]'
                  : 'bg-panel border-gold/10 hover:border-gold/25'
              }`}
          >
            <div
              className={`font-label font-semibold text-[13px] tracking-wide uppercase ${
                active ? (choque ? 'text-[#f2846a]' : 'text-gold') : 'text-cream'
              }`}
            >
              {w.label}
            </div>
            <div className={`text-[11.5px] mt-0.5 ${choque ? 'text-[#e08161]' : 'text-muted'}`}>{w.sub}</div>
          </button>
        );
      })}
    </div>
  );
}
