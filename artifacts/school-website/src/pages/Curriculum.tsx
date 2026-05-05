import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, ChevronDown, ChevronUp, Download, Eye, ExternalLink, FileText } from "lucide-react";
import { loadSharia, loadEducational, type CurriculumGrade, type EduGrade } from "@/data/curriculum";
import { getFileUrl, listFileKeys } from "@/lib/fileStorage";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

function PdfCard({ subject, color }: { subject: { id: string; name: string; fileKey: string; fileUrl: string | null }; color: string }) {
  const hasFile = !!subject.fileUrl;
  return (
    <div className={`bg-white rounded-2xl border-2 overflow-hidden transition-all ${hasFile ? "border-gray-200 hover:border-[#009D43]/40 hover:shadow-md" : "border-dashed border-gray-200 opacity-60"}`}>
      <div className="h-32 bg-gray-50 flex flex-col items-center justify-center relative overflow-hidden">
        {hasFile ? (
          <>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-20 rounded-lg shadow-md flex flex-col overflow-hidden" style={{ background: color }}>
                <div className="flex-1 bg-white/90 flex items-center justify-center">
                  <FileText className="w-6 h-6" style={{ color }} />
                </div>
                <div className="h-5 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">PDF</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center">
            <FileText className="w-10 h-10 text-gray-300 mx-auto mb-1" />
            <p className="text-xs text-gray-400">قيد الإضافة</p>
          </div>
        )}
      </div>
      <div className="p-3">
        <p className="text-sm font-bold text-gray-800 text-center mb-3 leading-tight">{subject.name}</p>
        {hasFile ? (
          <div className="flex gap-2">
            <a href={subject.fileUrl!} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold text-white rounded-xl transition-all"
              style={{ backgroundColor: color }}>
              <Eye className="w-3 h-3" />تصفح
            </a>
            <a href={subject.fileUrl!} download={`${subject.fileKey}.pdf`}
              className="flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold rounded-xl border-2 transition-all hover:bg-gray-50"
              style={{ color, borderColor: color }}>
              <Download className="w-3 h-3" />تنزيل
            </a>
          </div>
        ) : (
          <div className="flex">
            <span className="flex-1 flex items-center justify-center py-2 text-xs font-medium text-gray-400 bg-gray-100 rounded-xl">غير متوفر بعد</span>
          </div>
        )}
      </div>
    </div>
  );
}

function GradeAccordion({ grade, color }: { grade: CurriculumGrade & { resolvedSubjects?: any[] }; color: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition-colors text-right">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: color + "20" }}>
            <BookOpen className="w-4 h-4" style={{ color }} />
          </div>
          <div>
            <h3 className="font-black text-gray-900 text-sm">{grade.name}</h3>
            <p className="text-xs text-gray-500">{grade.subjects.length} مادة</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded-full text-xs font-bold`}
            style={{ backgroundColor: color + "15", color }}>{grade.level}</span>
          {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }}>
            <div className="p-4 pt-0 bg-gray-50 border-t border-gray-100">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-4">
                {(grade.resolvedSubjects || grade.subjects).map((subj: any, i: number) => (
                  <motion.div key={subj.id} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                    <PdfCard subject={subj} color={color} />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EduGradeAccordion({ grade }: { grade: EduGrade }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition-colors text-right">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#76005A]/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-[#76005A]" />
          </div>
          <div>
            <h3 className="font-black text-gray-900 text-sm">{grade.name}</h3>
            <p className="text-xs text-gray-500">{grade.subjects.length} مادة</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-[#76005A]/10 text-[#76005A] rounded-full text-xs font-bold">{grade.level}</span>
          {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3 }}>
            <div className="p-5 pt-0 bg-gray-50 border-t border-gray-100">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-4">
                {grade.subjects.map((subj, i) => (
                  <motion.div key={subj.id} custom={i} initial="hidden" animate="visible" variants={fadeUp}
                    className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                    <div className="text-2xl mb-2">📗</div>
                    <p className="text-xs font-bold text-gray-800">{subj.name}</p>
                  </motion.div>
                ))}
              </div>
              <a href="https://curricula.moed.gov.sy/classes" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-[#76005A] text-white font-bold rounded-xl hover:bg-[#9a0075] transition-all text-sm shadow-sm">
                <ExternalLink className="w-4 h-4" />تصفح وتنزيل المواد من وزارة التربية
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Curriculum() {
  const [activeTab, setActiveTab] = useState<"sharia" | "educational">("sharia");
  const [sharia, setSharia] = useState<CurriculumGrade[]>([]);
  const [educational, setEducational] = useState<EduGrade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const shariaData = loadSharia();
    const eduData = loadEducational();
    setEducational(eduData);

    (async () => {
      const idbKeys = await listFileKeys();
      const resolved = await Promise.all(
        shariaData.map(async (grade) => ({
          ...grade,
          resolvedSubjects: await Promise.all(
            grade.subjects.map(async (subj) => {
              if (subj.fileUrl) return subj;
              if (idbKeys.includes(subj.fileKey)) {
                const url = await getFileUrl(subj.fileKey);
                return { ...subj, fileUrl: url };
              }
              return subj;
            })
          ),
        }))
      );
      setSharia(resolved as CurriculumGrade[]);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-bl from-[#009D43] to-[#005a25] py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="mb-4">
            <BookOpen className="w-14 h-14 mx-auto text-yellow-300" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-4xl md:text-5xl font-black mb-3">
            المناهج والكتب الدراسية
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-white/85 text-lg max-w-2xl mx-auto">
            تصفح وتنزيل مناهج ثانوية زيد بن حارثة الشرعية — المنهجان الشرعي والتربوي
          </motion.p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center mb-10">
          <div className="flex bg-gray-100 rounded-2xl p-1.5 gap-1.5">
            <button onClick={() => setActiveTab("sharia")}
              className={`px-8 py-3 rounded-xl text-sm font-black transition-all ${activeTab === "sharia" ? "bg-[#009D43] text-white shadow-md" : "text-gray-600 hover:text-gray-800"}`}>
              📖 المنهج الشرعي
            </button>
            <button onClick={() => setActiveTab("educational")}
              className={`px-8 py-3 rounded-xl text-sm font-black transition-all ${activeTab === "educational" ? "bg-[#76005A] text-white shadow-md" : "text-gray-600 hover:text-gray-800"}`}>
              📚 المنهج التربوي
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "sharia" ? (
            <motion.div key="sharia" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <div className="mb-6 bg-[#009D43]/5 border border-[#009D43]/20 rounded-2xl p-5">
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>المنهج الشرعي المعتمد من وزارة الأوقاف</strong> المتكامل لتخريج أجيال راسخة في العلم الشرعي.
                  يشمل المرحلتين الإعدادية (الصفوف 7-9) والثانوية (الصفوف 10-12).
                  انقر على الصف لعرض مواده وتصفح الكتب.
                </p>
              </div>
              {loading ? (
                <div className="space-y-4 animate-pulse">{[1, 2, 3].map(i => <div key={i} className="h-20 bg-gray-100 rounded-2xl" />)}</div>
              ) : (
                <div className="space-y-4">
                  {sharia.map((grade) => (
                    <GradeAccordion key={grade.id} grade={grade as any} color="#009D43" />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="edu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <div className="mb-6 bg-[#76005A]/5 border border-[#76005A]/20 rounded-2xl p-5">
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>المنهج المعتمد من وزارة التربية والتعليم</strong> لضمان التفوق الأكاديمي والانفتاح على علوم العصر.
                  يمكن تصفح وتنزيل الكتب مباشرة من الموقع الرسمي لوزارة التربية.
                </p>
                <a href="https://curricula.moed.gov.sy/classes" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 px-5 py-2.5 bg-[#76005A] text-white font-bold rounded-xl hover:bg-[#9a0075] transition-all text-sm">
                  <ExternalLink className="w-4 h-4" />الموقع الرسمي لوزارة التربية
                </a>
              </div>
              <div className="space-y-4">
                {educational.map((grade) => (
                  <EduGradeAccordion key={grade.id} grade={grade} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex justify-center">
          <Link href="/admissions" className="inline-flex items-center gap-2 px-8 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
            الانتساب للثانوية
          </Link>
        </div>
      </div>
    </div>
  );
}
