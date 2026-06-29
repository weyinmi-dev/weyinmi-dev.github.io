export function Tags({ items, sm }: { items: string[]; sm?: boolean }) {
  return (
    <div className={`flex flex-wrap mt-auto ${sm ? "gap-[7px]" : "gap-2"}`}>
      {items.map((t) => (
        <span key={t} className={sm ? "chip chip-sm" : "chip"}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </div>
  );
}
