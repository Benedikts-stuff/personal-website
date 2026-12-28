/**
 * Content of the "Experience & Projects" timeline on the home page.
 *
 * Pure module: safe to import from plain Node.
 */
import { RESUME_PATH } from "../config/site.ts";

/** One entry of the "Experience & Projects" timeline on the home page. */
export interface TimelineEntry {
  /** Period, e.g. "October 2025 - March 2026". */
  date: string;
  role: string;
  /** Where the entry links to: the resume or a deep link such as /projects#melies. */
  href: string;
  /** Open the link in a new tab and bypass client-side routing (used for the resume PDF). */
  external?: boolean;
  /** Marks the current position with a filled, larger dot. */
  highlight?: boolean;
  summary: string;
  bullets?: string[];
}

/** Timeline entries in display order. */
export const timeline: TimelineEntry[] = [
  {
    date: "April 2026 - Present",
    role: "Full Stack Developer @ Lexaru",
    href: RESUME_PATH,
    external: true,
    highlight: true,
    summary:
      "Developing AI applications to automate workflows for authorities, engineering scalable architectures using Svelte, TypeScript, and Drizzle ORM.",
  },
  {
    date: "December 2026",
    role: "Built growlm - A language model that grew itself",
    href: "/projects#growlm",
    summary:
      "Trained a small Python code model that starts as one layer with one attention head and decides on its own when and where to add neurons, heads or layers, logging a birth certificate for every unit it adds.",
    bullets: [
      "Grew from 1 to 22 layers over 4.8B tokens on a single RTX 3090, with 4,079 logged births.",
      "Honest result: a fixed-shape model of the same size reached the same loss with about a sixth of the compute.",
      "Techniques: PyTorch, function-preserving growth, TINY, Thompson sampling",
    ],
  },
  {
    date: "December 2026",
    role: "Released NemoChonk-Nano-95B for one 24 GB GPU",
    href: "/projects#nemochonk",
    summary:
      "Compressed a 95B-parameter mixture-of-experts model so the whole model, 128k context and multi-token prediction fit on a single RTX 3090.",
    bullets: [
      "One 20.7 GiB GGUF file at about 140 tokens per second, up to 512k context with experts in RAM.",
      "94% of the full model's HumanEval+ score in 42% of the memory.",
      "Techniques: expert pruning (REAP), 2-bit quantization, llama.cpp",
    ],
  },
  {
    date: "December 2026",
    role: "Built Méliès - Live ASCII cinema from a told story",
    href: "/projects#melies",
    summary:
      "A story is filmed while it is told: a language model directs each shot, a streaming video model films it, and a self-trained decoder turns the video latents straight into a picture drawn with text characters.",
    bullets: [
      "Trained picasscii, a causal 3D decoder with 36M parameters that replaces the video VAE.",
      "Runs in real time at 16 FPS on a single RTX 3090.",
      "Techniques: PyTorch, WebGL2 shaders, Wan 2.1, Whisper",
    ],
  },
  {
    date: "December 2026",
    role: "Released APEX - 3D motorcycle hotlaps in the browser",
    href: "/projects#apex",
    summary:
      "Built a free browser-based 3D motorcycle racing game (300+ players) with nine bikes, server-verified ghost leaderboards, online lobbies and real Bavarian mountain roads reconstructed from DGM1 elevation data.",
    bullets: [
      "Real Kesselberg (4.5 km) and Oberjoch (5.2 km) passes alongside six circuits, ~33 MB initial load with no install or account.",
      "Per-tyre grip physics, procedural Web Audio engine synthesis, 4-player lobbies and AI riders.",
      "Techniques: Three.js, WebGL, Web Audio, multiplayer networking, GIS terrain",
    ],
  },
  {
    date: "June 2026 - July 2026",
    role: "ML Hackathon: Sensor Data Regression @ AIMAT (KIT)",
    href: "/projects#hackathon",
    summary:
      "Participated in a competitive university hackathon focused on predicting material properties from complex, heavily distorted sensor data using ResNet18 (pre-trained then fine-tuned). Engineered features and trained a robust model under strict time constraints without using guided templates.",
    bullets: [
      "Achieved >88% overall accuracy on the hidden test set, clearly outperforming the baseline.",
      "Techniques: Ensemble, TTA, image preprocessing, data augmentation",
      "Secured bonus placement based on model performance metrics.",
    ],
  },
  {
    date: "April 2026 - August 2026",
    role: "Seminar Paper on Regret Proofs of Multi-Armed Bandit Algorithms @ IPD (KIT)",
    href: "/publications#ucb",
    summary:
      "Re-derived worst-case regret bounds for the Upper Confidence Bound and Linear Upper Confidence Bound algorithms.",
    bullets: [
      "Regret proof for the (Linear) Upper Confidence Bound algorithm, showing sub-linear regret.",
      "Empirical evaluation on the MovieLens 1M dataset using rejection sampling.",
      "Graded 1.0.",
    ],
  },
  {
    date: "October 2025 - March 2026",
    role: "Hardware-efficient offline person detection w. Tiny YOLOv2 on Jetson Nano @ CES (KIT)",
    href: "/projects#jetson-nano",
    summary:
      "Trained, fine-tuned, and deployed Tiny YOLOv2 for offline person detection on a Jetson Nano.",
    bullets: [
      "Pre-trained on ImageNet.",
      "Fine-tuned using an ablation method with progressive unfreezing of layers to preserve low-level features.",
      "Optimization using int8 and float16 quantization with per-tensor quantization.",
      "Graded 1.0.",
    ],
  },
  {
    date: "October 2025 - January 2026",
    role: "Founded TableXAI - Table extraction web application",
    href: "/projects#tablexai",
    summary: "Extract tables from images and PDFs using PaddleOCR and Mistral OCR.",
    bullets: [
      "Complete user and account management.",
      "A local extraction pipeline that can run on server CPU.",
      "Mistral OCR for more complex tasks.",
      "https://tablexai.de",
    ],
  },
  {
    date: "October 2025 - Present",
    role: "M.Sc. Computer Science @ KIT",
    href: RESUME_PATH,
    external: true,
    summary:
      "Master's degree in Computer Science with a focus on ML, data science, and statistics.",
  },
  {
    date: "April 2025 - April 2026",
    role: "Research Analyst @ Horváth",
    href: RESUME_PATH,
    external: true,
    summary: "Data-driven analysis with a focus on the automotive sector.",
    bullets: [
      "Developed automated web scraping pipelines.",
      "Built interactive dashboards for sentiment analysis.",
      "Active market analysis and research.",
      "A 7-month internship followed by 5 months as a working student.",
    ],
  },
  {
    date: "October 2024 - April 2025",
    role: "Bachelor's Thesis @ IPD (KIT)",
    href: "/publications#bachelor-thesis",
    summary:
      "Developed novel contextual multi-armed bandit algorithms under fixed budget constraints.",
    bullets: [
      "Integrated neural networks, Gaussian processes, and ridge regression into the decision-making loop.",
      "Graded 1.0.",
    ],
  },
  {
    date: "April 2024 - August 2024",
    role: "Seminar Paper on Software Sustainability @ SDQ (KIT)",
    href: "/publications#sustainability",
    summary:
      "Review paper about impacts of software on the environment focusing on making software development more environmentally friendly.",
    bullets: [
      "Overview of negative impacts of software on the environment.",
      "Summary of frameworks for efficient software development, efficient cloud design, cyber-foraging, sustainable reference architectures and Green IT.",
      "Graded 1.7.",
    ],
  },
  {
    date: "March 2023 - October 2024",
    role: "Assistant Researcher @ H²T Lab (KIT)",
    href: "/projects#fluxio",
    summary:
      "Co-founded and developed Fluxio, a web-based statechart editor designed to simplify robot programming for non-experts.",
  },
  {
    date: "October 2021 - September 2025",
    role: "B.Sc. Computer Science @ KIT",
    href: RESUME_PATH,
    external: true,
    summary:
      "Bachelor's degree in Computer Science with a focus on theory, ML, and math.",
  },
];
