export default function TornDivider({ flip = false }) {
  return (
    <div
      className={[
        'h-[26px] opacity-90',
        'bg-[repeating-linear-gradient(115deg,#f4c430_0_14px,#c9891a_14px_28px)]',
        '[clip-path:polygon(0%_0%,100%_0%,100%_40%,96%_100%,90%_45%,84%_100%,78%_45%,72%_100%,66%_45%,60%_100%,54%_45%,48%_100%,42%_45%,36%_100%,30%_45%,24%_100%,18%_45%,12%_100%,6%_45%,0%_100%)]',
        flip ? 'rotate-180' : '',
      ].join(' ')}
    />
  );
}
