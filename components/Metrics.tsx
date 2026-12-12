import type { Project } from "@/content/projects";

type MetricsProps = { metrics: NonNullable<Project["metrics"]> };

export function Metrics({ metrics }: MetricsProps) {
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-6">
      {metrics.map(({ value, label }) => (
        <div className="flex flex-col-reverse gap-1" key={label}>
          <dt className="t-ui text-slate">{label}</dt>
          <dd className="t-metric">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
