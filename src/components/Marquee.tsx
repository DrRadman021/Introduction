const ITEMS = [
  "React",
  "TypeScript",
  "پایتون",
  "Tailwind",
  "امنیت",
  "PWA",
  "Linux",
  "Next.js",
  "Supabase",
  "Git",
  "طراحی رابط",
  "وب",
];

/** One slow horizontal strip; pauses on hover, hidden motion is disabled. */
export function Marquee() {
  const group = (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-[15px] text-muted">{item}</span>
          <span aria-hidden="true" className="text-[10px] text-accent/70">
            ·
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-wrap relative overflow-hidden border-y border-line py-4"
      aria-hidden="true"
    >
      <div className="marquee">
        {group}
        {group}
      </div>
      <div className="pointer-events-none absolute inset-y-0 start-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 end-0 w-24 bg-gradient-to-r from-bg to-transparent" />
    </div>
  );
}
