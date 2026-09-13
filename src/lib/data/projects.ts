export interface Project {
  title: string;
  year: string;
  description: string;
  techStack: string[];
  externaLink?: string;
  bullets?: string[];
}
export const projects: Project[] = [
  {
    title: "Personal Portfolio: Minimalist Data-Sheet Design",
    year: "2026",
    description:
      "Engineered a highly performant, custom portfolio website from scratch using the latest Svelte 5 framework. Designed with a zero-clutter and progressive disclosure philosophy, mimicking a technical data sheet.",
    techStack: ["Svelte 5", "TypeScript", "CSS"],
    bullets: [
      "Custom search function using 3-gram Jaccard coefficient.",
      "Custom CSS Grid animations for butter-smooth accordion rendering without heavy JS libraries.",
      "Minimalist two layer design: first layer for sharp edges and precision, second layer soft with rounded corners (on hover).",
    ],
    externaLink: "https://github.com/Benedikts-stuff/personal-website",
  },
  {
    title: "ML Hackathon: Sensor Data Classification",
    year: "2026",
    description:
      "Participated in a competitive university hackathon focused on classifying complex, heavily distorted sensor data using ResNet18 (pre-trained then fine-tuned). Engineered features and trained a robust model under strict time constraints without using guided templates.",
    techStack: ["Python", "PyTorch", "Pandas", "Sensor Data", "ResNet18"],
    bullets: [
      "Achieved >88% overall accuracy on the hidden test set, clearly outperforming the baseline.",
      "Techniques: Ensemble, TTA, image preprocessing, data augmentation",
      "Secured bonus placement based on model performance metrics.",
    ],
  },
  {
    title: "Offline Video Person Detection",
    year: "2026",
    description:
      "Pre-training, fine-tuning, and deploying Tiny YOLOv2 on an NVIDIA Jetson Nano for hardware-efficient offline person detection in video streams.",
    techStack: ["PyTorch", "Jetson Nano", "ONNX", "Quantization", "ImageNet", "Fine-Tuning"],
    externaLink: "https://github.com/Benedikts-stuff/Embedded-Machine-Learning-Lab",
    bullets: [
      "Pre-training on ImageNet",
      "Fine-tuning using progressive unfreezing and an ablation study, i.e., comparing different combinations of frozen layers.",
      "Quantized to INT8 and FP16 for maximum FPS",
      "Achieved 42FPS during offline inference",
    ],
  },
  {
    title: "TableXAI - Structured Table Extraction",
    year: "2025",
    description:
      "A full-stack MVP web service to extract tables from images and PDFs. Built with a local extraction pipeline capable of running on server CPUs, complete with user and account management. Leverages Mistral OCR for complex tasks.",
    techStack: ["Vue.js", "Python", "PaddleOCR", "Mistral OCR", "PostgreSQL"],
    externaLink: "https://tablexai.de",
    bullets: [
      "Lightweight Table extraction from PDFs and images using PaddleOCR",
      "Runs on CPU - no dedicated server needed",
      "Mistral OCR for complex extractions",
    ],
  },

  {
    title: "Sourcerer - Knowledge Management",
    year: "2025",
    description:
      "A locally running tool with a web interface making web research fast and easy. During web research it lets the user save a snapshot of a selected part of a website by pressing a pre-configured keybind. The snapshot is saved into a local DB and can be managed in a web interface. An LLM summarizes the content of the web page as well as metadata (upload date, URL, time of saving). The database lets the user create tags to manage the snapshots.",
    techStack: ["Python", "Groq API", "Research"],
    externaLink: "https://github.com/Benedikts-stuff/sourcerer",
    bullets: [
      "Fast and easy web Research",
      "LLM Summary of source",
      "Local Database for management of sources",
    ],
  },
  {
    title: "Ollama Mini RAG Chat",
    year: "2025",
    description:
      "My first contact with RAG and vector databases. It runs a local ChromaDB. The user ingests PDFs into it. A locally running LLM deployed via Ollama can be asked questions based on the pdfs by simple top-k retrieval. It displays the source page of retrieved information in the chat interface.",
    techStack: ["Python", "Ollama", "RAG", "ChromaDB"],
    externaLink: "https://github.com/Benedikts-stuff/ollama-mini-rag-system-with-sources",
    bullets: [
      "Retrieval Augmented Generation",
      "Interactive Chat with source information",
      "PDF document ingestion",
    ],
  },
  {
    title: "Company Sentiment Analysis",
    year: "2025",
    description:
      "Automated scraping pipeline for Kununu and Trustpilot reviews, generating sentiment analysis using Llama-3.3-70b, BERT, and advanced word matching.",
    techStack: ["Python", "Llama-3.3-70b", "BERT", "Web Scraping"],
    externaLink: "https://github.com/Benedikts-stuff/Company_Sentiment",
  },
  {
    title: "Budgeted Contextual Multi-Armed Bandits",
    year: "2025",
    description:
      "Developed several new Contextual Bandit Algorithms with budget constraints using Neural Networks, Gaussian Processes, Linear Models and Ensembles and Benchmarked in different environments using a Facebook CTR dataset.",
    techStack: ["PyTorch", "Facebook", "Neural Networks", "Gaussian Processes", "Benchmark"],
    externaLink: "https://github.com/Benedikts-stuff/BCMAB",
  },

  {
    title: "Fluxio - A web-based statechart implementation based on the ArmarX skills framework.",
    year: "2024",
    description:
      "Fluxio serves as an easily comprehensible and user-friendly interface for visually programming H<sup>2</sup>T robots, built upon ArmarX. With Fluxio, you can create complex robot capabilities without the need for a deeper understanding of ArmarX or coding skills. Moreover, you should be able to simulate and execute the created programs on real robots.",
    techStack: ["Python", "Robotics", "ArmarX", "Statechart", "H<sup>2</sup>T"],
    externaLink: "https://git.h2t.iar.kit.edu/sw/armarx/core/fluxio",
  },
];
