import type { Project } from "@/content/projects";
import type { ComponentType } from "react";
import { SatQuestDiagram } from "./SatQuestDiagram";
import { AgentLoopDiagram } from "./AgentLoopDiagram";
import { InvoiceProofDiagram } from "./InvoiceProofDiagram";
import { ShopCompassDiagram } from "./ShopCompassDiagram";

export const diagrams: Record<Project["diagram"], ComponentType> = {
  "satquest": SatQuestDiagram,
  "agent-loop": AgentLoopDiagram,
  "invoiceproof": InvoiceProofDiagram,
  "shopcompass": ShopCompassDiagram,
};
