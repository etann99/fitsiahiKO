export const NOTE_TONES = ["mint", "lavender", "peach", "sun", "sky", "rose"] as const;

export type NoteTone = (typeof NOTE_TONES)[number];

export type Note = {
  id: string;
  title: string;
  content: string;
  tone: NoteTone;
  updatedAt: number;
};

export type NoteDraft = Pick<Note, "title" | "content" | "tone">;

export const toneClasses: Record<NoteTone, string> = {
  mint: "bg-note-mint",
  lavender: "bg-note-lavender",
  peach: "bg-note-peach",
  sun: "bg-note-sun",
  sky: "bg-note-sky",
  rose: "bg-note-rose",
};
