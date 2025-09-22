export type DhikrItem = {
  id: string;
  text: string;
  repeat: number;
  source?: string;
};

export const morningAdhkar: DhikrItem[] = [
  { id: "m1", text: "أصبَحْنا وأصبَحَ الملكُ لله...", repeat: 1 },
  { id: "m2", text: "اللهم بك أصبحنا وبك أمسينا...", repeat: 1 },
  { id: "m3", text: "سبحان الله وبحمده", repeat: 100 },
];

export const eveningAdhkar: DhikrItem[] = [
  { id: "e1", text: "أمسينا وأمسى الملك لله...", repeat: 1 },
  { id: "e2", text: "اللهم بك أمسينا وبك أصبحنا...", repeat: 1 },
  { id: "e3", text: "سبحان الله وبحمده", repeat: 100 },
];


