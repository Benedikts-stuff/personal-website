/**
 * Site-wide metadata shared by the page <head>, the header, the timeline and the search index.
 *
 * Keep this module free of `$lib`, asset and `~icons` imports: the search index imports it,
 * and the unit tests load that index with plain Node.
 */

/** Owner name, shown in the header and used in the page title. */
export const SITE_NAME = "Benedikt Engel";

/** Canonical URL of the deployed site (with trailing slash). */
export const SITE_URL = "https://benedikt-engel.me/";

/** Document title, also used for the Open Graph and Twitter cards. */
export const SITE_TITLE = `${SITE_NAME} | Machine Learning & Software Engineer`;

/** Meta description, also used for the Open Graph and Twitter cards. */
export const SITE_DESCRIPTION =
  "Portfolio of Benedikt Engel, a Full Stack Developer and M.Sc. Computer Science student specializing in Machine Learning, Data Science, and Statistics.";

/** Absolute URL of the social preview image served from `static/`. */
export const OG_IMAGE_URL = `${SITE_URL}og-image.png`;

/** Path of the resume PDF served from `static/`. */
export const RESUME_PATH = "/Benedikt_Engel_Resume.pdf";
