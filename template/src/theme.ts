// Fattore Street brand colors, taken from the FattoreStreet web app.
export const colors = {
  background: "#011936",
  panel: "#202c39",
  accent: "#f2d492",
  text: "#f5f3e8",
  muted: "#e7ebc5",
  // Diagram colors: queues are always the accent and topics always teal, so the color teaches too.
  topic: "#6fd0c5",
  problem: "#f28374",
  line: "#5b7089",
};

export const font = `"Avenir Next", "Helvetica Neue", Helvetica, Arial, sans-serif`;

// TikTok, Reels and Shorts cover the top ~130px with tabs and the bottom ~400px and right edge
// with captions and buttons. Content stays inside this box.
export const safe = { top: 220, bottom: 420, side: 90 };

// The narration captions sit in a band at the bottom of the safe box. Scenes stay above it.
export const captionBand = 170;
