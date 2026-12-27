/**
 * View model of EntryAccordion and the adapters that build it from projects and publications.
 *
 * Pure module (type-only imports): safe to import from plain Node.
 */
import type { Project } from "../data/projects.ts";
import type { Publication } from "../data/publications.ts";

/** Image shown above the bullets; clicking it opens `href`. */
export interface AccordionFigure {
  src: string;
  alt: string;
  caption: string;
  /** Link target of the figure, e.g. the full-size image or a live demo. */
  href: string;
  width?: number;
  height?: number;
}

/** A link at the bottom of an entry ("View Project", "Read Full Paper", ...). */
export interface AccordionLink {
  href: string;
  label: string;
}

/** Media that belongs to a project but not into the plain data file (asset imports). */
export interface ProjectMedia {
  figure?: AccordionFigure;
  /** Second link next to the main one, e.g. full results as a PDF. */
  extraLink?: AccordionLink;
  /** Small image in the header row; marks the entry as a highlight. */
  thumbnail?: string;
}

/** One collapsible entry. */
export interface AccordionEntry {
  /** Element id and URL hash that opens the entry. */
  id: string;
  year: string;
  title: string;
  /** Paragraph below the header; rendered as HTML. */
  descriptionHtml: string;
  figure?: AccordionFigure;
  bullets: string[];
  pills: string[];
  /** Render pills as HTML (needed for e.g. H<sup>2</sup>T) instead of plain text. */
  pillsAreHtml: boolean;
  link?: AccordionLink;
  extraLink?: AccordionLink;
  thumbnail?: string;
  /** Short key figure shown in the header row next to the thumbnail. */
  meta?: string;
}

/** Builds the accordion entry of a project, with optional figure and extra link. */
export function projectEntry(project: Project, media: ProjectMedia = {}): AccordionEntry {
  return {
    id: project.id,
    year: project.year,
    title: project.title,
    descriptionHtml: project.description,
    figure: media.figure,
    bullets: project.bullets ?? [],
    pills: project.techStack,
    pillsAreHtml: true,
    link: project.externalLink ? { href: project.externalLink, label: "View Project" } : undefined,
    extraLink: media.extraLink,
    thumbnail: media.thumbnail,
    meta: project.keyFigure,
  };
}

/** Builds the accordion entry of a publication; its topics are plain-text pills. */
export function publicationEntry(publication: Publication): AccordionEntry {
  return {
    id: publication.id,
    year: publication.year,
    title: publication.title,
    descriptionHtml: publication.summary,
    bullets: publication.info,
    pills: publication.topics,
    pillsAreHtml: false,
    link: { href: publication.externalLink, label: "Read Full Paper" },
  };
}
