interface PillProps {
  label: string;
}

export function Pill({ label }: PillProps) {
  return (
    <div className="lento-pill">
      <span className="lento-pill__dot" aria-hidden="true" />
      <span className="t-label-upper">{label}</span>
    </div>
  );
}
