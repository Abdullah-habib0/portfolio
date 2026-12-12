type FactListProps = { facts: { label: string; value: string }[] };

export function FactList({ facts }: FactListProps) {
  return (
    <dl className="grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-y-3">
      {facts.map(({ label, value }) => (
        <div className="contents" key={label}>
          <dt className="t-ui text-slate">{label}</dt>
          <dd className="text-lg">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
