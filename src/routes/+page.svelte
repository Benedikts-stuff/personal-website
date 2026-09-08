<script lang="ts">
  import profilePic from "$lib/assets/penguin_02.png";
  import pixelArt from "$lib/assets/pixel_art_large.png";
  import MdiEmailArrowRight from "~icons/mdi/email-arrow-right";
  import MdiFileDownload from "~icons/mdi/file-download";
  import MdiLinkedin from "~icons/mdi/linkedin";
  import MdiGithubBox from "~icons/mdi/github-box";

  const aboutMeText: string = `Hi, I'm Benedikt Engel. I'm currently pursuing my Master's degree in Computer Science at the <span class="tooltip">Karlsruhe Institute of Technology <span class="tooltiptext">Top-tier technical university in Germany: <a href="https://www.kit.edu/" style="text-decoration: underline; color: inherit;">kit.edu</a></span></span>, with a strong focus on Machine Learning, Data Science, and Robotics. 

I thrive at the intersection of applied AI and software engineering. Working alongside my studies as a <span class="tooltip">working student<span class="tooltiptext">A working student is a student who, in addition to their full-time studies at a university, is employed by a company on a more-than-marginal basis.</span></span>, my journey has taken me from developing robotics software at our <span class="tooltip">Robotics Institute <span class="tooltiptext"><a href="https://h2t.iar.kit.edu/" style="text-decoration: underline; color: inherit;">High Performance Humanoid Technologies Lab (H²T)</a></span></span>, to building automated data pipelines as a Research Analyst at <span class="tooltip">Horváth & Partners<span class="tooltiptext">Top-tier German Management Consulting: <a href="https://www.horvath-partners.com/de/" style="text-decoration: underline; color: inherit;">Horváth</a></span></span>, to my current role engineering scalable, AI-driven applications as a Full-Stack Developer at <span class="tooltip">Lexaru<span class="tooltiptext">Successful Legal-Tech Start-Up: <a href="https://www.lexaru.de/" style="text-decoration: underline; color: inherit;">Lexaru</a></span></span>. 

Whether I'm researching contextual multi-armed bandits, launching entrepreneurial side-projects like TableXAI, or designing fluid web architectures, I love building things.  Let's make it happen! <br><br> 
I am always open to exchanging ideas. If you would like to discuss something, please don't hesitate to reach out!`;

  const email = "benedikt.engel31415@gmail.com";
  let linkText = $state("benedikt.engel31415@gmail.com");

  let currentPic = $state(profilePic);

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
  <div
    class="container"
    style="display: grid; grid-template-columns: 1fr 5fr; gap: 20px; max-width: var(--container-width); margin: 0 auto"
  >
    <div
      style="display: flex; justify-content: center; align-items: center; padding-right: 15px; background-color: var(--color-bg);"
    >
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
    <div
      style="border-left: 2px solid var(--color-accent); padding-left: 1.5rem;"
    >
      <div
        style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.3rem; margin-bottom: 1rem;"
      >
        <div
          style="margin-bottom: 0; margin-top: 0; font-weight: bold; font-size: 1.17em;"
        >
          About me
        </div>
        <label class="bionic-toggle" title="Toggle Bionic Reading">
          <span
            class="toggle-label"
            style="display: inline-flex; align-items: center;"
          >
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
      <p>
        {@html aboutHtml}
      </p>
    </div>
  </div>
  <div
    class="container footer-container"
    style=" margin-top: 10px; padding-bottom: 5px; border-top: 1px solid var(--color-accent); border-bottom: 1px solid var(--color-accent);"
  >
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      onclick={copyButton}
      class=" footer-item email-btn action-btn"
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
        <MdiGithubBox style="margin-right: 8px; color: black;" />GitHub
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

  <div
    class="container"
    style="
  display: grid; 
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr; 
  background-color: black;
  grid-column-gap: 2px;     
  border: 2px solid black;  
  max-width: var(--container-width); 
  margin: 20px auto 0 auto;
"
  >
    <div style="background-color: white; padding: 10px;">
      Hier kommen Skills rein mit pills und icons also zB programmiersprachen
    </div>
    <div style="background-color: white; padding: 10px;">
      Hier kommen Skills rein
    </div>
    <div style="background-color: white; padding: 10px;">
      Hier kommen skills rein
    </div>
    <div style="background-color: white; padding: 10px;">
      Hier kommen Skills rein
    </div>
    <div style="background-color: white; padding: 10px;">
      Hier kommen Skills rein
    </div>
  </div>

  <div
    style="display: block; padding: 500px; max-width: var(--container-width); margin: 20px auto 0 auto; background-color: white; border: 2px solid black;"
  >
    Hier kommt eine timeline rein mit events wie abschlussarbeit, prektikum,
    werkstudentjob usw. Das wird scrollable also nach unten offen, nicht nur die
    div selbst also das wir eigentlich eine list
  </div>
</main>

<footer
  class="container"
  style="text-align: center; padding: 10px; border: solid; max-width: var(--container-width); margin: 20px auto 0 auto;"
>
  Test footer
</footer>

<style>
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
  }

  .profilePic {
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
    color: black;
    text-decoration: none;
    padding: 4px 8px;
    border-radius: 24px;
    transition:
      background-color 0.2s ease,
      transform 0.1s ease;
  }

  .action-btn:hover {
    background-color: rgba(0, 0, 0, 0.06);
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
    font-size: 0.75rem;
    font-weight: 600;
    color: #666;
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
    background-color: #e5e7eb;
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
    background-color: black;
  }

  input:checked + .slider:before {
    transform: translateX(16px);
  }

  @media (max-width: 963px) {
    .footer-container {
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .footer-item {
      justify-content: center;
      width: 100%;
    }
  }
</style>
