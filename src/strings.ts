export const strings = {
  appName: "fitsiahiKO",
  tagline: "Tehirizo an-kahalalahana ny fotoana mandalo.",
  searchLabel: "Mikaroka rakitsoratra",
  searchPlaceholder: "Mikaroka rakitsoratra…",
  clearSearch: "Mamafa ny fikarohana",
  notesRegion: "Rakitsoratra",
  resultsCount: "{count} rakitsoratra miseho",
  emptyTitle: "Vonona hamorona ?",
  emptyDescription: "Raketo ny eritreritrao ary alamino ny hevitrao.",
  noResultsTitle: "Tsy misy rakitsoratra hita",
  noResultsDescription: "Manandrama teny hafa na mamorona rakitsoratra vaovao.",
  createNote: "Mamorona rakitsoratra iray",
  newNote: "Rakitsoratra vaovao",
  editNoteTitle: "Manova ilay rakitsoratra",
  editorDescription: "Manorata lohateny,votoatin'ny rakitsoratra ary safidio ny lokony.",
  titleLabel: "Lohateny",
  titlePlaceholder: "Lohateny",
  contentLabel: "Votoaty",
  contentPlaceholder: "Mandraketa zavatra iray…",
  cancel: "Manafoana",
  save: "Mitahiry",
  colorGroup: "Lokon'ilay rakitsoratra",
  colorMint: "Ravi-maitso",
  colorLavender: "Jakaranda",
  colorPeach: "Paiso",
  colorSun: "Masoandro",
  colorSky: "Lanitra",
  colorRose: "Raozy",
  editNote: "Manova {title}",
  deleteNote: "Mamafa {title}",
  untitledNote: "Rakitsoratra tsy misy lohateny",
  deleteTitle: "Hamafa ny rakitsoratra?",
  deleteDescription: "« {title} » ho voafafa mandrakizay ?.",
  keep: "Mitazona",
  delete: "Mamafa",
} as const;

export function formatString(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export const toneNames: Record<string, keyof typeof strings> = {
  mint: "colorMint",
  lavender: "colorLavender",
  peach: "colorPeach",
  sun: "colorSun",
  sky: "colorSky",
  rose: "colorRose",
};
