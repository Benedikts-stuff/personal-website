import { publications } from "./publications.ts";
import { projects, archive } from "./projects.ts";
import { RESUME_PATH } from "../config/site.ts";

export interface SearchEntry {
  title: string;
  context: string;
  route: string;
  section: string;
}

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

  ...publications.map((p) => ({
    title: p.title,
    context: p.topics.join(", ") + ". " + p.summary,
    route: "/publications#" + p.id,
    section: "Publications",
  })),

  ...projects.map((p) => ({
    title: p.title,
    context: p.description + " " + p.techStack.join(", "),
    route: "/projects#" + p.id,
    section: "Projects",
  })),

  ...archive.map((p) => ({
    title: p.title,
    context: p.description + " " + p.techStack.join(", "),
    route: "/projects#" + p.id,
    section: "Projects",
  })),
];
