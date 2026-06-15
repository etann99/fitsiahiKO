import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { ColorPicker } from "./ColorPicker";
import { formatString, strings } from "./strings";
import { toneClasses, type Note, type NoteTone } from "./types";

type Props = {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onToneChange: (id: string, tone: NoteTone) => void;
};

export function NoteCard({ note, onEdit, onDelete, onToneChange }: Props) {
  const [confirming, setConfirming] = useState(false);

  return (
    <article
      className={[
        "w-full rounded-3xl border border-note-ink/8 p-5 text-note-ink shadow-folia-card",
        "transition duration-200 hover:-translate-y-0.5 hover:shadow-folia-card-hover",
        toneClasses[note.tone],
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        {note.title ? (
          <h2 className="text-base font-semibold leading-6">{note.title}</h2>
        ) : (
          <span />
        )}
        <button
          type="button"
          aria-label={formatString(strings.editNote, { title: note.title || strings.untitledNote })}
          onClick={() => onEdit(note)}
          className="-mr-2 -mt-2 size-10 shrink-0 flex items-center justify-center rounded-full text-note-ink/65 hover:bg-note-ink/8 hover:text-note-ink transition"
        >
          <Pencil className="size-4" aria-hidden="true" />
        </button>
      </div>

      {note.content && (
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-note-ink/75">
          {note.content}
        </p>
      )}

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-note-ink/8 pt-4">
        <ColorPicker value={note.tone} onChange={(tone) => onToneChange(note.id, tone)} />

        {confirming ? (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-note-ink/70 text-xs">{strings.deleteTitle}</span>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="px-2.5 py-1 rounded-lg text-note-ink/70 hover:bg-note-ink/8 transition text-xs font-medium"
            >
              {strings.keep}
            </button>
            <button
              type="button"
              onClick={() => onDelete(note.id)}
              className="px-2.5 py-1 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition text-xs font-medium"
            >
              {strings.delete}
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-label={formatString(strings.deleteNote, { title: note.title || strings.untitledNote })}
            onClick={() => setConfirming(true)}
            className="size-10 shrink-0 flex items-center justify-center rounded-full text-note-ink/60 hover:bg-destructive/10 hover:text-destructive transition"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
