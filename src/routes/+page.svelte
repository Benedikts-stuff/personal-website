<script lang="ts">
  import profilePic from "$lib/assets/penguin_02.png";
  import MdiEmailArrowRight from "~icons/mdi/email-arrow-right";
  import MdiFileDownload from "~icons/mdi/file-download";
  import MdiLinkedin from "~icons/mdi/linkedin";
  import MdiGithubBox from "~icons/mdi/github-box";

  const aboutMeText: string =
    "My name is Benedikt Engel and I am currently persuing my Computer Science Major at Karlsruhe Institute of Technology. My focus point is Machine Learning. Besides my stuides i worked in several fields as working student such as HiWi at our Robotics Institute, Analyst at Horvarth and Fullstack Developer at Lexaru. Lets make it happen! I use this website to tell you mora bout myself and to try out different things.";

  const email = "benedikt.engel31415@gmail.com";
  let linkText = $state("benedikt.engel31415@gmail.com");

  function bionic(text: string): string {
    return text
      .split(/(\s+)/)
      .map((word) => {
        if (!word.trim()) return word;
        const n =
          word.length <= 2
            ? 0
            : word.length <= 3
              ? 1
              : Math.round(word.length / 2);
        return `<strong>${word.slice(0, n)}</strong>${word.slice(n)}`;
      })
      .join("");
  }

  const aboutHtml = bionic(aboutMeText);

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
      <img
        src={profilePic}
        alt="Benedikt Engel"
        style="width: 180px; height: 180px; border-radius: 50%;"
      />
    </div>
    <div
      style="border-left: 2px solid var(--color-accent); padding-left: 1.5rem;"
    >
      <h3>About me</h3>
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

  @media (max-width: 500px) {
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
