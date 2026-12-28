/**
 * Figures and extra links of projects, keyed by project id.
 * Kept apart from projects.ts because asset imports only work through Vite.
 */
import type { ProjectMedia } from "$lib/components/accordion";
import hackathonPic from "$lib/assets/hackathon.png";
import pruning from "$lib/assets/pruning.png";
import emllab from "$lib/assets/EML_lab.pdf";
import demo from "$lib/assets/demo.gif";
import meliesStage from "$lib/assets/melies_stage.jpg";
import growlmPic from "$lib/assets/growlm.png";
import nemochonkPic from "$lib/assets/nemochonk_quality.png";
import growlmThumb from "$lib/assets/growlm_thumb.png";
import apexPic from "$lib/assets/apex_oberjoch.jpg";

export const projectMedia: Record<string, ProjectMedia> = {
  growlm: {
    thumbnail: growlmThumb,
    figure: {
      src: growlmPic,
      href: "https://growlm.vercel.app",
      alt: "The grown model's 22 layers drawn as columns of attention heads and neurons",
      caption: "The architecture the model built for itself. Click to watch it grow and read every birth certificate.",
      width: 1200,
      height: 630,
    },
  },
  nemochonk: {
    thumbnail: nemochonkPic,
    figure: {
      src: nemochonkPic,
      href: "https://huggingface.co/BNENGL/NemoChonk-Nano-95B-A7B-24GB-GGUF",
      alt: "Coding scores of the full model and this build on HumanEval+ and MBPP+",
      caption: "Coding scores: the full model at 53 GB against this 22 GB build. Click for the model card.",
      width: 1500,
      height: 800,
    },
  },
  melies: {
    thumbnail: meliesStage,
    figure: {
      src: meliesStage,
      // the still links to the live showcase instead of the image itself
      href: "https://melies-orcin.vercel.app",
      alt: "A cat lurks on a railing, drawn with text characters, with the narrated line below it",
      caption:
        "A passage of Kafka's “Heimkehr” on the stage: every frame is drawn with text characters while the story is read. Click to watch it play.",
      width: 1200,
      height: 750,
    },
  },
  apex: {
    thumbnail: apexPic,
    figure: {
      src: apexPic,
      href: "https://apex-moto.online",
      alt: "Two riders knee down side by side through the Kanzel hairpin on the Oberjoch mountain road",
      caption:
        "The Kanzel hairpin on the Oberjoch, built from open map and 1 m Bavarian elevation data. Click to play in the browser.",
      width: 1200,
      height: 675,
    },
    extraLink: { href: "https://github.com/Benedikts-stuff/Apex", label: "View Source" },
  },
  hackathon: {
    figure: {
      src: hackathonPic,
      href: hackathonPic,
      alt: "Clean vs. distorted diffractogram comparison",
      caption: "Left: clean training samples. Right: basement samples with unknown distortions.",
    },
  },
  "jetson-nano": {
    figure: {
      src: pruning,
      href: pruning,
      alt: "Person AP and test loss vs. inference time for pruning rates from 0 to 80 percent. Sweet spot marked at 40 percent.",
      caption:
        "Pruning trade-off: AP (blue) and test loss (pink) versus inference time. Points are annotated with the pruning rate. Accuracy stays stable up to 40 % sparsity, marked as the sweet spot.",
    },
    extraLink: { href: emllab, label: "View full results" },
  },
  tablexai: {
    figure: {
      src: demo,
      href: demo,
      alt: "Demo of the TableXAI pipeline.",
      caption: "The complete Upload → Extraction → Output flow, directly in the browser.",
    },
  },
};
