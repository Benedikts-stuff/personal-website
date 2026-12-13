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

export const projectMedia: Record<string, ProjectMedia> = {
  melies: {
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
  hackathon: {
    figure: {
      src: hackathonPic,
      href: hackathonPic,
      alt: "Clean vs. distorted diffractogram comparison",
      caption: "Left: clean training samples. Right: basement samples with unknown distortions.",
      imgStyle: "max-width: 500; max-height: 600;",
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
