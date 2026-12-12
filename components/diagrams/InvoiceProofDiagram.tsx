import { diagramCopy } from "@/content/diagrams";
import { Diagram } from "./parts";

const copy = diagramCopy["invoiceproof"];
const nodes = [
  { x: 20, y: 128, width: 152, height: 64, label: copy.nodes[0] },
  { x: 212, y: 128, width: 152, height: 64, label: copy.nodes[1] },
  { x: 404, y: 128, width: 152, height: 64, label: copy.nodes[2] },
  { x: 596, y: 128, width: 152, height: 64, label: copy.nodes[3] },
  { x: 788, y: 128, width: 152, height: 64, label: copy.nodes[4] },
];
const connectors = ["M172 160 H212","M364 160 H404","M556 160 H596","M748 160 H788"];
const signal = "M172 160 H204 M364 160 H396 M556 160 H588 M748 160 H780";

export function InvoiceProofDiagram() {
  return <Diagram id="invoiceproof" label={copy.label} nodes={nodes} connectors={connectors} signal={signal} />;
}
