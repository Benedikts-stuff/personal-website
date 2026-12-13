import { publications, type Publication } from "./publications.ts";
import { projects, archive, type Project } from "./projects.ts";
import { RESUME_PATH } from "../config/site.ts";

/** Section of the site an entry belongs to; selects the result icon. */
export type SearchSection = "About" | "Resume" | "Publications" | "Projects";

/** One searchable item. `route` is where the result links to (often a deep link). */
export interface SearchEntry {
  title: string;
  /** Free text that is searched in addition to the title (may contain inline HTML). */
  context: string;
  route: string;
  section: SearchSection;
}

/** Index entry for a project; projects open via their id in the URL hash. */
const projectEntry = (p: Project): SearchEntry => ({
  title: p.title,
  context: p.description + " " + p.techStack.join(", "),
  route: "/projects#" + p.id,
  section: "Projects",
});

/** Index entry for a publication; publications open via their id in the URL hash. */
const publicationEntry = (p: Publication): SearchEntry => ({
  title: p.title,
  context: p.topics.join(", ") + ". " + p.summary,
  route: "/publications#" + p.id,
  section: "Publications",
});

/**
 * Everything the search popover can find: a few hand-written entries for the About page
 * and the resume, followed by all publications and projects.
 */
export const searchIndex: SearchEntry[] = [
  {
    title: "Bionic Reading",
    context:
      "About page experiment that bolds the first letters of words to guide the eye while reading.",
    route: "/",
    section: "About",
  },

  {
    title: "Robotics HiWi",
    context: "Working student job at the KIT Robotics Institute building automation pipelines.",
    route: RESUME_PATH,
    section: "Resume",
  },
  {
    title: "Fullstack Developer",
    context: "Working student job as Fullstack Developer at Lexaru GmbH.",
    route: RESUME_PATH,
    section: "Resume",
  },

  {
    title: "Research Analyst",
    context:
      "Data-driven Analysis with focus on the automotive Sector. Developed webscraping tools.",
    route: RESUME_PATH,
    section: "Resume",
  },

  ...publications.map(publicationEntry),
  ...projects.map(projectEntry),
  ...archive.map(projectEntry),
];
