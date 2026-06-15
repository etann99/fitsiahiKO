import { useEffect, useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { NoteCard } from "./NoteCard";
import { NoteEditor } from "./NoteEditor";
import { formatString, strings } from "./strings";
import type { Note, NoteDraft, NoteTone } from "./types";

export function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("fitsiahiko-notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [query, setQuery] = useState("");
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("fitsiahiko-notes", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("mg");
    return notes
      .filter((n) => !q || `${n.title} ${n.content}`.toLocaleLowerCase("mg").includes(q))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }, [notes, query]);

  const openNewNote = () => {
    setEditingNote(null);
    setEditorOpen(true);
  };

  const openExistingNote = (note: Note) => {
    setEditingNote(note);
    setEditorOpen(true);
  };

  const saveNote = (draft: NoteDraft) => {
    if (editingNote) {
      setNotes((curr) =>
        curr.map((n) => (n.id === editingNote.id ? { ...n, ...draft, updatedAt: Date.now() } : n)),
      );
    } else {
      setNotes((curr) => [
        { id: crypto.randomUUID(), ...draft, updatedAt: Date.now() },
        ...curr,
      ]);
    }
    setEditorOpen(false);
  };

  const updateTone = (id: string, tone: NoteTone) => {
    setNotes((curr) =>
      curr.map((n) => (n.id === id ? { ...n, tone, updatedAt: Date.now() } : n)),
    );
  };

  return (
    <div className="min-h-dvh bg-background pb-28">

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <h1 className="text-2xl font-extrabold tracking-[-0.06em] text-foreground">
              fitsiahi<span className="text-muted-foreground">KO</span>
            </h1>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {strings.tagline}
            </p>
          </div>

          <div className="relative w-full lg:max-w-lg">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="note-search" className="sr-only">{strings.searchLabel}</label>
            <input
              id="note-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={strings.searchPlaceholder}
              className="h-11 w-full rounded-2xl border border-border/70 bg-card/70 pl-11 pr-11 text-sm shadow-folia-search backdrop-blur-md outline-none focus:ring-1 focus:ring-foreground/20"
            />
            {query && (
              <button
                type="button"
                aria-label={strings.clearSearch}
                onClick={() => setQuery("")}
                className="absolute right-1 top-1/2 size-9 -translate-y-1/2 rounded-full flex items-center justify-center hover:bg-foreground/8 transition"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <p className="sr-only" aria-live="polite">
          {formatString(strings.resultsCount, { count: filteredNotes.length })}
        </p>

        {filteredNotes.length ? (
          <section
            aria-label={strings.notesRegion}
            className="grid grid-cols-1 items-start gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={openExistingNote}
                onDelete={(id) => setNotes((curr) => curr.filter((n) => n.id !== id))}
                onToneChange={updateTone}
              />
            ))}
          </section>
        ) : (
          <div className="flex min-h-[calc(100dvh-13rem)] flex-col items-center justify-center py-16 text-center">
            <div className="relative mb-8" aria-hidden="true">
              <div className="flex size-24 rotate-3 flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-card shadow-folia-card">
                <span className="h-1 w-12 rounded-full bg-muted" />
                <span className="h-1 w-8 rounded-full bg-secondary" />
              </div>
              <div className="absolute inset-0 -z-10 size-24 -rotate-6 rounded-3xl border border-border bg-card/40" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">
              {query ? strings.noResultsTitle : strings.emptyTitle}
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
              {query ? strings.noResultsDescription : strings.emptyDescription}
            </p>
          </div>
        )}
      </main>

      {/* FAB */}
      <button
        type="button"
        onClick={openNewNote}
        aria-label={strings.createNote}
        className="fixed bottom-7 left-1/2 z-40 size-16 -translate-x-1/2 rounded-2xl bg-foreground text-background shadow-folia-fab transition-transform hover:scale-105 flex items-center justify-center cursor-pointer"
      >
        <Plus className="size-6" aria-hidden="true" />
      </button>

      {/* Editor */}
      <NoteEditor
        open={editorOpen}
        note={editingNote}
        onClose={() => setEditorOpen(false)}
        onSave={saveNote}
      />
    </div>
  );
}
