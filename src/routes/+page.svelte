<script lang="ts">
  import profilePic from "$lib/assets/penguin_02.png";
  import pixelArt from "$lib/assets/pixel_art_large.png";
  import Timeline from "../components/Timeline.svelte";
  import MdiEmailArrowRight from "~icons/mdi/email-arrow-right";
  import MdiFileDownload from "~icons/mdi/file-download";
  import MdiLinkedin from "~icons/mdi/linkedin";
  import MdiGithubBox from "~icons/mdi/github-box";
  import MdiLanguagePython from "~icons/mdi/language-python";
  import MdiLanguageJava from "~icons/mdi/language-java";
  import MdiLanguageTypescript from "~icons/mdi/language-typescript";
  import MdiLanguageHaskell from "~icons/mdi/language-haskell";
  import MdiCplusplus from "~icons/simple-icons/cplusplus";
  import MdiVuejs from "~icons/mdi/vuejs";
  import VscodeIconsFileTypeSvelte from "~icons/vscode-icons/file-type-svelte";
  import DeviconPostgresql from "~icons/devicon/postgresql";
  import DeviconMongodb from "~icons/devicon/mongodb";
  import LogosChroma from "~icons/logos/chroma";
  import VscodeIconsFileTypeLightDrizzleOrm from "~icons/vscode-icons/file-type-light-drizzle-orm";
  import MaterialIconThemePytorch from "~icons/material-icon-theme/pytorch";
  import LineiconsPaddle from "~icons/lineicons/paddle";
  import IconParkOutlineSafeRetrieval from "~icons/icon-park-outline/safe-retrieval";
  import DeviconTensorflow from "~icons/devicon/tensorflow";
  import GriddyIconsLinux from "~icons/griddy-icons/linux";
  import GravityUiLogoMacos from "~icons/gravity-ui/logo-macos";
  import SelfhstWindowsRetro from "~icons/selfhst/windows-retro";
  import LogosDockerIcon from "~icons/logos/docker-icon";
  import MaterialSymbolsKeyboardDoubleArrowUp from "~icons/material-symbols/keyboard-double-arrow-up";
  import MdiLightbulbOff from "~icons/mdi/lightbulb-off";
  import MdiLightbulbOn from "~icons/mdi/lightbulb-on";

  const aboutMeText: string = `Hi, I'm Benedikt Engel. I'm currently pursuing my Master's degree in Computer Science at the <span class="tooltip">Karlsruhe Institute of Technology <span class="tooltiptext">Top-tier technical university in Germany: <a href="https://www.kit.edu/" style="text-decoration: underline; color: inherit;">kit.edu</a></span></span>, with a strong focus on Machine Learning, Data Science, and Robotics. 

I thrive at the intersection of applied AI and software engineering. Working alongside my studies as a <span class="tooltip">working student<span class="tooltiptext">A working student is a student who, in addition to their full-time studies at a university, is employed by a company on a more-than-marginal basis.</span></span>, my journey has taken me from developing robotics software at our <span class="tooltip">Robotics Institute <span class="tooltiptext"><a href="https://h2t.iar.kit.edu/" style="text-decoration: underline; color: inherit;">High Performance Humanoid Technologies Lab (H²T)</a></span></span>, to building automated data pipelines as a Research Analyst at <span class="tooltip">Horváth & Partners<span class="tooltiptext">Top-tier German Management Consulting: <a href="https://www.horvath-partners.com/de/" style="text-decoration: underline; color: inherit;">Horváth</a></span></span>, to my current role engineering scalable, AI-driven applications as a Full-Stack Developer at <span class="tooltip">Lexaru<span class="tooltiptext">Successful Legal-Tech Start-Up: <a href="https://www.lexaru.de/" style="text-decoration: underline; color: inherit;">Lexaru</a></span></span>. 


Whether I'm researching contextual multi-armed bandits, launching entrepreneurial side-projects like TableXAI, or designing fluid web architectures, I love building things.  Let's make it happen! <br><br> 
I am always open to exchanging ideas. If you would like to discuss something, please don't hesitate to reach out!`;

  const email = "benedikt.engel31415@gmail.com";
  let linkText = $state("benedikt.engel31415@gmail.com");

  let currentPic = $state(profilePic);

  let isDark = $state(
    typeof document !== "undefined" &&
      document.documentElement.dataset.theme === "dark",
  );

  function toggleTheme() {
    isDark = !isDark;
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  function alterPic() {
    if (currentPic === profilePic) {
      currentPic = pixelArt;
      return;
    }
    currentPic = profilePic;
  }

  function bionic(text: string): string {
    return text.replace(/(<[^>]+>)|(\p{L}+)/gu, (match, tag, word) => {
      if (tag) return tag;

      if (word) {
        const n =
          word.length <= 2
            ? 0
            : word.length <= 3
              ? 1
              : Math.round(word.length / 2);

        if (n === 0) return word;

        return `<strong>${word.slice(0, n)}</strong>${word.slice(n)}`;
      }

      return match;
    });
  }

  let bionify: boolean = $state(false);
  const aboutHtml = $derived(bionify ? bionic(aboutMeText) : aboutMeText);

  function copyButton() {
    navigator.clipboard.writeText(email);

    linkText = "E-Mail Copied!";

    setTimeout(() => {
      linkText = `benedikt.engel31415@gmail.com`;
    }, 2000);
  }
</script>

<main style="margin-top: 20px;">
  <div class="container hero-grid">
    <div class="hero-left">
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="darkmode-btn toggle-bulb" onclick={toggleTheme}>
        {#if isDark}
          <MdiLightbulbOn style="color: var(--color-accent);" />
        {:else}
          <MdiLightbulbOff />
        {/if}
      </div>
      <div class="profile-pic-wrapper">
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <img
          src={currentPic}
          onclick={alterPic}
          alt="Benedikt Engel"
          style="width: 180px; height: 180px; border-radius: 50%;"
          class="profilePic"
        />
      </div>
    </div>
    <div class="hero-right">
      <div class="about-header">
        <div class="about-title">About me</div>
        <label class="bionic-toggle" title="Toggle Bionic Reading">
          <span class="toggle-label">
            {#if bionify}
              {@html bionic("Bionic")}
            {:else}
              Bionic
            {/if}
          </span>
          <input type="checkbox" bind:checked={bionify} />
          <span class="slider"></span>
        </label>
      </div>
      <p class="about-text">
        {@html aboutHtml}
      </p>
    </div>
  </div>
  <div
    class="container footer-container"
    style=" margin-top: 10px; padding-bottom: 5px; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);"
  >
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      onclick={copyButton}
      class="footer-item email-btn action-btn"
      title="Click to copy"
    >
      <MdiEmailArrowRight style="margin-right: 8px;" /><span>{linkText}</span>
    </div>

    <div class="footer-item resume-btn">
      <a href="/Benedikt_Engel_Resume.pdf" download class="action-btn">
        <MdiFileDownload style="margin-right: 8px;" /> Resume
      </a>
    </div>

    <div class="footer-item github-btn">
      <a
        href="https://github.com/Benedikts-stuff"
        target="_blank"
        rel="noopener noreferrer"
        data-sveltekit-reload
        class="action-btn"
      >
        <MdiGithubBox
          style="margin-right: 8px; color: var(--color-text);"
        />GitHub
      </a>
    </div>

    <div class="footer-item linkedin-btn">
      <a
        href="https://www.linkedin.com/in/benedikt-engel-kit/"
        target="_blank"
        rel="noopener noreferrer"
        data-sveltekit-reload
        class="action-btn"
      >
        <MdiLinkedin style="margin-right: 8px; color: #0077B5" />LinkedIn
      </a>
    </div>
  </div>

  <div class="container skills-container">
    <div class="skill-column">
      <h4 class="skill-header">Languages</h4>
      <ul class="skill-list">
        <li
          class="list-item tooltip"
          style="cursor: help; border-bottom: none;"
        >
          <span class="skill-icon" style="color: #306998;"
            ><MdiLanguagePython /></span
          >Python
          <span class="tooltiptext"
            >Used in: TableXAI, Sourcerer, RAG Chat, Sentiment Analysis, Fluxio,
            Tiny YoloV2</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon" style="color: #3178C6;"
            ><MdiLanguageTypescript /></span
          >Typescript
          <span class="tooltiptext">Used in: Full Stack Developer @ Lexaru</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon" style="color: #004482;"
            ><MdiCplusplus /></span
          >C++
          <span class="tooltiptext">Used in: B.Sc. Computer Science @ KIT</span>
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><MdiLanguageJava /></span>Java
          <span class="tooltiptext">Used in: B.Sc. Computer Science @ KIT</span>
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><MdiLanguageHaskell /></span>Haskell
          <span class="tooltiptext">Used in: B.Sc. Computer Science @ KIT</span>
        </li>
      </ul>
    </div>

    <div class="skill-column">
      <h4 class="skill-header">Frontend</h4>
      <ul class="skill-list">
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><VscodeIconsFileTypeSvelte /></span>Svelte
          <span class="tooltiptext">Used in: Full Stack Developer @ Lexaru</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon" style="color: #41B883;"><MdiVuejs /></span
          >Vue.js
          <span class="tooltiptext">Used in: TableXAI MVP Web Service</span>
        </li>
      </ul>
    </div>

    <div class="skill-column">
      <h4 class="skill-header">Backend & DB</h4>
      <ul class="skill-list">
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><DeviconPostgresql /></span>PostgreSQL
          <span class="tooltiptext">Used in: TableXAI Account Management</span>
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><DeviconMongodb /></span>MongoDB
          <span class="tooltiptext">Used in: Various Web Projects</span>
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><VscodeIconsFileTypeLightDrizzleOrm /></span
          >Drizzle ORM
          <span class="tooltiptext">Used in: Full Stack Developer @ Lexaru</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><LogosChroma /></span>Chroma DB
          <span class="tooltiptext"
            >Used in: Ollama Mini RAG Chat Vector Storage</span
          >
        </li>
      </ul>
    </div>

    <div class="skill-column">
      <h4 class="skill-header">ML & Data</h4>
      <ul class="skill-list">
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><MaterialIconThemePytorch /></span>PyTorch
          <span class="tooltiptext"
            >Used in: Tiny YoloV2 on Jetson Nano, Budgeted Contextual MAB</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><DeviconTensorflow /></span>TensorFlow
          <span class="tooltiptext">Used in: Deep Learning Coursework</span>
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><LineiconsPaddle /></span>PaddleOCR
          <span class="tooltiptext"
            >Used in: TableXAI Local Extraction Pipeline</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><IconParkOutlineSafeRetrieval /></span>RAG
          <span class="tooltiptext">Used in: Ollama Mini Chat System</span>
        </li>
      </ul>
    </div>

    <div class="skill-column">
      <h4 class="skill-header">Systems</h4>
      <ul class="skill-list">
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><GriddyIconsLinux /></span>Linux
          <span class="tooltiptext"
            >Used in: H²T Lab Robotics, Jetson Nano Deployment</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><GravityUiLogoMacos /></span>MacOS
          <span class="tooltiptext"
            >Used as: Primary Development Environment</span
          >
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><SelfhstWindowsRetro /></span>Windows
          <span class="tooltiptext">Used for: Everyday Tasks</span>
        </li>
        <li class="list-item tooltip" style="cursor: help;border-bottom: none;">
          <span class="skill-icon"><LogosDockerIcon /></span>Docker
          <span class="tooltiptext"
            >Used in: Containerized Deployments & Local Dev</span
          >
        </li>
      </ul>
    </div>
  </div>

  <Timeline />
</main>

<footer
  class="container"
  style="display: flex; justify-content: space-between; text-align: center; padding: 10px; max-width: var(--container-width); margin: 20px auto 0 auto;"
>
  <span>© 2026 Benedikt Engel</span>
  <button
    class="back-to-top"
    onclick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  >
    <MaterialSymbolsKeyboardDoubleArrowUp /> Back to Top <MaterialSymbolsKeyboardDoubleArrowUp
    />
  </button>
  <a href="/imprint" style="text-decoration: none; color: inherit;">Imprint</a>
</footer>

<style>
  .back-to-top {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-right: 45px;
    background: transparent;
    border: none;
    color: var(--color-text);
    font-size: 0.85rem;
    cursor: pointer;
    border-radius: 0px;
    transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    align-items: center;
  }

  .back-to-top:hover {
    background-color: var(--color-hover);
    border-radius: 24px;
  }

  .back-to-top:active {
    transform: scale(0.95);
  }

  .toggle-bulb {
    margin-bottom: 50px;
    align-self: center;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 5fr;
    gap: 20px;
    max-width: var(--container-width);
    margin: 0 auto;
  }

  .hero-left {
    display: flex;
    flex-direction: column;
    padding-right: 15px;
    background-color: var(--color-bg);
  }

  .hero-right {
    padding-left: 1.5rem;
  }

  .about-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.3rem;
    margin-bottom: 1rem;
  }

  .about-title {
    margin: 0;
    font-weight: bold;
    font-size: 1.17em;
  }

  .about-text {
    line-height: 1.6;
    color: var(--color-text);
  }

  .skills-container {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    max-width: var(--container-width);
    margin: 20px auto 0 auto;
    margin-top: 3rem;
  }

  .skill-column {
    padding: 16px;
    border-right: 1px solid var(--color-border);
  }
  .skill-column:last-child {
    border-right: none;
  }

  .skill-header {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-muted);
    margin-top: 0;
    margin-bottom: 12px;
  }

  .skill-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .list-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--color-text);
    background-color: transparent;
    border-radius: 0px;
    cursor: default;
    transition:
      background-color 0.2s ease,
      border-radius 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .list-item:hover {
    background-color: var(--color-hover);
    border-radius: 24px;
  }

  .skill-icon {
    display: flex;
    font-size: 1.1rem;
    opacity: 0.8;
  }

  @media (max-width: 768px) {
    .skills-container {
      grid-template-columns: repeat(2, 1fr);
      border-left: 1px solid var(--color-accent);
      border-right: 1px solid var(--color-accent);
    }
    .skill-column {
      border-bottom: 1px solid var(--color-border);
    }
  }

  @media (max-width: 500px) {
    .skills-container {
      grid-template-columns: 1fr;
    }
    .skill-column {
      border-right: none;
    }
    .skill-header {
      text-align: center;
    }
    .skill-list {
      align-items: center;
    }
  }

  .footer-container {
    display: flex;
    padding-top: 5px;
    align-items: center;
    width: 100%;
  }

  .footer-item {
    flex: 1;
    display: flex;
    align-items: center;
    color: var(--color-muted);
  }

  .profile-pic-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--color-bg);
  }

  .profilePic {
    width: 180px;
    height: 180px;
    border-radius: 50%;
    cursor: pointer;
    transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .profilePic:hover {
    transform: scale(1.02);
  }

  .profilePic:active {
    transform: scale(0.95);
  }

  .resume-btn {
    justify-content: center;
  }

  .github-btn {
    justify-content: center;
  }

  .linkedin-btn {
    justify-content: flex-end;
  }

  .email-btn {
    cursor: pointer;
    white-space: nowrap;
  }

  .action-btn {
    display: inline-flex;
    align-items: center;
    text-align: center;
    color: var(--color-text);
    text-decoration: none;
    padding: 4px 8px;
    border-radius: 24px;
    transition:
      background-color 0.2s ease,
      transform 0.1s ease;
  }

  .darkmode-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    flex-direction: column;
    color: var(--color-text);
    text-decoration: none;
    padding: 4px 8px;
    transition:
      background-color 0.2s ease,
      transform 0.1s ease;
  }

  .action-btn:hover {
    background-color: var(--color-hover);
  }

  .darkmode-btn:hover {
    background-color: var(--color-hover);
  }

  .action-btn:active {
    transform: scale(0.97);
  }

  .bionic-toggle {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  .toggle-label {
    display: inline-flex;
    align-items: center;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .bionic-toggle input {
    opacity: 0;
    width: 0;
    height: 0;
    position: absolute;
  }

  .slider {
    position: relative;
    display: inline-block;
    width: 36px;
    height: 20px;
    background-color: var(--color-border);
    border-radius: 20px;
    transition: background-color 0.3s ease;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 14px;
    width: 14px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    border-radius: 50%;
    transition: transform 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }

  input:checked + .slider {
    background-color: var(--color-accent);
  }

  input:checked + .slider:before {
    transform: translateX(16px);
  }

  @media (max-width: 768px) {
    .footer-container {
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .footer-item {
      justify-content: center;
      width: 100%;
    }

    .hero-grid {
      grid-template-columns: 1fr;
      gap: 30px;
    }

    .hero-left {
      padding-right: 0;
      align-items: center;
    }

    .toggle-bulb {
      margin-bottom: 20px;
      align-self: center;
    }

    .hero-right {
      padding-left: 0;
    }
  }
</style>
