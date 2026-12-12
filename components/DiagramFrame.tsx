import type { Project } from "@/content/projects";
import { diagrams } from "./diagrams";
import { InView } from "./InView";

type DiagramFrameProps = { diagram: Project["diagram"] };

export function DiagramFrame({ diagram }: DiagramFrameProps) {
  const ProjectDiagram = diagrams[diagram];

  return (
    <figure className="rounded border border-line bg-haze p-6 max-[900px]:p-2">
      <InView><ProjectDiagram /></InView>
    </figure>
  );
}
