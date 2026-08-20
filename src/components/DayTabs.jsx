export default function DayTabs({ days, activeDay, onSelect, focusText }) {
  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-1 mb-1 no-scrollbar">
        {days.map((letter) => (
          <button
            key={letter}
            onClick={() => onSelect(letter)}
            className={`shrink-0 w-[52px] h-[52px] rounded-full flex items-center justify-center font-display text-[19px] border-[1.5px] transition-colors
              ${
                letter === activeDay
                  ? 'bg-gold text-[#1a1406] border-gold shadow-[0_6px_18px_-6px_rgba(244,196,48,0.55)]'
                  : 'bg-panel text-muted border-gold/10 hover:border-gold/25'
              }`}
          >
            {letter}
          </button>
        ))}
      </div>
      {focusText && <p className="text-[13px] text-muted mb-4">{focusText}</p>}
    </div>
  );
}
