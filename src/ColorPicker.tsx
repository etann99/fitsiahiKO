import { Check } from "lucide-react";
import { NOTE_TONES, toneClasses, type NoteTone } from "./types";
import { strings, toneNames } from "./strings";

type Props = {
  value: NoteTone;
  onChange: (tone: NoteTone) => void;
};

export function ColorPicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={strings.colorGroup}>
      {NOTE_TONES.map((tone) => {
        const isSelected = tone === value;
        return (
          <button
            key={tone}
            type="button"
            aria-label={strings[toneNames[tone]]}
            aria-pressed={isSelected}
            onClick={() => onChange(tone)}
            className={[
              "size-8 rounded-full border border-note-ink/10 p-0 cursor-pointer",
              "transition hover:scale-105",
              toneClasses[tone],
              isSelected ? "ring-2 ring-note-ink ring-offset-2 ring-offset-transparent" : "",
            ].join(" ")}
          >
            {isSelected && (
              <Check className="size-4 text-note-ink mx-auto" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}
