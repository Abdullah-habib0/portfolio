type Node = { x: number; y: number; width: number; height: number; label: string };

type DiagramProps = {
  id: string;
  label: string;
  nodes: Node[];
  connectors: string[];
  signal: string;
  caption?: string;
};

export function Diagram({ id, label, nodes, connectors, signal, caption }: DiagramProps) {
  const marker = `arrow-${id}`;
  return (
    <svg viewBox="0 0 960 320" className="block h-auto w-full" role="img" aria-label={label}>
      <defs>
        <marker id={marker} orient="auto" markerWidth="7" markerHeight="7" refX="7" refY="3.5" viewBox="0 0 7 7">
          <path d="M0 0 7 3.5 0 7Z" className="fill-ink" />
        </marker>
      </defs>
      {connectors.map((path) => (
        <path key={path} d={path} fill="none" strokeWidth="1.5" className="stroke-ink" markerEnd={`url(#${marker})`} />
      ))}
      <path d={signal} fill="none" pathLength="1" strokeWidth="3" className="signal-path stroke-signal" />
      {nodes.map(({ x, y, width, height, label }) => (
        <g key={label}>
          <rect x={x} y={y} width={width} height={height} rx="4" strokeWidth="1.5" className="fill-tint stroke-ink" />
          <text x={x + width / 2} y={y + height / 2} textAnchor="middle" dominantBaseline="central" className="diagram-label fill-ink">{label}</text>
        </g>
      ))}
      {caption && <text x="40" y="300" className="diagram-label fill-slate">{caption}</text>}
    </svg>
  );
}
