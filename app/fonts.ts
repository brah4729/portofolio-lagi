import { JetBrains_Mono, Jost } from "next/font/google";

// Jost carries the whole site: light at display sizes, regular for text.
// JetBrains Mono appears only inside the terminal and the MonoOS boot log.
export const sans = Jost({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
