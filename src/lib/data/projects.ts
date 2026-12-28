/**
 * Projects shown on /projects. Figures and extra links live in project-media.ts,
 * so this module stays free of asset imports and runs in plain Node.
 */
export interface Project {
  /** Element id and URL hash, e.g. /projects#melies. */
  id: string;
  title: string;
  year: string;
  /** Description paragraph; may contain inline HTML. */
  description: string;
  /** Shown as pills; may contain inline HTML (e.g. H<sup>2</sup>T). */
  techStack: string[];
  /** Target of the "View Project" link. */
  externalLink?: string;
  bullets?: string[];
  /** Short key figure in the header row, e.g. "140 tok/s on one GPU". */
  keyFigure?: string;
}

/** "Selected Projects", in display order. */
export const projects: Project[] = [
  {
    id: "growlm",
    keyFigure: "1 → 22 layers · 4,079 births",
    title: "growlm: A Language Model That Grew Itself",
    year: "2026",
    description:
      "Trained a small Python code model that designs its own architecture. It starts as one layer with one attention head and 16 neurons and decides during training when and where to add neurons, heads or whole layers, writing a birth certificate for every unit it adds. An interactive page lets you scrub through the whole run and read every decision. Then I tested it honestly against a fixed-shape model of the same size: the fixed shape won.",
    techStack: ["PyTorch", "Transformer", "Neural Architecture Growth", "TypeScript", "Canvas"],
    externalLink: "https://growlm.vercel.app",
    bullets: [
      "Grew from 1 to 22 layers and 25M to 87M parameters over 4.8B tokens on a single RTX 3090, with 4,079 logged births.",
      "Function-preserving growth: every new unit starts with zero output weights, so adding one never changes what the model already outputs.",
      "Growth decisions from TINY bottleneck scores against a shuffled-data noise floor and a Thompson-sampling bandit; batch size and context length also adapt during training.",
      "Result: the fixed 18-layer baseline reached the grown model's final loss with about a sixth of the compute (RepoBench exact match 15.6% vs 13.1%).",
    ],
  },
  {
    id: "nemochonk",
    keyFigure: "95B on one GPU · 140 tok/s",
    title: "NemoChonk-Nano-95B on One 24 GB GPU",
    year: "2026",
    description:
      "Compressed a 95B-parameter mixture-of-experts model so the whole model, 128k context and multi-token prediction fit on a single RTX 3090: one 20.7 GiB GGUF file running at about 140 tokens per second, and up to 512k context with experts cached from system RAM.",
    techStack: ["llama.cpp", "GGUF", "Quantization", "Expert Pruning", "MoE", "Hugging Face"],
    externalLink: "https://huggingface.co/BNENGL/NemoChonk-Nano-95B-A7B-24GB-GGUF",
    bullets: [
      "Pruned 512 to 384 routed experts per layer with a REAP variant calibrated on ~375k tokens of code and chat, then quantized the experts to 2 bits with an importance matrix.",
      "Compared five builds of exactly the same size: only light pruning kept the model writing working code, and KL divergence did not predict which build works.",
      "HumanEval+ 0.841 and MBPP+ 0.738, against 0.896 and 0.804 for the full model at 53 GB.",
      "Needle-in-a-haystack retrieval passes at 512k context on one GPU.",
    ],
  },
  {
    id: "melies",
    keyFigure: "real-time · 16 FPS",
    title: "Méliès: Live ASCII Cinema from a Told Story",
    year: "2026",
    description:
      "Built a live cinema that films a story while it is told. Speech is transcribed by Whisper, a language model directs each shot, a streaming video model (LongLive on Wan 2.1) films it, and picasscii, a decoder I trained for this project, turns the video latents straight into the layers a WebGL2 stage draws with text characters. The whole picture runs in real time on a single RTX 3090.",
    techStack: ["PyTorch", "WebGL2", "TypeScript", "Wan 2.1", "LongLive", "Whisper", "Claude API"],
    externalLink: "https://melies-orcin.vercel.app",
    bullets: [
      "Trained picasscii, a causal 3D convolutional decoder with 36M parameters that replaces the video VAE and predicts tone, contours, depth, color, figure matte and glow instead of pixels.",
      "Built a teacher pipeline from Depth Anything V2, UperNet and BiRefNet to label 2,865 generated scenes; figure matte IoU of 0.84 on held-out scenes.",
      "Wrote the stage from scratch as a WebGL2 shader: 208 × 120 character cells with depth, drawn at 16 FPS.",
      "The showcase plays Franz Kafka's “Heimkehr”, recorded passage by passage.",
    ],
  },
  {
    id: "apex",
    keyFigure: "300+ players · 9 bikes · 8 tracks",
    title: "APEX: 3D Motorcycle Hotlaps in the Browser",
    year: "2026",
    description:
      "Built and shipped a free 3D motorcycle racing game that runs straight in the browser with no install or account (~33 MB initial load, 300+ players). Nine bikes with per-tyre grip limits, rider weight transfer and live-synthesized engine audio, raced across eight tracks – including the real Kesselberg (4.5 km) and Oberjoch (5.2 km) mountain passes reconstructed from OpenStreetMap and 1 m Bavarian elevation data (DGM1).",
    techStack: [
      "Three.js",
      "JavaScript",
      "WebGL",
      "Web Audio",
      "Physics",
      "Multiplayer",
      "DGM1 Terrain",
    ],
    externalLink: "https://apex-moto.online",
    bullets: [
      "Lean-angle and per-tyre grip physics with trail-braking, rider hang-off, wet-weather grip and wheel spray, lowsides/highsides and configurable electronics (TC, cornering ABS, wheelie control).",
      "Server-verified online leaderboards with downloadable ghosts, weekly challenges, 4-player online lobbies and 3–9 AI opponents running on the same physics model.",
      "Procedural Web Audio engine synthesis per cylinder layout (inline-four, V4, two-stroke GP, twin, boxer, single) with adaptive resolution scaling down to weak laptops.",
    ],
  },
  {
    id: "portfolio",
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
    externalLink: "https://github.com/Benedikts-stuff/personal-website",
  },
  {
    id: "hackathon",
    title: "ML Hackathon: Sensor Data Regression",
    year: "2026",
    description:
      "Competed in the ML4NAT university hackathon on a regression task: predicting two coupled material properties (amplitude A &#8712; [0,10], phase P &#8712; [-3,3]) from 512×512 colored diffractogram images. The signal is implicitly encoded in the position, thickness, and color of concentric rings, and the core challenge was a severe distribution shift – clean training data versus basement images corrupted by unknown, stacked distortions from older measurement devices.",
    techStack: [
      "Python",
      "PyTorch",
      "Computer Vision",
      "Pandas",
      "Sensor Data",
      "ResNet18",
      "Ensemble",
      "EfficientNet-B1",
      "Test-Time Augmentation",
    ],
    bullets: [
      "Built a custom preprocessing pipeline: centroid-based centering via affine transforms, linear background gradient removal via least-squares plane fitting, and inpainting of dead pixel columns using neighbor interpolation.",
      "Augmented training with artifact-like corruptions (vertical stripe dropout, brightness gradients, blur, geometric transforms) to approximate the unseen basement distortions.",
      "Ensembled ResNet18 and EfficientNet-B1 backbones; applied 8-fold test-time augmentation (4 rotations × horizontal flip) with prediction clipping to valid (A, P) ranges.",
      "Achieved >88% overall accuracy on the hidden test set, clearly outperforming the baseline.",
      "Secured bonus placement based on model performance metrics.",
    ],
  },
  {
    id: "jetson-nano",
    title: "Hardware-Efficient Person Detection on Jetson Nano",
    year: "2026",
    description:
      "Optimized and deployed Tiny YOLOv2 for real-time person detection on an NVIDIA Jetson Nano, starting from a 20-class generalist and ending in a pruned 1-class specialist that runs 4.5x faster on the Nano's GPU. The project was a full embedded-ML pipeline: fine-tuning, structured pruning, quantization, and ONNX/TensorRT deployment – with an explicit speed/accuracy trade-off at every stage.",
    techStack: [
      "PyTorch",
      "Tiny YOLOv2",
      "TensorRT",
      "Pruning",
      "Transfer Learning",
      "Jetson Nano",
      "ONNX",
      "Quantization",
    ],
    externalLink: "https://github.com/Benedikts-stuff/jetson-nano-person-detection",
    bullets: [
      "Fine-tuned the pre-trained VOC backbone to person-only using differential learning rates (backbone 1e-6 to prevent catastrophic forgetting, detection head 1e-4) – outperforming head-only training in an ablation study.",
      "Built a custom augmentation pipeline (bbox-safe crops, horizontal flips, photometric jitter, Gaussian noise) to counteract the small dataset and emulate low-cost Jetson camera sensors.",
      "Applied iterative L1-structured pruning from 10–80 % sparsity; identified the “accuracy cliff” at 40 % and selected it as the optimal trade-off (60 MB to 22 MB).",
      "Pruning + ONNX Runtime cut GPU latency on the Jetson Nano from 94 ms to 21 ms per image (4.5x, ~48 FPS, measured in the repo); a TensorRT FP16 engine of the same model reached 12 ms (≈83 FPS) in the final presentation.",
    ],
  },
  {
    id: "tablexai",
    title: "TableXAI - Structured Table Extraction",
    year: "2025",
    description:
      "A full-stack MVP web service to extract tables from images and PDFs. Built with a local extraction pipeline capable of running on server CPUs, complete with user and account management. Leverages Mistral OCR for complex tasks.",
    techStack: ["Vue.js", "Python", "PaddleOCR", "Mistral OCR", "PostgreSQL"],
    externalLink: "https://tablexai.de",
    bullets: [
      "Lightweight Table extraction from PDFs and images using PaddleOCR",
      "Consists of three pipeline steps: 1. Table recognition 2. Table structure recognition 3. OCR",

      "Runs on CPU - no dedicated server needed",
      "Mistral OCR for complex extractions",
    ],
  },

  {
    id: "fluxio",
    title:
      "Co-founded and developed Fluxio - A web-based statechart editor for the ArmarX skill framework.",
    year: "2024",
    description:
      "Fluxio serves as an easily comprehensible and user-friendly interface for visually programming H<sup>2</sup>T robots, built upon ArmarX. With Fluxio, you can create complex robot capabilities without the need for a deeper understanding of ArmarX or coding skills. A skill is an action the robot can execute. These actions can then be orchestrated to create new actions, using Fluxio. This enables the execution of complex robots behaviors without writing code. Continued by the lab after my time there.",
    techStack: ["Python", "C++", "Robotics", "ArmarX", "Statechart", "H<sup>2</sup>T"],
    externalLink: "https://git.h2t.iar.kit.edu/sw/armarx/core/fluxio",
  },
];

/** "More Projects", in display order. */
export const archive: Project[] = [
  {
    id: "sourcerer",
    title: "Sourcerer - Knowledge Management",
    year: "2025",
    description:
      "A locally running tool with a web interface making web research fast and easy. During web research it lets the user save a snapshot of a selected part of a website by pressing a pre-configured keybind. The snapshot is saved into a local DB and can be managed in a web interface. An LLM summarizes the content of the web page as well as metadata (upload date, URL, time of saving). The database lets the user create tags to manage the snapshots.",
    techStack: ["Python", "Groq API", "Research"],
    externalLink: "https://github.com/Benedikts-stuff/sourcerer",
    bullets: [
      "Fast and easy web Research",
      "LLM Summary of source",
      "Local Database for management of sources",
    ],
  },
  {
    id: "rag-chat",
    title: "Ollama Mini RAG Chat",
    year: "2025",
    description:
      "My first contact with RAG and vector databases. It runs a local ChromaDB. The user ingests PDFs into it. A locally running LLM deployed via Ollama can be asked questions based on the pdfs by simple top-k retrieval. It displays the source page of retrieved information in the chat interface.",
    techStack: ["Python", "Ollama", "RAG", "ChromaDB"],
    externalLink: "https://github.com/Benedikts-stuff/ollama-mini-rag-system-with-sources",
    bullets: [
      "Retrieval Augmented Generation",
      "Interactive Chat with source information",
      "PDF document ingestion",
    ],
  },
  {
    id: "sentiment-analysis",
    title: "Company Sentiment Analysis",
    year: "2025",
    description:
      "Automated scraping pipeline for Kununu and Trustpilot reviews, generating sentiment analysis using Llama-3.3-70b, BERT, and advanced word matching.",
    techStack: ["Python", "Llama-3.3-70b", "BERT", "Web Scraping"],
  },
];
