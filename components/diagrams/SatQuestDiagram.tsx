import { diagramCopy } from "@/content/diagrams";
import { Diagram } from "./parts";

const copy = diagramCopy["satquest"];
const nodes = [
  { x: 40, y: 50, width: 200, height: 58, label: copy.nodes[0] },
  { x: 40, y: 150, width: 200, height: 58, label: copy.nodes[1] },
  { x: 365, y: 98, width: 235, height: 64, label: copy.nodes[2] },
  { x: 385, y: 218, width: 195, height: 55, label: copy.nodes[3] },
  { x: 720, y: 98, width: 200, height: 64, label: copy.nodes[4] },
];
const connectors = ["M240 79 H300 V130 H365","M240 179 H300 V130 H365","M482 218 V162","M600 130 H720"];
const signal = "M240 79 H300 V130 H357 M600 130 H712";

export function SatQuestDiagram() {
  return <Diagram id="satquest" label={copy.label} nodes={nodes} connectors={connectors} signal={signal} caption={copy.caption} />;
}
