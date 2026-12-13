/** Theses and seminar papers shown on /publications. */
export interface Publication {
  /** Element id and URL hash, e.g. /publications#ucb. */
  id: string;
  title: string;
  year: string;
  /** Short facts shown as bullets, e.g. the type of paper and its grade. */
  info: string[];
  /** Abstract; may contain inline HTML. */
  summary: string;
  /** Shown as pills (plain text). */
  topics: string[];
  /** Target of the "Read Full Paper" link, usually a PDF in static/. */
  externalLink: string;
}

/** Publications in display order. */
export const publications: Publication[] = [
  {
    id: "ucb",
    title: "UCB Algorithms: Regret Analysis and Application",
    year: "2026",
    info: ["Seminar Paper | Graded: 1.0"],
    summary:
      "Sequential decision-making under uncertainty requires balancing exploration and exploitation. The multi-armed bandit framework formalizes this dilemma, while contextual bandits extend it to incorporate side information. In this work, we analyze the upper confidence bound (UCB) and linear UCB (LinUCB) algorithms, which navigate this trade-off using the principle of optimism in the face of uncertainty. We provide a rigorous theoretical exposition, re-deriving finite-time bounds that establish sub-linear regret guarantees for both algorithms. To complement our theoretical findings, we conduct a comparative empirical evaluation using synthetic data and the MovieLens 1M dataset. Results highlight the severe impact of model misspecification and the curse of dimensionality.",

    topics: ["MAB", "UCB", "LinUCB", "Regret Proofs"],
    externalLink: "/MAB_Seminar.pdf",
  },
  {
    id: "bachelor-thesis",
    title: "Leveraging Context Information in Budgeted Multi-Armed Bandits",
    year: "2025",
    info: ["Bachelor Thesis | Graded: 1.0"],
    summary:
      "This thesis investigates the Budgeted Contextual Multi-Armed Bandit (BCMAB) problem, where a decision-maker selects one of <strong>N</strong>  arms in each round <strong>t</strong>, receiving both a stochastic reward and an associated cost. The reward and cost distributions depend on contextual information <strong>x<sub>t</sub></strong>, which is revealed at the beginning of each round. The objective is to maximize rewards while adhering to a predefined budget, requiring an efficient trade-off between cost and reward in the decision-making process. While existing research primarily addresses either contextual bandit algorithms or budgeted bandit frameworks in isolation, their combination remains under-explored. In this thesis, we propose novel algorithms that integrate both aspects by extending established approaches from Contextual and Budgeted Multi-Armed Bandits. These algorithms are systematically evaluated across diverse environments, focusing on cumulative regret and variance as the primary performance metrics. Furthermore, we analyze their behavior under varying conditions, provide empirical insights into and hypotheses about their performance, and outline potential strategies for mitigating their limitations.",
    topics: [
      "MAB",
      "Neural Networks",
      "Gaussian Processes",
      "Exp4",
      "PyTorch",
      "Empirical Analysis",
      "Benchmark",
      "Facebook",
    ],
    externalLink: "/BachelorArbeit.pdf",
  },
  {
    id: "sustainability",
    title:
      "Blueprints for Sustainability: A Software Architecture Viewpoint on Building Sustainable Systems",
    year: "2024",
    info: ["Seminar Paper | Graded: 1.7"],
    summary:
      "This paper explores software sustainability from an architectural perspective. In today’s digital era, we face the significant challenge of developing technologies that are not only effective and resource-efficient, but also sustainable and future-proof. However, we frequently encounter applications and architectures that fail to meet the demands of sustainability and the needs of future generations. This issue raises questions that go far beyond the mere technological advancement of software, touching on ecological, social, individual, and economic aspects. This seminar paper aims to explore the key factors contributing to the lack of sustainability in current technological solutions and introduces solution approaches found in the literature, from an architectural perspective. Additionally, it provides an introduction to Green IT, explaining its focus areas and presenting approaches to increasing sustainability in IT. Through this exploration, the paper seeks to highlight the importance of sustainable practices in technology development and offer practical strategies from the literature for achieving this goal.",
    topics: ["Sustainability", "Green IT", "Technical Debt", "Software Architecture"],
    externalLink: "/software_sustainability.pdf",
  },
];
