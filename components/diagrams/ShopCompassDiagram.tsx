import { diagramCopy } from "@/content/diagrams";
import { Diagram } from "./parts";

const copy = diagramCopy["shopcompass"];
const nodes = [
  { x: 40, y: 85, width: 220, height: 64, label: copy.nodes[0] },
  { x: 370, y: 85, width: 220, height: 64, label: copy.nodes[1] },
  { x: 700, y: 85, width: 220, height: 64, label: copy.nodes[2] },
  { x: 370, y: 207, width: 220, height: 64, label: copy.nodes[3] },
];
const connectors = ["M260 117 H370","M590 117 H700","M480 149 V207"];
const signal = "M260 117 H362 M480 149 V199";

export function ShopCompassDiagram() {
  return <Diagram id="shopcompass" label={copy.label} nodes={nodes} connectors={connectors} signal={signal} caption={copy.caption} />;
}
