<script lang="ts">
  import { RESUME_PATH as resumeLink } from "$lib/config/site";
</script>

<div
  class="container"
  style="max-width: var(--container-width); margin: 60px auto 0 auto;"
>
  <h3 style="margin: 0; font-size: 20px;">Experience & Projects</h3>
</div>

<div class="timeline-container" style="margin-top: 20px;">
  <a
    href={resumeLink}
    target="_blank"
    rel="noopener noreferrer"
    data-sveltekit-reload
    class="timeline-entry first"
  >
    <div class="timeline-header">
      <h3 class="timeline-date">April 2026 - Present</h3>
      <span class="timeline-role">Full Stack Developer @ Lexaru</span>
    </div>
    <div class="timeline-body">
      <p>
        Developing AI applications to automate workflows for authorities,
        engineering scalable architectures using Svelte, TypeScript, and Drizzle
        ORM.
      </p>
    </div>
  </a>

  <a href="/projects#melies" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">December 2026</h3>
      <span class="timeline-role"
        >Built Méliès - Live ASCII cinema from a told story</span
      >
    </div>
    <div class="timeline-body">
      <p>
        A story is filmed while it is told: a language model directs each shot,
        a streaming video model films it, and a self-trained decoder turns the
        video latents straight into a picture drawn with text characters.
      </p>

      <ul class="timeline-list">
        <li>
          Trained picasscii, a causal 3D decoder with 36M parameters that
          replaces the video VAE.
        </li>
        <li>Runs in real time at 16 FPS on a single RTX 3090.</li>
        <li>Techniques: PyTorch, WebGL2 shaders, Wan 2.1, Whisper</li>
      </ul>
    </div>
  </a>

  <a href="/projects#hackathon" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">June 2026 - July 2026</h3>
      <span class="timeline-role"
        >ML Hackathon: Sensor Data Regression @ AIMAT (KIT)</span
      >
    </div>
    <div class="timeline-body">
      <p>
        Participated in a competitive university hackathon focused on
        predicting material properties from complex, heavily distorted sensor
        data using ResNet18 (pre-trained then fine-tuned). Engineered features and trained a robust
        model under strict time constraints without using guided templates.
      </p>

      <ul class="timeline-list">
        <li>
          Achieved &gt;88% overall accuracy on the hidden test set, clearly
          outperforming the baseline.
        </li>
        <li>
          Techniques: Ensemble, TTA, image preprocessing, data augmentation
        </li>
        <li>Secured bonus placement based on model performance metrics.</li>
      </ul>
    </div>
  </a>

  <a href="/publications#ucb" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">April 2026 - August 2026</h3>
      <span class="timeline-role"
        >Seminar Paper on Regret Proofs of Multi-Armed Bandit Algorithms @ IPD
        (KIT)</span
      >
    </div>
    <div class="timeline-body">
      <p>
        Re-derived worst-case regret bounds for the Upper Confidence Bound and
        Linear Upper Confidence Bound algorithms.
      </p>
      <ul class="timeline-list">
        <li>
          Regret proof for the (Linear) Upper Confidence Bound algorithm,
          showing sub-linear regret.
        </li>
        <li>
          Empirical evaluation on the MovieLens 1M dataset using rejection
          sampling.
        </li>
        <li>Graded 1.0.</li>
      </ul>
    </div>
  </a>

  <a href="/projects#jetson-nano" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">October 2025 - March 2026</h3>
      <span class="timeline-role"
        >Hardware-efficient offline person detection w. Tiny YOLOv2 on Jetson
        Nano @ CES (KIT)</span
      >
    </div>
    <div class="timeline-body">
      <p>
        Trained, fine-tuned, and deployed Tiny YOLOv2 for offline person
        detection on a Jetson Nano.
      </p>
      <ul class="timeline-list">
        <li>Pre-trained on ImageNet.</li>
        <li>
          Fine-tuned using an ablation method with progressive unfreezing of
          layers to preserve low-level features.
        </li>
        <li>
          Optimization using int8 and float16 quantization with per-tensor
          quantization.
        </li>
        <li>Graded 1.0.</li>
      </ul>
    </div>
  </a>

  <a href="/projects#tablexai" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">October 2025 - January 2026</h3>
      <span class="timeline-role"
        >Founded TableXAI - Table extraction web application</span
      >
    </div>
    <div class="timeline-body">
      <p>
        Extract tables from images and PDFs using PaddleOCR and Mistral OCR.
      </p>
      <ul class="timeline-list">
        <li>Complete user and account management.</li>
        <li>A local extraction pipeline that can run on server CPU.</li>
        <li>Mistral OCR for more complex tasks.</li>
        <li>https://tablexai.de</li>
      </ul>
    </div>
  </a>

  <a
    href={resumeLink}
    target="_blank"
    rel="noopener noreferrer"
    data-sveltekit-reload
    class="timeline-entry"
  >
    <div class="timeline-header">
      <h3 class="timeline-date">October 2025 - Present</h3>
      <span class="timeline-role">M.Sc. Computer Science @ KIT</span>
    </div>
    <div class="timeline-body">
      <p>
        Master's degree in Computer Science with a focus on ML, data science,
        and statistics.
      </p>
    </div>
  </a>

  <a
    href={resumeLink}
    target="_blank"
    rel="noopener noreferrer"
    data-sveltekit-reload
    class="timeline-entry"
  >
    <div class="timeline-header">
      <h3 class="timeline-date">April 2025 - April 2026</h3>
      <span class="timeline-role">Research Analyst @ Horváth</span>
    </div>
    <div class="timeline-body">
      <p>Data-driven analysis with a focus on the automotive sector.</p>
      <ul class="timeline-list">
        <li>Developed automated web scraping pipelines.</li>
        <li>Built interactive dashboards for sentiment analysis.</li>
        <li>Active market analysis and research.</li>
        <li>
          First 7 month internship followed by 5 months as a working student.
        </li>
      </ul>
    </div>
  </a>

  <a href="/publications#bachelor-thesis" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">October 2024 - April 2025</h3>
      <span class="timeline-role">Bachelor's Thesis @ IPD (KIT)</span>
    </div>
    <div class="timeline-body">
      <p>
        Developed novel contextual multi-armed bandit algorithms under fixed
        budget constraints.
      </p>
      <ul class="timeline-list">
        <li>
          Integrated neural networks, Gaussian processes, and ridge regression
          into the decision-making loop.
        </li>
        <li>Graded 1.0.</li>
      </ul>
    </div>
  </a>

  <a href="/publications#sustainability" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">April 2024 - August 2024</h3>
      <span class="timeline-role"
        >Seminar Paper on Software Sustainability @ SDQ (KIT)</span
      >
    </div>
    <div class="timeline-body">
      <p>
        Review paper about impacts of software on the environment focusing on
        making software development more environmentally friendly.
      </p>
      <ul class="timeline-list">
        <li>Overview of negative impacts of software on the environment.</li>
        <li>
          Summary of frameworks for efficient software development, efficient
          cloud design, cyber-foraging, sustainable reference architectures and
          Green IT.
        </li>
        <li>Graded 1.7.</li>
      </ul>
    </div>
  </a>

  <a href="/projects#fluxio" class="timeline-entry">
    <div class="timeline-header">
      <h3 class="timeline-date">March 2023 - October 2024</h3>
      <span class="timeline-role">Assistant Researcher @ H²T Lab (KIT)</span>
    </div>
    <div class="timeline-body">
      <p>
        Co-founded and developed Fluxio, a web-based statechart editor designed
        to simplify robot programming for non-experts.
      </p>
    </div>
  </a>

  <a
    href={resumeLink}
    target="_blank"
    rel="noopener noreferrer"
    data-sveltekit-reload
    class="timeline-entry"
  >
    <div class="timeline-header">
      <h3 class="timeline-date">October 2021 - September 2025</h3>
      <span class="timeline-role">B.Sc. Computer Science @ KIT</span>
    </div>
    <div class="timeline-body">
      <p>
        Bachelor's degree in Computer Science with a focus on theory, ML, and
        math.
      </p>
    </div>
  </a>
</div>

<style>
  .timeline-container {
    position: relative;
    max-width: var(--container-width);
    margin: 20px auto;
    padding-left: 80px;
    background-color: var(--color-surface);
  }

  .timeline-container::before {
    content: "";
    position: absolute;
    left: 56px;
    top: 16px;
    bottom: 16px;
    width: 2px;
    background-color: var(--color-border);
  }

  .timeline-entry {
    display: block;
    position: relative;
    text-decoration: none;
    color: inherit;
    padding: 16px 24px;
    margin-bottom: 8px;
    border-radius: 0px;
    transition:
      background-color 0.2s ease,
      border-radius 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .timeline-entry:hover {
    background-color: var(--color-hover);
    border-radius: 16px;
  }

  .timeline-entry::before {
    content: "";
    position: absolute;
    left: -29px;
    top: 24px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: var(--color-bg);
    border: 2px solid var(--color-text);
    transition:
      transform 0.2s ease,
      background-color 0.2s ease,
      border-color 0.2s ease;
  }

  .timeline-entry:hover::before {
    background-color: var(--color-accent-soft);
    border-color: var(--color-accent-soft);
    transform: scale(1.3);
  }

  .first::before {
    width: 16px;
    height: 16px;
    left: -31px;
    background-color: #4a7c59;
    border-color: #4a7c59;
  }

  .first:hover::before {
    background-color: #4a7c59;
    border-color: #4a7c59;
  }

  .timeline-header {
    display: flex;
    flex-direction: column;
    margin-bottom: 8px;
  }

  .timeline-date {
    font-size: 0.85rem;
    font-family: monospace;
    color: var(--color-muted);
    margin: 0 0 4px 0;
  }

  .timeline-role {
    font-weight: 600;
    font-size: 1.1rem;
    color: var(--color-text);
  }

  .timeline-body p {
    font-size: 0.95rem;
    color: var(--color-muted);
    margin: 0 0 8px 0;
    line-height: 1.5;
  }

  .timeline-list {
    margin: 0;
    padding-left: 20px;
    font-size: 0.9rem;
    color: var(--color-muted);
  }

  .timeline-list li {
    margin-bottom: 4px;
  }
</style>
