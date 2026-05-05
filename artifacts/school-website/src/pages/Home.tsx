import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";
import { BookOpen, Users, Award, GraduationCap, Heart, Star, Download, MapPin, Camera, Share2, ChevronRight, Newspaper, Calendar, X } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] as any },
  }),
};

const stats = [
  { value: "+٢", label: "عاماً من العطاء" },
  { value: "+١٠٠", label: "طالب متميز" },
  { value: "٩٨٪", label: "نسبة النجاح" },
  { value: "+٢٠", label: "معلماً متخصصاً" },
];

function getSchoolInfo(key: string) {
  try {
    const data = JSON.parse(localStorage.getItem("schoolInfo") || "{}");
    return data[key] || null;
  } catch { return null; }
}

function InfoModal({ title, infoKey, onClose }: { title: string; infoKey: string; onClose: () => void }) {
  const info = getSchoolInfo(infoKey);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl relative"
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 left-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
          <X className="w-4 h-4 text-gray-600" />
        </button>
        <h2 className="text-2xl font-black text-gray-900 mb-4">{title}</h2>
        {info ? (
          <div>
            {info.description && <p className="text-gray-700 leading-relaxed mb-4">{info.description}</p>}
            {info.items?.length > 0 && (
              <ul className="space-y-2">
                {info.items.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#009D43] flex-shrink-0 mt-1.5" />{item}
                  </li>
                ))}
              </ul>
            )}
            {info.imageUrl && <img src={info.imageUrl} alt={title} className="w-full rounded-xl mt-4 object-cover" />}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">المحتوى قيد الإضافة من قبل الإدارة</p>
        )}
      </motion.div>
    </motion.div>
  );
}

const features = [
  {
    icon: <BookOpen className="w-7 h-7 text-[#009D43]" />,
    title: "المنهج الشرعي",
    desc: "المنهج الشرعي المعتمد من وزارة الأوقاف المتكامل لتخريج أجيال راسخة في العلم الشرعي",
    action: "curriculum",
    actionLabel: "تصفح المنهج",
    actionHref: "/curriculum",
  },
  {
    icon: <GraduationCap className="w-7 h-7 text-[#009D43]" />,
    title: "المنهج التربوي",
    desc: "المنهج المعتمد من وزارة التربية والتعليم لضمان التفوق الأكاديمي والانفتاح على علوم العصر",
    action: "curriculum",
    actionLabel: "تصفح المنهج",
    actionHref: "/curriculum",
  },
  {
    icon: <Users className="w-7 h-7 text-[#009D43]" />,
    title: "بيئة تربوية آمنة",
    desc: "بيئة تعليمية محفزة تنمي شخصية الطالب وتبني القيم الإسلامية الأصيلة",
    action: null,
  },
  {
    icon: <Award className="w-7 h-7 text-[#009D43]" />,
    title: "إنجازات متميزة",
    desc: "سجل حافل بالنتائج المشرفة والمتفوقين على مستوى الشهادات الرسمية",
    action: "modal",
    infoKey: "achievements",
  },
  {
    icon: <Heart className="w-7 h-7 text-[#009D43]" />,
    title: "تربية روحية",
    desc: "برامج روحية وتزكوية تصقل النفس وتعمق الارتباط بالقرآن الكريم",
    action: "modal",
    infoKey: "spiritual",
  },
  {
    icon: <Star className="w-7 h-7 text-[#009D43]" />,
    title: "أنشطة متنوعة",
    desc: "أنشطة لا صفية ثرية تنمي المواهب وتعزز العمل الجماعي والقيادة",
    action: "modal",
    infoKey: "activities",
  },
];

const newsItems = [
  { category: "أخبار", date: "١٥ آذار ٢٠٢٦", title: "انطلاق الفصل الدراسي الثاني", desc: "استقبلت الثانوية طلابها مع بداية الفصل الثاني بأنشطة ترحيبية متنوعة وورش عمل تحفيزية.", emoji: "📚" },
  { category: "فعاليات", date: "٢ شباط ٢٠٢٦", title: "مسابقة حفظ القرآن الكريم", desc: "تألق طلابنا في المسابقة السنوية لحفظ القرآن الكريم وحصدوا المراتب الأولى على مستوى المنطقة.", emoji: "📿" },
  { category: "ندوات", date: "١٠ كانون الثاني ٢٠٢٦", title: "ندوة علمية حول الوسطية في الإسلام", desc: "نظّمت الثانوية ندوة علمية بمشاركة نخبة من العلماء والمشايخ.", emoji: "🎤" },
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

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("أخبار");
  const [modalInfo, setModalInfo] = useState<{ title: string; infoKey: string } | null>(null);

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
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-[#009D43] via-[#007a34] to-[#005a25]" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center w-full">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-4">
            <img src="/zayd-logo.png" alt="شعار ثانوية زيد بن حارثة" className="h-32 w-auto mx-auto object-contain drop-shadow-2xl" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="mb-4">
            <img src="/zayd-name.png" alt="ثانوية الصحابي زيد بن حارثة الشرعية"
              className="h-14 w-auto mx-auto object-contain drop-shadow-xl"
              style={{ filter: "drop-shadow(0 0 20px rgba(255,255,255,0.3))" }} />
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
            منارة تعليمية رائدة تخرج أجيالاً تجمع بين فقه الشريعة وعلوم العصر
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions" className="px-8 py-4 bg-white text-[#009D43] font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg text-base">انتسب إلينا</Link>
            <Link href="/donate" className="px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-xl hover:bg-yellow-300 transition-all shadow-lg text-base">ادعمنا ❤️</Link>
          </motion.div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center">
                <div className="text-4xl font-black text-[#009D43] mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4} className="flex justify-center mt-8">
            <Link href="/about" className="px-7 py-3 border-2 border-[#009D43] text-[#009D43] font-bold rounded-xl hover:bg-[#009D43] hover:text-white transition-all text-sm">
              اعرف أكثر عن ثانويتنا
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">رسالتنا</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">نبني أجيالاً على أسس راسخة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              نؤمن بأن التعليم الحقيقي هو الذي يوازن بين الأصالة والمعاصرة، فيخرج جيلاً مسلحاً بالعلم والإيمان والفكر النقدي
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-[#009D43]/10 rounded-xl flex items-center justify-center mb-4">{feature.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{feature.desc}</p>
                {feature.action === "curriculum" && feature.actionHref && (
                  <Link href={feature.actionHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#009D43] hover:underline">
                    <ChevronRight className="w-4 h-4" />{feature.actionLabel}
                  </Link>
                )}
                {feature.action === "modal" && feature.infoKey && (
                  <button onClick={() => setModalInfo({ title: feature.title, infoKey: feature.infoKey! })}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#009D43] hover:underline">
                    <ChevronRight className="w-4 h-4" />اعرف أكثر
                  </button>
                )}
              </motion.div>
            ))}
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={6} className="flex justify-center mt-8">
            <Link href="/curriculum" className="inline-flex items-center gap-2 px-7 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
              <BookOpen className="w-4 h-4" />تصفح المناهج والكتب
            </Link>
          </motion.div>
        </div>
      </section>

      {/* News */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-[#76005A]/10 text-[#76005A] rounded-full text-sm font-bold mb-4">الأخبار والفعاليات</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">آخر المستجدات</h2>
            <p className="text-gray-600 max-w-xl mx-auto">تابعوا أحدث أخبار وفعاليات ثانوية زيد بن حارثة</p>
          </motion.div>
          <div className="flex justify-center mb-8">
            <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
              {(["أخبار", "فعاليات", "معرض الصور"] as Tab[]).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? "bg-white text-[#009D43] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                  {tab === "أخبار" && <Newspaper className="w-4 h-4 inline ml-1" />}
                  {tab === "فعاليات" && <Calendar className="w-4 h-4 inline ml-1" />}
                  {tab === "معرض الصور" && <Camera className="w-4 h-4 inline ml-1" />}
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            {activeTab !== "معرض الصور" ? (
              <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                className="space-y-4 max-w-3xl mx-auto">
                {newsItems.map((item, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#009D43]/10 text-[#009D43]">{item.category}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar className="w-3 h-3" />{item.date}</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.desc}</p>
                    <Link href="/news" className="text-[#009D43] text-sm font-bold hover:underline">اقرأ المزيد ←</Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="gallery" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryFolders.map((folder, i) => (
                  <motion.button key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    onClick={() => alert("سيتم إضافة الصور قريباً")}
                    className="bg-gray-50 hover:bg-[#009D43]/5 border-2 border-gray-200 hover:border-[#009D43]/30 rounded-2xl p-6 text-center transition-all group">
                    <div className="text-4xl mb-3">{folder.emoji}</div>
                    <p className="font-bold text-gray-900 text-sm group-hover:text-[#009D43] transition-colors">{folder.label}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1"><Download className="w-3 h-3" />{folder.count} صورة</p>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4} className="flex justify-center mt-8">
            <Link href="/news" className="px-7 py-3 border-2 border-[#76005A] text-[#76005A] font-bold rounded-xl hover:bg-[#76005A] hover:text-white transition-all text-sm">
              عرض جميع الأخبار
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4"><MapPin className="w-4 h-4" />موقعنا</span>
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

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#76005A] to-[#9a0075] rounded-3xl p-10 md:p-14 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")` }} />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black mb-4">انضم إلى عائلة زيد بن حارثة</h2>
              <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">باب الانتساب مفتوح لأبنائكم الراغبين في نهل العلم الشرعي والأكاديمي</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/admissions" className="inline-block px-10 py-4 bg-white text-[#76005A] font-black rounded-xl hover:bg-gray-50 transition-all shadow-lg text-base">انتسب إلينا</Link>
                <Link href="/donate" className="inline-block px-10 py-4 bg-yellow-400 text-gray-900 font-black rounded-xl hover:bg-yellow-300 transition-all shadow-lg text-base">ادعمنا ❤️</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Modal */}
      <AnimatePresence>
        {modalInfo && <InfoModal title={modalInfo.title} infoKey={modalInfo.infoKey} onClose={() => setModalInfo(null)} />}
      </AnimatePresence>
    </div>
  );
}
