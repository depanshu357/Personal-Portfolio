// TODO: edit this whenever something new shows up. The whole point of the
// "Right now" block is that it's recent — if it's older than a month, change it.
const ITEMS: { label: string; value: string }[] = [
  { label: "Working at", value: "Adobe — full-stack product engineering" },
  { label: "Tinkering with", value: "side projects in TypeScript and Python" },
  { label: "Recent grad from", value: "IIT Kanpur, CSE (2025)" },
];

export default function RightNow() {
  return (
    <aside className="border-l-2 border-gold/60 pl-6 py-2 my-10 max-w-md">
      <p className="text-label-caps font-bold tracking-[0.1em] text-secondary uppercase mb-3">
        Right now
      </p>
      <ul className="space-y-2 font-serif italic text-body-md text-on-surface-variant">
        {ITEMS.map((item) => (
          <li key={item.label}>
            <span className="not-italic font-sans text-on-surface-variant/60 mr-2">
              {item.label.toLowerCase()}
            </span>
            {item.value}
          </li>
        ))}
      </ul>
    </aside>
  );
}
