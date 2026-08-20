export default function DivisionStrip({ division, note }) {
  if (!division && !note) return null;
  return (
    <div className="mb-4">
      {division && (
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          {division.map(([day, val]) => (
            <span
              key={day}
              className="font-mono text-[11px] bg-panel2 border border-gold/10 rounded-lg px-2.5 py-1.5 text-muted"
            >
              {day} <b className="text-gold font-bold">{val}</b>
            </span>
          ))}
        </div>
      )}
      {note && <p className="text-[12px] text-muted2 italic mb-1.5">{note}</p>}
    </div>
  );
}
