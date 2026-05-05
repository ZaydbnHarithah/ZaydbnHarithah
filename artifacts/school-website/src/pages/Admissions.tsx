import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, Download, Share2 } from "lucide-react";
import PhoneField from "@/components/PhoneField";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] as any },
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
];

const phoneOwners = ["الأب", "الأم", "الأخ", "الأخت", "غير ذلك"];
const emailOwners = ["الأب", "الأم", "الأخ", "الأخت", "غير ذلك"];

const inputClass = "w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm bg-white";
const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    studentName: "", fatherName: "", motherName: "",
    birthDate: "", grade: "",
    address: "",
    phone: "", phoneCode: "+963", phoneOwner: "الأب", phoneOwnerOther: "",
    email: "", emailOwner: "الأب", emailOwnerOther: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.studentName.trim()) e.studentName = "هذا الحقل مطلوب";
    if (!form.fatherName.trim()) e.fatherName = "هذا الحقل مطلوب";
    if (!form.motherName.trim()) e.motherName = "هذا الحقل مطلوب";
    if (!form.birthDate) e.birthDate = "هذا الحقل مطلوب";
    if (!form.grade) e.grade = "يرجى اختيار الصف";
    if (!form.address.trim()) e.address = "هذا الحقل مطلوب";
    if (!form.phone) e.phone = "هذا الحقل مطلوب";
    if (form.email && !/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(form.email)) e.email = "البريد الإلكتروني غير صحيح";
    if (form.email && /[^\x00-\x7F]/.test(form.email)) e.email = "يُقبل البريد الإلكتروني باللغة الإنجليزية فقط";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setIsSubmitting(true);
    const existing = JSON.parse(localStorage.getItem("inquiries") || "[]");
    existing.push({ ...form, submittedAt: new Date().toISOString(), type: "registration_request" });
    localStorage.setItem("inquiries", JSON.stringify(existing));
    await new Promise(r => setTimeout(r, 900));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/zayd-entisab.jpg";
    link.download = "zayd-entisab.jpg";
    link.click();
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "الانتساب لثانوية زيد بن حارثة", text: "entisabllthanaweyyahzayd", url: window.location.href });
      } else {
        await navigator.clipboard.writeText("entisabllthanaweyyahzayd");
        alert("تم نسخ نص المشاركة!");
      }
    } catch { /* cancelled */ }
  };

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-bl from-[#76005A] to-[#4a0038] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-6">
            <img src="/zayd-logo.png" alt="شعار الثانوية" className="h-24 w-auto mx-auto object-contain drop-shadow-xl" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-4xl md:text-5xl font-black mb-4">الانتساب للثانوية</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-white/85 text-xl">انضم إلى مسيرة العلم والإيمان في رحاب ثانوية زيد بن حارثة</motion.p>
        </div>
      </section>

      {/* Entisab Poster */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-6">
            <span className="inline-block px-4 py-1.5 bg-[#76005A]/10 text-[#76005A] rounded-full text-sm font-bold mb-3">منشور الانتساب</span>
            <h2 className="text-2xl font-black text-gray-900">إعلان بدء التسجيل</h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 mb-5">
            <img src="/zayd-entisab.jpg" alt="إعلان الانتساب" className="w-full h-auto object-contain" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2} className="flex gap-3 justify-center flex-wrap">
            <button onClick={handleDownload} className="flex items-center gap-2 px-6 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm">
              <Download className="w-4 h-4" />تحميل المنشور
            </button>
            <button onClick={handleShare} className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-[#009D43] text-[#009D43] font-bold rounded-xl hover:bg-[#009D43]/5 transition-all shadow-sm text-sm">
              <Share2 className="w-4 h-4" />مشاركة المنشور
            </button>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Conditions */}
          <div className="space-y-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">شروط القبول</span>
              <h2 className="text-2xl font-black text-gray-900 mb-4">شروط ومعايير الانتساب</h2>
              <div className="space-y-3">
                {conditions.map((cond, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#009D43] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-relaxed">{cond}</span>
                  </div>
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
          </div>

          {/* Registration Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-2">استمارة طلب تسجيل</h2>
              <p className="text-sm text-gray-500 mb-6">أكمل البيانات وسيتواصل معك فريق القبول</p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-20 h-20 bg-[#009D43]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-[#009D43]" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">تم استلام طلبكم!</h3>
                  <p className="text-gray-600">سيتواصل معكم فريق القبول خلال 48 ساعة. بارك الله فيكم.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className={labelClass}>اسم الطالب والكنية *</label>
                    <input value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })}
                      className={inputClass} placeholder="الاسم الكامل مع الكنية" />
                    {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>اسم الأب فقط *</label>
                      <input value={form.fatherName} onChange={e => setForm({ ...form, fatherName: e.target.value })}
                        className={inputClass} placeholder="اسم الأب الأول فقط" />
                      {errors.fatherName && <p className="text-red-500 text-xs mt-1">{errors.fatherName}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>اسم الأم والكنية *</label>
                      <input value={form.motherName} onChange={e => setForm({ ...form, motherName: e.target.value })}
                        className={inputClass} placeholder="اسم الأم مع الكنية" />
                      {errors.motherName && <p className="text-red-500 text-xs mt-1">{errors.motherName}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>تاريخ الميلاد *</label>
                      <input type="date" value={form.birthDate} onChange={e => setForm({ ...form, birthDate: e.target.value })}
                        className={inputClass} />
                      {errors.birthDate && <p className="text-red-500 text-xs mt-1">{errors.birthDate}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>الصف المطلوب *</label>
                      <div className="flex gap-2">
                        {["سابع", "ثامن", "تاسع"].map(g => (
                          <label key={g} className="flex-1 cursor-pointer">
                            <input type="radio" value={g} checked={form.grade === g} onChange={e => setForm({ ...form, grade: e.target.value })} className="sr-only peer" />
                            <div className="text-center py-2.5 text-xs rounded-xl border-2 border-gray-200 peer-checked:border-[#009D43] peer-checked:bg-[#009D43]/5 peer-checked:text-[#009D43] font-bold transition-all hover:border-[#009D43]/50 cursor-pointer">{g}</div>
                          </label>
                        ))}
                      </div>
                      {errors.grade && <p className="text-red-500 text-xs mt-1">{errors.grade}</p>}
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>عنوان السكن الحالي *</label>
                    <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}
                      className={inputClass} placeholder="المحافظة، المدينة، الحي" />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>

                  {/* Phone with owner dropdown */}
                  <div>
                    <label className={labelClass}>رقم التواصل (واتساب واتصال) *</label>
                    <div className="flex gap-2 mb-2">
                      <select value={form.phoneOwner} onChange={e => setForm({ ...form, phoneOwner: e.target.value })}
                        className="px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-[#009D43] outline-none text-sm bg-white flex-shrink-0">
                        {phoneOwners.map(o => <option key={o}>{o}</option>)}
                      </select>
                      {form.phoneOwner === "غير ذلك" && (
                        <input value={form.phoneOwnerOther} onChange={e => setForm({ ...form, phoneOwnerOther: e.target.value })}
                          className={`${inputClass} flex-1`} placeholder="صلة القرابة" />
                      )}
                    </div>
                    <PhoneField label="" required value={form.phone} countryCode={form.phoneCode}
                      onChange={v => setForm({ ...form, phone: v })}
                      onCountryChange={c => setForm({ ...form, phoneCode: c, phone: "" })}
                      error={errors.phone} />
                  </div>

                  {/* Email with owner dropdown */}
                  <div>
                    <label className={labelClass}>البريد الإلكتروني</label>
                    <div className="flex gap-2 mb-2">
                      <select value={form.emailOwner} onChange={e => setForm({ ...form, emailOwner: e.target.value })}
                        className="px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-[#009D43] outline-none text-sm bg-white flex-shrink-0">
                        {emailOwners.map(o => <option key={o}>{o}</option>)}
                      </select>
                      {form.emailOwner === "غير ذلك" && (
                        <input value={form.emailOwnerOther} onChange={e => setForm({ ...form, emailOwnerOther: e.target.value })}
                          className={`${inputClass} flex-1`} placeholder="صلة القرابة" />
                      )}
                    </div>
                    <input type="email" dir="ltr" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className={`${inputClass} ${errors.email ? "border-red-400" : ""}`} placeholder="example@email.com" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className={labelClass}>معلومات إضافية</label>
                    <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3}
                      className={`${inputClass} resize-none`} placeholder="أي معلومات تودّ إضافتها..." />
                  </div>

                  <button type="submit" disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#76005A] hover:bg-[#9a0075] text-white font-bold rounded-xl transition-all disabled:opacity-60 shadow-md">
                    {isSubmitting ? "جارٍ الإرسال..." : "إرسال طلب التسجيل"}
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
