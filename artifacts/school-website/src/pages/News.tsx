import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Newspaper, Camera, Download, X } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] as any },
  }),
};

const allNews = [
  { id: 1, category: "أخبار", date: "١٥ آذار ٢٠٢٦", title: "انطلاق الفصل الدراسي الثاني", desc: "استقبلت ثانوية زيد بن حارثة طلابها مع بداية الفصل الثاني بأنشطة ترحيبية متنوعة وورش عمل تحفيزية نظّمها فريق التربية والإرشاد في الثانوية.", emoji: "📚", full: "استقبلت ثانوية زيد بن حارثة طلابها مع بداية الفصل الثاني من العام الدراسي 2025-2026 بأجواء إيمانية متميزة. وقد افتُتح الفصل بتلاوة من كتاب الله الكريم، ثم كلمة توجيهية من المدير عن أهمية الاستمرار في طلب العلم وبذل الجهد. وقد تضمّن اليوم الأول ورش عمل تحفيزية لمساعدة الطلاب على وضع أهدافهم للفصل الجديد." },
  { id: 2, category: "فعاليات", date: "٢ شباط ٢٠٢٦", title: "مسابقة حفظ القرآن الكريم", desc: "تألق طلابنا في المسابقة السنوية لحفظ القرآن الكريم وحصدوا المراتب الأولى على مستوى المنطقة، وكان يوماً مشرفاً.", emoji: "📿", full: "في يوم مشهود، أقامت ثانوية زيد بن حارثة مسابقتها السنوية لحفظ القرآن الكريم، وقد شارك فيها جميع طلاب الثانوية في أجواء ايمانية رائعة. وقد تفوق طلابنا وحصدوا المراتب الأولى على مستوى منطقة ريف دمشق، وذلك شهادة على الجهد المبذول في حفظ كتاب الله الكريم وتلاوته." },
  { id: 3, category: "ندوات", date: "١٠ كانون الثاني ٢٠٢٦", title: "ندوة علمية حول الوسطية في الإسلام", desc: "نظّمت الثانوية ندوة علمية بمشاركة نخبة من العلماء والمشايخ حول أهمية الوسطية والاعتدال في الإسلام.", emoji: "🎤", full: "نظّمت ثانوية زيد بن حارثة الشرعية ندوة علمية موسّعة تحت عنوان 'الوسطية في الإسلام: مفهومها وأهميتها'، بمشاركة نخبة من العلماء والمشايخ والأكاديميين. وقد أسهمت الندوة في توعية الطلاب بأهمية الاعتدال والوسطية وتجنّب الغلو والتطرف، وكانت جلسة علمية ثرية بالمعلومات والنقاشات الهادفة." },
  { id: 4, category: "أخبار", date: "٥ كانون الأول ٢٠٢٥", title: "حفل التخرج السنوي للدفعة الأولى", desc: "بكل فخر واعتزاز، احتفلنا بتخرج الدفعة الأولى من طلاب ثانوية زيد بن حارثة الشرعية.", emoji: "🎓", full: "في أجواء احتفالية مهيبة، أقامت ثانوية زيد بن حارثة الشرعية حفل تخرج دفعتها الأولى من الطلاب الذين أتمّوا مسيرتهم التعليمية بنجاح. وقد شهد الحفل كلمات مؤثرة من الطلاب المتخرجين وأولياء أمورهم والمعلمين، وتوزيع الشهادات والجوائز، ودعاء مؤثر ختم به الحفل." },
  { id: 5, category: "فعاليات", date: "١ تشرين الثاني ٢٠٢٥", title: "يوم المعلم — وفاء وعرفان", desc: "احتفلت الثانوية بيوم المعلم في أجواء محبة وتقدير للمعلمين الكرام الذين يبذلون جهدهم في خدمة الطلاب.", emoji: "👨‍🏫", full: "في الخامس من تشرين الثاني، أحيت ثانوية زيد بن حارثة يوم المعلم بفعاليات متنوعة تُعبّر عن وفاء الطلاب وتقديرهم لأساتذتهم الكرام. وقد شملت الفعاليات تقديم الهدايا والشهادات التقديرية، وكلمات شكر من الطلاب، وأمسية ثقافية جميلة." },
  { id: 6, category: "أخبار", date: "١٥ أيلول ٢٠٢٥", title: "افتتاح العام الدراسي الجديد", desc: "بسم الله والصلاة على رسول الله، انطلق العام الدراسي 2025-2026 في ثانوية زيد بن حارثة الشرعية.", emoji: "🏫", full: "بدأ العام الدراسي الجديد في ثانوية زيد بن حارثة بافتتاح رسمي بحضور إدارة الثانوية والهيئة التدريسية وأولياء الأمور. وقد اتسم اليوم الأول بالأجواء الإيمانية والحماس والعزيمة لسنة دراسية ناجحة بإذن الله." },
];

const galleryFolders = [
  { label: "حفل التخرج ٢٠٢٥", emoji: "🎓", count: 24, color: "from-[#009D43] to-[#005a25]" },
  { label: "مسابقة القرآن الكريم", emoji: "📿", count: 18, color: "from-[#76005A] to-[#4a0038]" },
  { label: "يوم المعلم", emoji: "👨‍🏫", count: 12, color: "from-amber-500 to-amber-700" },
  { label: "الرحلة السنوية", emoji: "🏕️", count: 30, color: "from-blue-500 to-blue-700" },
  { label: "المعسكر الصيفي", emoji: "⛺", count: 20, color: "from-emerald-500 to-emerald-700" },
  { label: "نشاط بيئي", emoji: "🌿", count: 15, color: "from-teal-500 to-teal-700" },
];

const categories = ["الكل", "أخبار", "فعاليات", "ندوات"];
type Tab = "الأخبار" | "معرض الصور";

export default function News() {
  const [activeTab, setActiveTab] = useState<Tab>("الأخبار");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [selectedNews, setSelectedNews] = useState<typeof allNews[0] | null>(null);

  const filtered = allNews.filter(n => activeCategory === "الكل" || n.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#009D43] to-[#005a25] py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-5">
            <Newspaper className="w-16 h-16 mx-auto text-yellow-300 mb-2" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-4xl md:text-5xl font-black mb-3">
            الأخبار والفعاليات
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-white/85 text-xl">
            تابعوا آخر مستجدات ثانوية زيد بن حارثة الشرعية
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tab switcher */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
            {(["الأخبار", "معرض الصور"] as Tab[]).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? "bg-white text-[#009D43] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                {tab === "الأخبار" ? <><Newspaper className="w-4 h-4 inline ml-1" />{tab}</> : <><Camera className="w-4 h-4 inline ml-1" />{tab}</>}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "الأخبار" ? (
            <motion.div key="news" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              {/* Category filter */}
              <div className="flex flex-wrap gap-2 justify-center mb-10">
                {categories.map((cat) => (
                  <button key={cat} onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${activeCategory === cat ? "bg-[#009D43] text-white border-[#009D43]" : "bg-white text-gray-600 border-gray-200 hover:border-[#009D43]"}`}>
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-5 max-w-3xl mx-auto">
                {filtered.map((item, i) => (
                  <motion.div key={item.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setSelectedNews(item)}>
                    <div className="flex items-start gap-4">
                      <div className="text-4xl flex-shrink-0">{item.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#009D43]/10 text-[#009D43]">{item.category}</span>
                          <span className="text-xs text-gray-400 flex items-center gap-1 flex-shrink-0"><Calendar className="w-3 h-3" />{item.date}</span>
                        </div>
                        <h3 className="text-lg font-black text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                        <button className="text-[#009D43] text-sm font-bold mt-3 hover:underline">اقرأ المزيد ←</button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="gallery" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {galleryFolders.map((folder, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${folder.color} p-8 text-center cursor-pointer hover:scale-[1.02] transition-transform group`}
                    onClick={() => alert("سيتم إضافة الصور قريباً")}>
                    <div className="text-5xl mb-3">{folder.emoji}</div>
                    <p className="font-black text-white text-lg">{folder.label}</p>
                    <div className="flex items-center justify-center gap-1 mt-2 text-white/80 text-sm">
                      <Download className="w-4 h-4" />{folder.count} صورة
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* News Detail Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setSelectedNews(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl relative"
              onClick={e => e.stopPropagation()}>
              <button onClick={() => setSelectedNews(null)} className="absolute top-4 left-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <X className="w-4 h-4 text-gray-600" />
              </button>
              <div className="text-5xl mb-4 text-center">{selectedNews.emoji}</div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#009D43]/10 text-[#009D43]">{selectedNews.category}</span>
                <span className="text-xs text-gray-400">{selectedNews.date}</span>
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-4">{selectedNews.title}</h2>
              <p className="text-gray-700 leading-relaxed text-sm">{selectedNews.full}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
