import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Share2, Calendar, Newspaper, Camera, Download, ChevronDown, ChevronUp } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

const values = [
  { title: "الإخلاص", desc: "نسعى لرضا الله في كل عمل تعليمي وتربوي" },
  { title: "الإتقان", desc: "نلتزم بأعلى معايير الجودة في التعليم والتربية" },
  { title: "الانتماء", desc: "نغرس الهوية الإسلامية والوطنية في نفوس الطلاب" },
  { title: "التعاون", desc: "نبني شراكة حقيقية بين الأسرة والثانوية والمجتمع" },
];

const stats = [
  { value: "+٢", label: "عاماً من العطاء" },
  { value: "+١٠٠", label: "طالب متميز" },
  { value: "٩٨٪", label: "نسبة النجاح" },
  { value: "+٢٠", label: "معلماً متخصصاً" },
];

const shariaCurriculum8 = [
  "علوم القرآن الكريم والتجويد",
  "الحديث النبوي الشريف",
  "الفقه الإسلامي",
  "العقيدة والتوحيد",
  "السيرة النبوية",
  "الأخلاق والآداب الإسلامية",
  "اللغة العربية الشرعية",
  "التفسير القرآني",
];

const curriculum = [
  {
    title: "المنهج الشرعي",
    subtitle: "وزارة الأوقاف والشؤون الإسلامية",
    color: "#009D43",
    subjects: shariaCurriculum8,
    desc: "منهج شامل يُعمّق الانتماء للإسلام ويُرسّخ أصول الفقه والشريعة، مُعتمد من وزارة الأوقاف والشؤون الإسلامية.",
    expandable: true,
    expandNote: "المرحلة الثانوية (١١ مادة) — قريباً",
  },
  {
    title: "المنهج التربوي",
    subtitle: "وزارة التربية الوطنية",
    color: "#76005A",
    subjects: ["اللغة العربية والآداب", "اللغات الأجنبية (إنجليزي - فرنسي)", "الرياضيات والعلوم", "التاريخ والجغرافيا", "التكنولوجيا والمعلوماتية", "التربية الوطنية والمدنية"],
    desc: "المنهج الرسمي المعتمد من وزارة التربية، يضمن تأهيل الطالب للامتحانات الرسمية ومتطلبات التعليم الجامعي.",
    expandable: false,
    expandNote: "",
  },
];

const newsItems = [
  { category: "أخبار", date: "١٥ آذار ٢٠٢٦", title: "انطلاق الفصل الدراسي الثاني", desc: "استقبلت الثانوية طلابها مع بداية الفصل الثاني بأنشطة ترحيبية متنوعة وورش عمل تحفيزية.", emoji: "📚" },
  { category: "فعاليات", date: "٢ شباط ٢٠٢٦", title: "مسابقة حفظ القرآن الكريم", desc: "تألق طلابنا في المسابقة السنوية لحفظ القرآن الكريم وحصدوا المراتب الأولى على مستوى المنطقة.", emoji: "📿" },
  { category: "ندوات", date: "١٠ كانون الثاني ٢٠٢٦", title: "ندوة علمية حول الوسطية في الإسلام", desc: "نظّمت الثانوية ندوة علمية بمشاركة نخبة من العلماء والمشايخ حول أهمية الوسطية والاعتدال.", emoji: "🎤" },
];

const galleryFolders = [
  { label: "حفل التخرج ٢٠٢٥", emoji: "🎓", count: 24 },
  { label: "مسابقة القرآن الكريم", emoji: "📿", count: 18 },
  { label: "يوم المعلم", emoji: "👨‍🏫", count: 12 },
  { label: "الرحلة السنوية", emoji: "🏕️", count: 30 },
  { label: "المعسكر الصيفي", emoji: "⛺", count: 20 },
  { label: "نشاط بيئي", emoji: "🌿", count: 15 },
];

type Tab = "أخبار" | "فعاليات" | "معرض الصور";

export default function About() {
  const [expandedCurriculum, setExpandedCurriculum] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("أخبار");

  const handleShareLocation = async () => {
    const url = "https://maps.google.com/?q=33.812000,36.556306";
    try {
      if (navigator.share) await navigator.share({ title: "موقع ثانوية زيد بن حارثة", url });
      else { await navigator.clipboard.writeText(url); alert("تم نسخ رابط الموقع!"); }
    } catch { /* cancelled */ }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#009D43] to-[#005a25] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-6">
            <img src="/zayd-logo.png" alt="شعار الثانوية" className="h-28 w-auto mx-auto object-contain drop-shadow-xl" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-4xl md:text-5xl font-black mb-4">
            عن ثانويتنا
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-white/85 text-xl leading-relaxed">
            منذ تأسيسها، تسعى ثانوية زيد بن حارثة الشرعية إلى أن تكون مرجعاً تربوياً رائداً يجمع بين الأصالة والحداثة
          </motion.p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">قصتنا</span>
              <h2 className="text-3xl font-black text-gray-900 mb-5 leading-tight">مسيرة علم وإيمان في خدمة الأجيال</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  تأسست ثانوية زيد بن حارثة الشرعية عام <strong>٢٠٢٤</strong> بقرار من <strong>وزارة الأوقاف والشؤون الإسلامية</strong>، في <strong>عين التينة</strong>،
                  لتكون صرحاً علمياً وتربوياً يجمع بين العلم الشرعي الأصيل والمعرفة الأكاديمية المعاصرة.
                </p>
                <p>
                  كانت في الأصل تُعرف بـ <strong>«ثانوية الصحابي الجليل أبي بكر الصديق الشرعية للبنين والبنات في عين التينة»</strong>،
                  ثم قُسّمت إلى قسمين: قسم للبنين وهو <strong>ثانوية زيد بن حارثة الشرعية للبنين</strong> في عين التينة،
                  وقسم للبنات <span className="text-gray-400">(قيد الإنشاء — قريباً بإذن الله)</span>.
                </p>
                <p>
                  سُمّيت الثانوية باسم الصحابي الجليل زيد بن حارثة رضي الله عنه، وهو من أوائل من اعتنق الإسلام وكان مقرباً من النبي محمد ﷺ،
                  ليكون نموذجاً يُحتذى به في الولاء والعلم والشجاعة.
                </p>
                <p>
                  تضم الثانوية كوكبة من المعلمين المؤهلين الذين يؤمنون بأن التعليم رسالة قبل أن يكون مهنة،
                  ويعملون على تهيئة بيئة مثلى للنمو العلمي والروحي لكل طالب.
                </p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="bg-gradient-to-bl from-[#009D43]/5 to-[#76005A]/5 rounded-3xl p-8 border border-gray-100">
              <h3 className="text-2xl font-black text-gray-900 mb-6">قيمنا ومبادئنا</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {values.map((val, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-[#009D43] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{val.title}</div>
                      <div className="text-sm text-gray-600 mt-0.5">{val.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-12 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center">
                <div className="text-4xl font-black text-[#009D43] mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">المناهج الدراسية</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">منهجان متكاملان لتكوين شخصية متوازنة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">نفخر بتبنّينا منهجاً ثنائياً معتمداً من وزارتَي الأوقاف والتربية</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {curriculum.map((curr, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="h-2" style={{ backgroundColor: curr.color }} />
                <div className="p-8">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-2xl font-black" style={{ color: curr.color }}>{curr.title}</h3>
                    {curr.expandable && (
                      <button onClick={() => setExpandedCurriculum(expandedCurriculum === i ? null : i)}
                        className="flex items-center gap-1 text-xs font-bold transition-colors" style={{ color: curr.color }}>
                        اعرف أكثر {expandedCurriculum === i ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 font-medium mb-4">{curr.subtitle}</p>
                  <p className="text-gray-700 text-sm leading-relaxed mb-6">{curr.desc}</p>
                  <ul className="space-y-2">
                    {curr.subjects.map((subj, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: curr.color }} />{subj}
                      </li>
                    ))}
                  </ul>
                  <AnimatePresence>
                    {curr.expandable && expandedCurriculum === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <p className="text-xs font-bold text-gray-400 mt-4 pt-4 border-t border-gray-100">{curr.expandNote}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center">
            <Link href="/admissions" className="inline-flex items-center gap-2 px-7 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
              <Download className="w-4 h-4" />تصفح المناهج والكتب
            </Link>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-[#76005A]/10 text-[#76005A] rounded-full text-sm font-bold mb-4">الأخبار والفعاليات</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">آخر المستجدات</h2>
          </motion.div>
          <div className="flex justify-center mb-8">
            <div className="flex bg-gray-200 rounded-xl p-1 gap-1">
              {(["أخبار", "فعاليات", "معرض الصور"] as Tab[]).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? "bg-white text-[#009D43] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            {activeTab !== "معرض الصور" ? (
              <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 max-w-3xl mx-auto">
                {newsItems.map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#009D43]/10 text-[#009D43]">{item.category}</span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryFolders.map((folder, i) => (
                  <button key={i} onClick={() => alert("سيتم إضافة الصور قريباً")}
                    className="bg-white hover:bg-[#009D43]/5 border-2 border-gray-200 hover:border-[#009D43]/30 rounded-2xl p-6 text-center transition-all group">
                    <div className="text-4xl mb-3">{folder.emoji}</div>
                    <p className="font-bold text-gray-900 text-sm group-hover:text-[#009D43] transition-colors">{folder.label}</p>
                    <p className="text-xs text-gray-400 mt-1">{folder.count} صورة</p>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />موقعنا
            </span>
            <h2 className="text-3xl font-black text-gray-900 mb-1">موقع الثانوية على الخريطة</h2>
            <p className="text-gray-500 text-sm">سوريا - ريف دمشق - عين التينة</p>
            <p className="text-gray-400 text-xs mt-0.5">بناء خالد خالد أبو الوليد</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <iframe title="موقع ثانوية زيد بن حارثة" src="https://maps.google.com/maps?q=33.812000,36.556306&z=15&output=embed" width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2} className="mt-4 flex justify-center gap-3 flex-wrap">
            <a href="https://maps.google.com/?q=33.812000,36.556306" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
              <MapPin className="w-4 h-4" />افتح في خرائط Google
            </a>
            <button onClick={handleShareLocation}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#009D43] text-[#009D43] font-bold rounded-xl hover:bg-[#009D43]/5 transition-all shadow-sm text-sm">
              <Share2 className="w-4 h-4" />مشاركة موقع الثانوية
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
