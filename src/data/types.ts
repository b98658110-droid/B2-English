/*
  Inline markup inside any text field:
    **text**  — highlighted (topic colour, bold)
    ~~text~~  — wrong form (struck through)
    `text`    — formula / code
  In table cells, a "\n" puts the rest on a second, muted line.
*/

export type Example = { en: string; ru?: string };

export type Block =
  | { type: "text"; text: string }
  | { type: "formula"; text: string }
  | { type: "examples"; items: Example[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "cards"; items: { title: string; text?: string; example?: string }[] }
  | { type: "note"; title?: string; text: string }
  | { type: "mistakes"; items: [wrong: string, right: string][] };

export type Section = { title: string; blocks: Block[] };

export type Question = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Topic = {
  id: string;
  n: number;
  color: string;
  en: string;
  ru: string;
  short: string;
  lead: string;
  sections: Section[];
  quiz: Question[];
};
