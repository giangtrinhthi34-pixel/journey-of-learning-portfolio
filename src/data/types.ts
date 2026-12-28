/** Where a statement comes from, so readers can tell fact from draft from gap. */
export type Source = "brief" | "doc" | "proposed" | "missing";

export type Block = { source: Source; text?: string; items?: string[] };

export type Feature =
  | { kind: "table"; title: string; columns: string[]; rows: string[][]; note?: string }
  | { kind: "steps"; title: string; steps: { label: string; text: string }[]; note?: string }
  | {
      kind: "pairs";
      title: string;
      leftLabel: string;
      rightLabel: string;
      pairs: { left: string; right: string }[];
    }
  | { kind: "tree"; title: string; root: string; branches: { name: string; hint: string }[]; note?: string };

export type Category = "academic" | "extended" | "supplementary";

export type Project = {
  slug: string;
  category: Category;
  /** Short label such as "Bài 1". */
  code: string;
  /** One word for the stage of the learning journey. */
  theme: string;
  title: string;
  summary: string;
  documentTitle?: string;
  date?: string;
  /** Number of preview pages; 0 means no document has been provided. */
  pages: number;
  /** A warning readers must see before the content, such as simulated data. */
  caveat?: string;
  intro: Block;
  objectives: Block;
  task: Block;
  process: Block;
  tools: Block;
  product: Block;
  reflection: Block;
  outcomes: Block;
  features: Feature[];
  figures: { file: string; caption: string }[];
  links: { label: string; url: string }[];
  missing: string[];
};
