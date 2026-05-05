import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Share2, BookOpen, Users, Award, GraduationCap, Heart, Star, ChevronRight, Camera, Download, X } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.4, 0, 0.2, 1] as any },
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-lg w-full p-8 shadow-2xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 left-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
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
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">المحتوى قيد الإضافة من قبل الإدارة</p>
        )}
      </motion.div>
    </motion.div>
  );
}

const features = [
  { icon: <BookOpen className="w-7 h-7 text-[#009D43]" />, title: "المنهج الشرعي", desc: "المنهج الشرعي المعتمد من وزارة الأوقاف المتكامل لتخريج أجيال راسخة في العلم الشرعي", action: "curriculum", actionHref: "/curriculum" },
  { icon: <GraduationCap className="w-7 h-7 text-[#009D43]" />, title: "المنهج التربوي", desc: "المنهج المعتمد من وزارة التربية والتعليم لضمان التفوق الأكاديمي والانفتاح على علوم العصر", action: "curriculum", actionHref: "/curriculum" },
  { icon: <Users className="w-7 h-7 text-[#009D43]" />, title: "بيئة تربوية آمنة", desc: "بيئة تعليمية محفزة تنمي شخصية الطالب وتبني القيم الإسلامية الأصيلة", action: null },
  { icon: <Award className="w-7 h-7 text-[#009D43]" />, title: "إنجازات متميزة", desc: "سجل حافل بالنتائج المشرفة والمتفوقين على مستوى الشهادات الرسمية", action: "modal", infoKey: "achievements" },
  { icon: <Heart className="w-7 h-7 text-[#009D43]" />, title: "تربية روحية", desc: "برامج روحية وتزكوية تصقل النفس وتعمق الارتباط بالقرآن الكريم", action: "modal", infoKey: "spiritual" },
  { icon: <Star className="w-7 h-7 text-[#009D43]" />, title: "أنشطة متنوعة", desc: "أنشطة لا صفية ثرية تنمي المواهب وتعزز العمل الجماعي والقيادة", action: "modal", infoKey: "activities" },
];

const galleryFolders = [
  { label: "حفل التخرج ٢٠٢٥", emoji: "🎓", count: 24 },
  { label: "مسابقة القرآن الكريم", emoji: "📿", count: 18 },
  { label: "يوم المعلم", emoji: "👨‍🏫", count: 12 },
  { label: "الرحلة السنوية", emoji: "🏕️", count: 30 },
];

type Tab = "أخبار" | "فعاليات" | "معرض الصور";

export default function About() {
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
      <section className="bg-gradient-to-bl from-[#009D43] to-[#005a25] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-6">
            <img src="/zayd-logo.png" alt="شعار الثانوية" className="h-28 w-auto mx-auto object-contain drop-shadow-xl" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-4xl md:text-5xl font-black mb-4">عن ثانويتنا</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-white/85 text-xl leading-relaxed">
            منذ تأسيسها، تسعى ثانوية زيد بن حارثة الشرعية إلى أن تكون مرجعاً تربوياً رائداً يجمع بين الأصالة والحداثة
          </motion.p>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">قصتنا</span>
              <h2 className="text-3xl font-black text-gray-900 mb-5 leading-tight">مسيرة علم وإيمان في خدمة الأجيال</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  تأسست <strong>ثانوية زيد بن حارثة الشرعية للبنين</strong> في <strong>عين التينة</strong>، عام <strong>٢٠٢٤</strong> بقرار من <strong>وزارة الأوقاف</strong>،
                  لتكون صرحاً علمياً وتربوياً يجمع بين العلم الشرعي الأصيل والمعرفة الأكاديمية المعاصرة.
                </p>
                <p>
                  كانت في الأصل تُعرف بـ <strong>«ثانوية الصحابي الجليل أبي بكر الصديق الشرعية للبنين والبنات في عين التينة»</strong>،
                  ثم قُسّمت إلى قسمين: قسم للبنين وهو <strong>ثانوية الصحابي زيد بن حارثة الشرعية للبنين</strong> في عين التينة،
                  وقسم للبنات وهي <strong>ثانوية السيدة زينب بنت خزيمة الشرعية للبنات</strong>{" "}
                  <span className="text-gray-400">(قريباً بإذن الله)</span>.
                </p>
                <p>
                  سُمّيت الثانوية باسم الصحابي الجليل <strong>زيد بن حارثة</strong> رضي الله عنه حبّ رسول الله،
                  وهو من أوائل من اعتنق الإسلام وكان مولى النبي محمد ﷺ،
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

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">رسالتنا</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">نبني أجيالاً على أسس راسخة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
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
                  <Link href={feature.actionHref} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#009D43] hover:underline">
                    <ChevronRight className="w-4 h-4" />تصفح المنهج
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

      {/* Gallery/News mini */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {activeTab === "معرض الصور" ? (
              <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {galleryFolders.map((folder, i) => (
                  <button key={i} onClick={() => alert("سيتم إضافة الصور قريباً")}
                    className="bg-white hover:bg-[#009D43]/5 border-2 border-gray-200 hover:border-[#009D43]/30 rounded-2xl p-6 text-center transition-all group">
                    <div className="text-4xl mb-3">{folder.emoji}</div>
                    <p className="font-bold text-gray-900 text-sm group-hover:text-[#009D43] transition-colors">{folder.label}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1"><Download className="w-3 h-3" />{folder.count} صورة</p>
                  </button>
                ))}
              </motion.div>
            ) : (
              <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-3xl mx-auto">
                <Link href="/news" className="flex items-center justify-center gap-2 text-[#009D43] font-bold hover:underline">
                  <Camera className="w-4 h-4" />عرض جميع الأخبار والفعاليات ←
                </Link>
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
            <iframe title="الخريطة" src="https://maps.google.com/maps?q=33.812000,36.556306&z=15&output=embed" width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2} className="mt-4 flex justify-center gap-3 flex-wrap">
            <a href="https://maps.google.com/?q=33.812000,36.556306" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
              <MapPin className="w-4 h-4" />افتح في خرائط Google
            </a>
            <button onClick={handleShareLocation}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#009D43] text-[#009D43] font-bold rounded-xl hover:bg-[#009D43]/5 transition-all shadow-sm text-sm">
              <Share2 className="w-4 h-4" />مشاركة الموقع
            </button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {modalInfo && <InfoModal title={modalInfo.title} infoKey={modalInfo.infoKey} onClose={() => setModalInfo(null)} />}
      </AnimatePresence>
    </div>
  );
}
