import { diagramCopy } from "@/content/diagrams";
import { Diagram } from "./parts";

const copy = diagramCopy["agent-loop"];
const nodes = [
  { x: 40, y: 110, width: 200, height: 56, label: copy.nodes[0] },
  { x: 360, y: 110, width: 240, height: 56, label: copy.nodes[1] },
  { x: 385, y: 10, width: 190, height: 50, label: copy.nodes[2] },
  { x: 350, y: 191, width: 260, height: 50, label: copy.nodes[3] },
  { x: 380, y: 266, width: 200, height: 50, label: copy.nodes[4] },
  { x: 720, y: 110, width: 200, height: 56, label: copy.nodes[5] },
];
const connectors = ["M240 138 H360","M600 138 H720","M443 110 V60","M517 60 V110","M480 166 V191","M480 241 V266"];
const signal = "M240 138 H352 M600 138 H712";

export function AgentLoopDiagram() {
  return <Diagram id="agent-loop" label={copy.label} nodes={nodes} connectors={connectors} signal={signal} />;
}
