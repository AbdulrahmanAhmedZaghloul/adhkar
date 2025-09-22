export type Dua = {
  id: string;
  text: string;
  category: string;
};

export const DUAS_CATEGORIES = [
  "الرقية والشفاء",
  "الاستغفار",
  "الرزق",
  "الهم والحزن",
  "السفر",
  "البيت والأسرة",
  "أدعية عامة",
] as const;

export const ALL_DUAS: Dua[] = [
  { id: "d1", text: "اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار", category: "أدعية عامة" },
  { id: "d2", text: "ربِّ اغفر لي وتب علي إنك أنت التواب الرحيم", category: "الاستغفار" },
  { id: "d3", text: "اللهم اكفني بحلالك عن حرامك وأغنني بفضلك عمن سواك", category: "الرزق" },
  { id: "d4", text: "اللهم لا سهل إلا ما جعلته سهلاً", category: "الهم والحزن" },
  { id: "d5", text: "سبحان الذي سخر لنا هذا وما كنا له مقرنين", category: "السفر" },
];


