<script lang="ts">
  import profilePic from "$lib/assets/penguin_02.png";
  import Header from "../components/Header.svelte";

  const aboutMeText: string =
    "My name is Benedikt Engel and I am currently persuing my Computer Science Major at Karlsruhe Institute of Technology. My focus point is Machine Learning. Besides my stuides i worked in several fields as working student such as HiWi at our Robotics Institute, Analyst at Horvarth and Fullstack Developer at Lexaru. Lets make it happen! I use this website to tell you mora bout myself and to try out different things.";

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
</script>

<Header />

<hr
  class="separator"
  style="border: none; border-top: 1px solid #ccc; margin: 30px auto; width: 100%; max-width: var(--container-width, 1200px);"
/>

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
    <div style="padding: 15px; background-color: var(--color-accent);">
      <h3>About me</h3>
      <p>
        {@html aboutHtml}
      </p>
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
