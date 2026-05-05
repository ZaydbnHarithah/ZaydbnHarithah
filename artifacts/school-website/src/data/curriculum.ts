export type CurriculumSubject = {
  id: string;
  name: string;
  fileKey: string;
  fileUrl: string | null;
};

export type CurriculumGrade = {
  id: string;
  name: string;
  level: "إعدادية" | "ثانوية";
  subjects: CurriculumSubject[];
};

export type EduSubject = { id: string; name: string };
export type EduGrade = {
  id: string;
  name: string;
  level: string;
  subjects: EduSubject[];
};

export const DEFAULT_SHARIA: CurriculumGrade[] = [
  {
    id: "grade7", name: "الصف الأول الإعدادي الشرعي", level: "إعدادية",
    subjects: [
      { id: "s7_1", name: "التجويد والاستحفاظ", fileKey: "tajweed7", fileUrl: "/tajweed7.pdf" },
      { id: "s7_2", name: "التفسير", fileKey: "tafseer7", fileUrl: null },
      { id: "s7_3", name: "الحديث النبوي الشريف", fileKey: "hadeeth7", fileUrl: null },
      { id: "s7_4", name: "الفقه الإسلامي الشافعي", fileKey: "feekh7", fileUrl: null },
      { id: "s7_5", name: "العقيدة الإسلامية", fileKey: "akeeda7", fileUrl: null },
      { id: "s7_6", name: "الدعوة والخطابة", fileKey: "daawa7", fileUrl: null },
      { id: "s7_7", name: "السيرة النبوية", fileKey: "seera7", fileUrl: null },
      { id: "s7_8", name: "الشمائل النبوية", fileKey: "shamaeel7", fileUrl: null },
    ],
  },
  {
    id: "grade8", name: "الصف الثاني الإعدادي الشرعي", level: "إعدادية",
    subjects: [
      { id: "s8_1", name: "التجويد والاستحفاظ", fileKey: "tajweed8", fileUrl: null },
      { id: "s8_2", name: "التفسير", fileKey: "tafseer8", fileUrl: null },
      { id: "s8_3", name: "الحديث النبوي الشريف", fileKey: "hadeeth8", fileUrl: null },
      { id: "s8_4", name: "الفقه الإسلامي الشافعي", fileKey: "feekh8", fileUrl: null },
      { id: "s8_5", name: "العقيدة الإسلامية", fileKey: "akeeda8", fileUrl: null },
      { id: "s8_6", name: "الدعوة والخطابة", fileKey: "daawa8", fileUrl: null },
      { id: "s8_7", name: "السيرة النبوية", fileKey: "seera8", fileUrl: null },
      { id: "s8_8", name: "الشمائل النبوية", fileKey: "shamaeel8", fileUrl: null },
    ],
  },
  {
    id: "grade9", name: "الصف الثالث الإعدادي الشرعي", level: "إعدادية",
    subjects: [
      { id: "s9_1", name: "التجويد والاستحفاظ", fileKey: "tajweed9", fileUrl: null },
      { id: "s9_2", name: "التفسير", fileKey: "tafseer9", fileUrl: null },
      { id: "s9_3", name: "الحديث النبوي الشريف", fileKey: "hadeeth9", fileUrl: null },
      { id: "s9_4", name: "الفقه الإسلامي الشافعي", fileKey: "feekh9", fileUrl: null },
      { id: "s9_5", name: "العقيدة الإسلامية", fileKey: "akeeda9", fileUrl: null },
      { id: "s9_6", name: "الدعوة والخطابة", fileKey: "daawa9", fileUrl: null },
    ],
  },
  {
    id: "grade10", name: "الصف الأول الثانوي الشرعي العلمي", level: "ثانوية",
    subjects: [
      { id: "s10_1", name: "التجويد والاستحفاظ", fileKey: "tajweed10", fileUrl: null },
      { id: "s10_2", name: "التفسير التحليلي", fileKey: "tafseer10", fileUrl: null },
      { id: "s10_3", name: "الحديث النبوي الشريف", fileKey: "hadeeth10", fileUrl: null },
      { id: "s10_4", name: "الفقه الإسلامي الشافعي", fileKey: "feekh10", fileUrl: null },
      { id: "s10_5", name: "العقيدة الإسلامية", fileKey: "akeeda10", fileUrl: null },
      { id: "s10_6", name: "الدعوة والإعلام", fileKey: "daawa10", fileUrl: null },
      { id: "s10_7", name: "السيرة النبوية", fileKey: "seera10", fileUrl: null },
      { id: "s10_8", name: "علم الفرائض", fileKey: "faraeed10", fileUrl: null },
      { id: "s10_9", name: "فن الحوار وأدب الاختلاف", fileKey: "hewaar10", fileUrl: null },
      { id: "s10_10", name: "أصول الفقه وتاريخ التشريع", fileKey: "osool10", fileUrl: null },
    ],
  },
  {
    id: "grade11", name: "الصف الثاني الثانوي الشرعي العلمي", level: "ثانوية",
    subjects: [
      { id: "s11_1", name: "التجويد والاستحفاظ", fileKey: "tajweed11", fileUrl: null },
      { id: "s11_2", name: "التفسير التحليلي", fileKey: "tafseer11", fileUrl: null },
      { id: "s11_3", name: "الحديث النبوي الشريف", fileKey: "hadeeth11", fileUrl: null },
      { id: "s11_4", name: "الفقه الإسلامي الشافعي", fileKey: "feekh11", fileUrl: null },
      { id: "s11_5", name: "العقيدة الإسلامية", fileKey: "akeeda11", fileUrl: null },
      { id: "s11_6", name: "الدعوة والإعلام", fileKey: "daawa11", fileUrl: null },
      { id: "s11_7", name: "السيرة النبوية", fileKey: "seera11", fileUrl: null },
      { id: "s11_8", name: "علم الفرائض", fileKey: "faraeed11", fileUrl: null },
      { id: "s11_9", name: "مصطلح الحديث", fileKey: "mostalah11", fileUrl: null },
      { id: "s11_10", name: "أصول الفقه وتاريخ التشريع", fileKey: "osool11", fileUrl: null },
      { id: "s11_11", name: "علوم القرآن", fileKey: "oloomquran11", fileUrl: null },
    ],
  },
  {
    id: "grade12", name: "الصف الثالث الثانوي الشرعي العلمي", level: "ثانوية",
    subjects: [
      { id: "s12_1", name: "التجويد والاستحفاظ", fileKey: "tajweed12", fileUrl: null },
      { id: "s12_2", name: "التفسير التحليلي", fileKey: "tafseer12", fileUrl: null },
      { id: "s12_3", name: "الحديث النبوي الشريف", fileKey: "hadeeth12", fileUrl: null },
      { id: "s12_4", name: "الفقه الإسلامي الشافعي", fileKey: "feekh12", fileUrl: null },
      { id: "s12_5", name: "العقيدة الإسلامية", fileKey: "akeeda12", fileUrl: null },
      { id: "s12_6", name: "علم الفرائض", fileKey: "faraeed12", fileUrl: null },
      { id: "s12_7", name: "مصطلح الحديث", fileKey: "mostalah12", fileUrl: null },
      { id: "s12_8", name: "أصول الفقه وتاريخ التشريع", fileKey: "osool12", fileUrl: null },
    ],
  },
];

export const DEFAULT_EDUCATIONAL: EduGrade[] = [
  {
    id: "edu_middle", name: "المرحلة الإعدادية (الصفوف 7 — 9)", level: "إعدادية",
    subjects: [
      { id: "e_m1", name: "اللغة العربية" },
      { id: "e_m2", name: "اللغة الإنكليزية" },
      { id: "e_m3", name: "اللغة الفرنسية" },
      { id: "e_m4", name: "الرياضيات" },
      { id: "e_m5", name: "الاجتماعيات" },
      { id: "e_m6", name: "علم الأحياء والأرض" },
      { id: "e_m7", name: "الفيزياء والكيمياء" },
      { id: "e_m8", name: "تكنولوجيا المعلومات والاتصالات" },
    ],
  },
  {
    id: "edu_10", name: "الصف الأول الثانوي الشرعي العلمي", level: "ثانوية",
    subjects: [
      { id: "e_10_1", name: "اللغة العربية" },
      { id: "e_10_2", name: "اللغة الإنكليزية" },
      { id: "e_10_3", name: "اللغة الفرنسية" },
      { id: "e_10_4", name: "الرياضيات" },
      { id: "e_10_5", name: "التاريخ" },
      { id: "e_10_6", name: "الجغرافيا" },
      { id: "e_10_7", name: "الفلسفة" },
      { id: "e_10_8", name: "علم الأحياء والأرض" },
      { id: "e_10_9", name: "الفيزياء" },
      { id: "e_10_10", name: "الكيمياء" },
      { id: "e_10_11", name: "تكنولوجيا المعلومات والاتصالات" },
    ],
  },
  {
    id: "edu_11", name: "الصف الثاني الثانوي الشرعي العلمي", level: "ثانوية",
    subjects: [
      { id: "e_11_1", name: "اللغة العربية" },
      { id: "e_11_2", name: "اللغة الإنكليزية" },
      { id: "e_11_3", name: "اللغة الفرنسية" },
      { id: "e_11_4", name: "الرياضيات" },
      { id: "e_11_5", name: "الفلسفة" },
      { id: "e_11_6", name: "علم الأحياء والأرض" },
      { id: "e_11_7", name: "الفيزياء" },
      { id: "e_11_8", name: "الكيمياء" },
      { id: "e_11_9", name: "تكنولوجيا المعلومات والاتصالات" },
    ],
  },
  {
    id: "edu_12", name: "الصف الثالث الثانوي الشرعي العلمي", level: "ثانوية",
    subjects: [
      { id: "e_12_1", name: "اللغة العربية" },
      { id: "e_12_2", name: "اللغة الإنكليزية" },
      { id: "e_12_3", name: "اللغة الفرنسية" },
      { id: "e_12_4", name: "الرياضيات" },
      { id: "e_12_5", name: "علم الأحياء" },
      { id: "e_12_6", name: "الفيزياء" },
      { id: "e_12_7", name: "الكيمياء" },
    ],
  },
];

export function loadSharia(): CurriculumGrade[] {
  try {
    const stored = localStorage.getItem("curriculum_sharia");
    if (stored) return JSON.parse(stored);
  } catch { /* */ }
  return DEFAULT_SHARIA;
}

export function saveSharia(data: CurriculumGrade[]) {
  localStorage.setItem("curriculum_sharia", JSON.stringify(data));
}

export function loadEducational(): EduGrade[] {
  try {
    const stored = localStorage.getItem("curriculum_educational");
    if (stored) return JSON.parse(stored);
  } catch { /* */ }
  return DEFAULT_EDUCATIONAL;
}

export function saveEducational(data: EduGrade[]) {
  localStorage.setItem("curriculum_educational", JSON.stringify(data));
}
