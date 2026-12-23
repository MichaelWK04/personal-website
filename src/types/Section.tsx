import type { ReactNode } from "react";

export type CatppuccinAccent =
  | "rosewater"
  | "flamingo"
  | "pink"
  | "mauve"
  | "red"
  | "maroon"
  | "peach"
  | "yellow"
  | "green"
  | "teal"
  | "sky"
  | "sapphire"
  | "blue"
  | "lavender";

export type SectionProps = {
  id: string;
  className?: string;
  /** Catppuccin accent used for this section's heading and highlights. */
  accent?: CatppuccinAccent;
  /** Use the darker "mantle" background to set the section apart. */
  surface?: boolean;
  children: ReactNode;
};
