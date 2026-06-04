// Body parser — splits an entry's Markdown body into sections keyed by H2
// heading, captures the `[source_type]` tag embedded in each heading, and
// extracts the first non-heading paragraph as a tooltip blurb for the picker.

/**
 * One H2 section of an entry body.
 *
 * @typedef {Object} BodySection
 * @property {string} heading     Heading text with the `[source_type]` tag stripped
 * @property {string|null} sourceType  Source-layer tag in the heading, e.g.
 *   "honblue_standard" from "## Hawaii field reality [honblue_standard]"; null if none
 * @property {string} content     Section body (trimmed), excluding the heading line
 */

// Matches a trailing "[tag]" on a heading line, e.g. "[honblue_standard]".
const TAG_RE = /\s*\[([a-z0-9_]+)\]\s*$/i;

/**
 * Split a Markdown body into H2-keyed sections + a tooltip blurb.
 *
 * Sections are delimited by `## ` headings. The first paragraph of running text
 * that is not a heading (anywhere in the body) becomes `tooltipBlurb`.
 *
 * @param {string} markdownBody  Body with YAML frontmatter already stripped
 * @returns {{ sections: BodySection[], tooltipBlurb: string|null }}
 */
export function parseEntryBody(markdownBody) {
  const lines = (markdownBody || "").split(/\r?\n/);

  /** @type {BodySection[]} */
  const sections = [];
  /** @type {BodySection|null} */
  let current = null;
  const contentBuffers = new Map();

  for (const line of lines) {
    const h2 = /^##\s+(.*)$/.exec(line);
    if (h2) {
      const rawHeading = h2[1].trim();
      const tagMatch = TAG_RE.exec(rawHeading);
      const sourceType = tagMatch ? tagMatch[1] : null;
      const heading = rawHeading.replace(TAG_RE, "").trim();
      current = { heading, sourceType, content: "" };
      sections.push(current);
      contentBuffers.set(current, []);
      continue;
    }
    if (current) {
      contentBuffers.get(current).push(line);
    }
  }

  for (const section of sections) {
    section.content = contentBuffers.get(section).join("\n").trim();
  }

  return { sections, tooltipBlurb: extractTooltipBlurb(lines) };
}

/**
 * First non-heading, non-blank paragraph in the body. Skips Markdown headings
 * (`#`/`##`/...), blockquotes, and list/HTML-comment noise commonly used for
 * SME-review placeholders so the blurb reads like a real description.
 *
 * @param {string[]} lines
 * @returns {string|null}
 */
function extractTooltipBlurb(lines) {
  /** @type {string[]} */
  const paragraph = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "") {
      if (paragraph.length) break; // paragraph ended
      continue;
    }
    if (/^#{1,6}\s/.test(trimmed)) continue; // heading
    if (trimmed.startsWith("<!--")) continue; // HTML comment
    paragraph.push(trimmed);
  }
  if (!paragraph.length) return null;
  return paragraph.join(" ").replace(/\s+/g, " ").trim();
}
