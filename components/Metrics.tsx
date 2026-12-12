import type { Project } from "@/content/projects";

type MetricsProps = { metrics: NonNullable<Project["metrics"]> };

export function Metrics({ metrics }: MetricsProps) {
  return (
    <dl className="metrics">
      {metrics.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
