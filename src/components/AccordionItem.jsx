import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function AccordionItem({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-panel border border-gold/10 rounded-[14px] mb-3.5 overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} className="w-full flex items-center justify-between px-4 py-4 text-left">
        <h3 className="font-label text-[15px] tracking-wide uppercase text-cream">{title}</h3>
        <ChevronDown size={18} className={`text-gold transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-200 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="px-4 pb-4 text-[13.5px] text-muted leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
