/**
 * Colour buckets for the similarity badge next to each search result.
 *
 * Pure module: safe to import from plain Node.
 */

/** A range of rounded similarity percentages and how it is displayed. */
export interface SimilarityBucket {
  /** Lowest percentage in the bucket (inclusive). */
  min: number;
  /** Highest percentage in the bucket (inclusive). */
  max: number;
  /** Badge background colour. */
  hex: string;
  /** Badge text colour. */
  textHex: string;
  /** Tooltip label of the badge. */
  label: string;
}

/** Buckets from best to worst; together they cover 0..100. */
export const SIMILARITY_PALETTE: readonly SimilarityBucket[] = [
  { min: 80, max: 100, hex: "#4A7C59", textHex: "#FFFFFF", label: "Top Match" },
  { min: 50, max: 79, hex: "#7DAA89", textHex: "#FFFFFF", label: "Good Match" },
  { min: 30, max: 49, hex: "#A9C5B4", textHex: "#111827", label: "Partial Match" },
  { min: 15, max: 29, hex: "#D0E3D9", textHex: "#111827", label: "Low Similarity" },
  { min: 0, max: 14, hex: "#EEF4F1", textHex: "#111827", label: "Weak Match" },
];

/** Converts a relative score (0..1) to the rounded percentage shown in the badge. */
export function toPercent(score: number): number {
  return Math.round(score * 100);
}

/** Returns the bucket of a percentage; values outside 0..100 fall into the last bucket. */
export function bucketFor(percent: number): SimilarityBucket {
  return (
    SIMILARITY_PALETTE.find((b) => percent >= b.min && percent <= b.max) ??
    SIMILARITY_PALETTE[SIMILARITY_PALETTE.length - 1]
  );
}
