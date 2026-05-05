import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { CheckCircle, AlertCircle, Download, Share2, Link as LinkIcon } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const conditions = [
  "أن يكون المتقدم من الذكور (الثانوية للبنين فقط)",
  "أن يكون الطالب حاصلاً على معدل 90% فما فوق في نتائج الصف السادس الابتدائي",
  "أن يُحضر الجلاء المدرسي الأصلي ودفتر قيد العائلة أو إخراج القيد وأرقام هواتف ولي الأمر",
  "أن يجتاز اختبار القبول ويتقدم مرة واحدة يوم الخميس",
  "أن يكون محسن السيرة والسلوك",
  "يتقدم بطلب القبول لاختبار القبول من الأحد إلى الأربعاء من أذان الظهر إلى قبيل أذان العصر",
  "يتم قبول من يحصل على درجة 85 فأكثر في الاختبار",
  "يسلم الطالب الناجح ورقة لا مانع لإحضار الأوراق الثبوتية من مدرسته السابقة",
];

const requiredDocs = [
  "الجلاء المدرسي الأصلي للصف السابق",
  "صورة صفحة الأب في دفتر العائلة",
  "صورة صفحة الأم في دفتر العائلة",
  "صورة الولد (الطالب) في دفتر العائلة",
  "صورة وثيقة إخراج القيد",
  "إحضار هذه الوثائق للثانوية بتاريخ يُحدَّد لاحقاً",
];

type InquiryData = {
  name: string;
  phone: string;
  notes: string;
};

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<InquiryData>();

  const onSubmit = async (data: InquiryData) => {
    const existing = JSON.parse(localStorage.getItem("inquiries") || "[]");
    existing.push({ ...data, date: new Date().toISOString() });
    localStorage.setItem("inquiries", JSON.stringify(existing));
    await new Promise(r => setTimeout(r, 800));
    setSubmitted(true);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/zayd-entisab.jpg";
    link.download = "zayd-entisab.jpg";
    link.click();
  };

  const handleShare = async () => {
    const shareText = "entisabllthanaweyyahzayd";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "الانتساب لثانوية زيد بن حارثة الشرعية",
          text: shareText,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        alert("تم نسخ نص المشاركة!");
      }
    } catch { /* cancelled */ }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#76005A] to-[#4a0038] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-6">
            <img src="/zayd-logo.png" alt="شعار الثانوية" className="h-24 w-auto mx-auto object-contain drop-shadow-xl" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-4xl md:text-5xl font-black mb-4">
            الانتساب للثانوية
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-white/85 text-xl">
            انضم إلى مسيرة العلم والإيمان في رحاب ثانوية زيد بن حارثة
          </motion.p>
        </div>
      </section>

      {/* Entisab Poster */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-6">
            <span className="inline-block px-4 py-1.5 bg-[#76005A]/10 text-[#76005A] rounded-full text-sm font-bold mb-3">منشور الانتساب</span>
            <h2 className="text-2xl font-black text-gray-900">إعلان بدء التسجيل للعام الدراسي</h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-5">
            <img src="/zayd-entisab.jpg" alt="إعلان الانتساب لثانوية زيد بن حارثة" className="w-full h-auto object-contain" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2} className="flex gap-3 justify-center flex-wrap">
            <button onClick={handleDownload}
              className="flex items-center gap-2 px-6 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
              <Download className="w-4 h-4" />تحميل المنشور
            </button>
            <button onClick={handleShare}
              className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#009D43] text-[#009D43] font-bold rounded-xl hover:bg-[#009D43]/5 transition-all shadow-sm text-sm">
              <Share2 className="w-4 h-4" />مشاركة المنشور
            </button>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Conditions */}
          <div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="mb-8">
              <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">شروط القبول</span>
              <h2 className="text-2xl font-black text-gray-900 mb-4">شروط ومعايير الانتساب</h2>
              <div className="space-y-3">
                {conditions.map((cond, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#009D43] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-relaxed">{cond}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <div className="flex gap-2 items-center mb-3">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-amber-800">المستندات المطلوبة</h3>
              </div>
              <ul className="space-y-2">
                {requiredDocs.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 mt-1.5" />{doc}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="mt-6 bg-[#009D43]/5 border border-[#009D43]/20 rounded-2xl p-6">
              <h3 className="font-bold text-[#009D43] mb-3 flex items-center gap-2">
                <LinkIcon className="w-4 h-4" />استمارة التسجيل التفصيلية
              </h3>
              <p className="text-sm text-gray-700 mb-4">
                للتسجيل الرسمي الكامل مع جميع المعلومات التفصيلية والوثائق المطلوبة
              </p>
              <a href="/tasgel" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm">
                فتح استمارة التسجيل الكاملة
              </a>
            </motion.div>
          </div>

          {/* Inquiry Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-2">استفسار سريع</h2>
              <p className="text-sm text-gray-500 mb-6">تواصل مع الإدارة وسنرد عليك قريباً</p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-20 h-20 bg-[#009D43]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-[#009D43]" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">تم استلام استفساركم!</h3>
                  <p className="text-gray-600 leading-relaxed">سيتواصل معكم فريق القبول خلال ٤٨ ساعة. بارك الله فيكم.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">اسم الطالب / ولي الأمر *</label>
                    <input {...register("name", { required: "هذا الحقل مطلوب" })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                      placeholder="الاسم الكامل" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">رقم الهاتف (واتساب) *</label>
                    <input type="tel" {...register("phone", { required: "هذا الحقل مطلوب" })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                      placeholder="+963 9XX XXX XXX" dir="ltr" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">الصف المطلوب التسجيل فيه</label>
                    <select {...register("notes")}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm bg-white">
                      <option value="">اختر الصف</option>
                      <option value="سابع">الصف السابع</option>
                      <option value="ثامن">الصف الثامن</option>
                      <option value="تاسع">الصف التاسع</option>
                    </select>
                  </div>
                  <button type="submit" disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#76005A] hover:bg-[#9a0075] text-white font-bold rounded-xl transition-all disabled:opacity-60 shadow-md">
                    {isSubmitting ? "جارٍ الإرسال..." : "إرسال الاستفسار"}
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    أو تواصل مباشرة عبر{" "}
                    <a href="https://wa.me/963939623830" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-semibold">واتساب</a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
