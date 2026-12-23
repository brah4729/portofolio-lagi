/**
 * Props for a section: where the edge rests, as a percentage of the width,
 * on wide screens and on small ones. Everything right of the edge is dark.
 */
export const edgeAt = (wide: number, small: number) => ({
  "data-edge": wide,
  "data-edge-small": small,
  style: { "--e": `${wide}%` } as React.CSSProperties,
});
