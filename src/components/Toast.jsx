import { useUI } from '../context/UIContext';

export default function Toast() {
  const { toastMsg, toastVisible } = useUI();

  return (
    <div
      className={`fixed left-1/2 bottom-[22px] -translate-x-1/2 bg-panel border border-goldDeep text-cream px-4 py-2.5 rounded-[10px] text-[13px] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] z-[300] transition-all
        ${toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5 pointer-events-none'}`}
    >
      {toastMsg}
    </div>
  );
}
