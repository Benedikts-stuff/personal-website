/**
 * Skills grid on the home page: five categories, each a list of skills with an icon
 * and a tooltip that says where the skill was used.
 *
 * Icons are compiled at build time by unplugin-icons, so this module needs Vite
 * (it is not imported by the Node unit tests).
 */
import type { Component } from "svelte";
import DeviconHuggingface from "~icons/devicon/huggingface";
import SimpleIconsOnnx from "~icons/simple-icons/onnx";
import SimpleIconsWebgl from "~icons/simple-icons/webgl";
import MdiRobotOutline from "~icons/mdi/robot-outline";
import MdiLanguagePython from "~icons/mdi/language-python";
import MdiLanguageJava from "~icons/mdi/language-java";
import MdiLanguageTypescript from "~icons/mdi/language-typescript";
import MdiLanguageHaskell from "~icons/mdi/language-haskell";
import SimpleIconsCplusplus from "~icons/simple-icons/cplusplus";
import MdiVuejs from "~icons/mdi/vuejs";
import VscodeIconsFileTypeSvelte from "~icons/vscode-icons/file-type-svelte";
import DeviconPostgresql from "~icons/devicon/postgresql";
import SimpleIconsNeo4j from "~icons/simple-icons/neo4j";
import SimpleIconsNvidia from "~icons/simple-icons/nvidia";
import SimpleIconsVercel from "~icons/simple-icons/vercel";
import MdiVectorPolyline from "~icons/mdi/vector-polyline";
import LogosChroma from "~icons/logos/chroma";
import SimpleIconsDrizzle from "~icons/simple-icons/drizzle";
import MaterialIconThemePytorch from "~icons/material-icon-theme/pytorch";
import LineiconsPaddle from "~icons/lineicons/paddle";
import IconParkOutlineSafeRetrieval from "~icons/icon-park-outline/safe-retrieval";
import GriddyIconsLinux from "~icons/griddy-icons/linux";
import LogosDockerIcon from "~icons/logos/docker-icon";

export interface Skill {
  name: string;
  /** Icon component from `~icons/...`. */
  icon: Component;
  /** Brand colour of the icon; icons without one use the text colour. */
  color?: string;
  /** Tooltip text after "Used in: ". */
  usedIn: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      {
        name: "Python",
        icon: MdiLanguagePython,
        color: "#306998",
        usedIn: "TableXAI, Sourcerer, RAG Chat, Sentiment Analysis, Fluxio, Tiny YoloV2",
      },
      {
        name: "TypeScript",
        icon: MdiLanguageTypescript,
        color: "#3178C6",
        usedIn: "Full Stack Developer @ Lexaru",
      },
      {
        name: "C++",
        icon: SimpleIconsCplusplus,
        color: "#004482",
        usedIn: "B.Sc. Computer Science @ KIT",
      },
      { name: "Java", icon: MdiLanguageJava, usedIn: "B.Sc. Computer Science @ KIT" },
      { name: "Haskell", icon: MdiLanguageHaskell, usedIn: "B.Sc. Computer Science @ KIT" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "Svelte", icon: VscodeIconsFileTypeSvelte, usedIn: "Full Stack Developer @ Lexaru" },
      { name: "Vue.js", icon: MdiVuejs, color: "#41B883", usedIn: "TableXAI MVP Web Service" },
      { name: "WebGL2", icon: SimpleIconsWebgl, usedIn: "Méliès stage shader" },
    ],
  },
  {
    title: "Backend & DB",
    skills: [
      { name: "Drizzle ORM", icon: SimpleIconsDrizzle, usedIn: "Full Stack Developer @ Lexaru" },
      { name: "PostgreSQL", icon: DeviconPostgresql, usedIn: "TableXAI Account Management" },
      { name: "pgvector", icon: MdiVectorPolyline, usedIn: "Full Stack Developer @ Lexaru" },
      { name: "Neo4j", icon: SimpleIconsNeo4j, usedIn: "Full Stack Developer @ Lexaru" },
      { name: "Chroma DB", icon: LogosChroma, usedIn: "Ollama Mini RAG Chat Vector Storage" },
    ],
  },
  {
    title: "ML & Data",
    skills: [
      {
        name: "PyTorch",
        icon: MaterialIconThemePytorch,
        usedIn: "Tiny YoloV2 on Jetson Nano, Budgeted Contextual MAB",
      },
      {
        name: "ONNX / TensorRT",
        icon: SimpleIconsOnnx,
        usedIn: "Tiny YOLOv2 deployment on Jetson Nano",
      },
      {
        name: "Hugging Face",
        icon: DeviconHuggingface,
        usedIn: "picasscii model release for Méliès",
      },
      {
        name: "LLM APIs",
        icon: MdiRobotOutline,
        usedIn: "Méliès, TableXAI, Sourcerer, Sentiment Analysis",
      },
      { name: "PaddleOCR", icon: LineiconsPaddle, usedIn: "TableXAI Local Extraction Pipeline" },
      { name: "RAG", icon: IconParkOutlineSafeRetrieval, usedIn: "Ollama Mini Chat System" },
    ],
  },
  {
    title: "Systems",
    skills: [
      { name: "Linux", icon: GriddyIconsLinux, usedIn: "H²T Lab Robotics, Jetson Nano Deployment" },
      { name: "Docker", icon: LogosDockerIcon, usedIn: "Containerized Deployments & Local Dev" },
      {
        name: "Jetson Nano",
        icon: SimpleIconsNvidia,
        usedIn: "Tiny YOLOv2 person detection deployment",
      },
      { name: "Vercel", icon: SimpleIconsVercel, usedIn: "This website, Méliès showcase" },
    ],
  },
];
