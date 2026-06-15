import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { ColorPicker } from "./ColorPicker";
import { strings } from "./strings";
import { toneClasses, type Note, type NoteDraft, type NoteTone } from "./types";

type Props = {
  open: boolean;
  note: Note | null;
  onClose: () => void;
  onSave: (draft: NoteDraft) => void;
};

export function NoteEditor({ open, note, onClose, onSave }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<NoteDraft>({ title: "", content: "", tone: "mint" });

  // Sync open state with native dialog
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      el.showModal();
    } else {
      el.close();
    }
  }, [open]);

  // Reset draft when opening
  useEffect(() => {
    if (!open) return;
    setDraft(
      note
        ? { title: note.title, content: note.content, tone: note.tone }
        : { title: "", content: "", tone: "mint" },
    );
  }, [note, open]);

  // Close on backdrop click
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  // Sync native close event (Escape key)
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() && !draft.content.trim()) {
      onClose();
      return;
    }
    onSave({ ...draft, title: draft.title.trim(), content: draft.content.trim() });
  };

  const tone: NoteTone = draft.tone;

  return (
    <dialog
      ref={dialogRef}
      onClick={handleDialogClick}
      className="w-[calc(100%-2rem)] max-w-xl max-h-[calc(100dvh-2rem)] rounded-3xl overflow-y-auto shadow-folia-dialog"
      aria-label={note ? strings.editNoteTitle : strings.newNote}
      aria-describedby="editor-desc"
    >
      <div className={["min-h-96 flex flex-col", toneClasses[tone]].join(" ")}>
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 p-6 sm:p-8 gap-0">

          {/* Header */}
          <div className="flex items-center justify-between pr-0 mb-6">
            <h2 className="text-xl font-semibold text-note-ink">
              {note ? strings.editNoteTitle : strings.newNote}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={strings.cancel}
              className="size-8 flex items-center justify-center rounded-full opacity-70 hover:opacity-100 hover:bg-note-ink/8 transition text-note-ink"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <p id="editor-desc" className="sr-only">{strings.editorDescription}</p>

          {/* Title */}
          <label htmlFor="note-title" className="sr-only">{strings.titleLabel}</label>
          <input
            id="note-title"
            autoFocus
            maxLength={120}
            value={draft.title}
            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
            placeholder={strings.titlePlaceholder}
            className="w-full bg-transparent border-0 outline-none text-xl font-semibold text-note-ink placeholder:text-note-ink/45 mb-3"
          />

          {/* Content */}
          <label htmlFor="note-content" className="sr-only">{strings.contentLabel}</label>
          <textarea
            id="note-content"
            maxLength={4000}
            value={draft.content}
            onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
            placeholder={strings.contentPlaceholder}
            className="w-full flex-1 min-h-44 bg-transparent border-0 outline-none resize-none text-base leading-7 text-note-ink placeholder:text-note-ink/45"
          />

          {/* Footer */}
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <ColorPicker
              value={draft.tone}
              onChange={(tone) => setDraft((d) => ({ ...d, tone }))}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm font-medium text-note-ink hover:bg-note-ink/8 transition"
              >
                {strings.cancel}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-sm font-medium bg-note-ink text-note-paper hover:bg-note-ink/90 transition"
              >
                {strings.save}
              </button>
            </div>
          </div>

        </form>
      </div>
    </dialog>
  );
}
