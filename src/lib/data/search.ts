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
    route: "/resume",
    section: "Resume",
  },

  {
    title: "Bachelor Arbeit: Budgeted Contextual Multi-Armed Bandits",
    context:
      "Analysis of existing bandit algorithms, creating of new algorithms using ML, and empirical evaluation.",
    route: "/publications",
    section: "Publications",
  },

  {
    title: "Fullstack devloper",
    context: "Fullstack Developer using at Lexaru GmbH",
    route: "/resume",
    section: "Resume",
  },

  {
    title: "Person detection - TinYolo V2",
    context: "Offline person detection using TinyYolo V2 running on a Jetson Nano",
    route: "/projects",
    section: "Projects",
  },
];
