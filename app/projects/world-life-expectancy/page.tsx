import { ProjectCaseStudy } from "../../components/ProjectCaseStudy";
import { projectBySlug } from "../../data/projects";
export default function Page() { return <ProjectCaseStudy project={projectBySlug("world-life-expectancy")} />; }
