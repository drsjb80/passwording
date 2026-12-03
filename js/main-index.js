// Entry point for index.html: draws the decision tree.
// Mermaid itself is loaded from the CDN (pinned version, SRI-checked)
// by a <script> tag in the page, which defines globalThis.mermaid.

const prefersDark = globalThis.matchMedia("(prefers-color-scheme: dark)").matches;

globalThis.mermaid.initialize({
  startOnLoad: false,
  // "strict" escapes labels and allows only plain links, no script callbacks.
  securityLevel: "strict",
  theme: prefersDark ? "dark" : "default",
});

globalThis.mermaid.run({ querySelector: "pre.mermaid" });
