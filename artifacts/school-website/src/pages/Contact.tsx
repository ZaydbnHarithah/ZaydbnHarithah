import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Copy, Check, Share2, Clock, MessageCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] as any },
  }),
};

function CopyBtn({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-[#009D43] transition-colors rounded-lg hover:bg-[#009D43]/5">
      {copied ? <Check className="w-3.5 h-3.5 text-[#009D43]" /> : <Copy className="w-3.5 h-3.5" />}
      {label || (copied ? "تم النسخ" : "نسخ")}
    </button>
  );
}

const socialLinks = [
  { href: "https://facebook.com/zaydbnharithah", label: "فيسبوك", bg: "#1877F2",
    icon: <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
  { href: "https://instagram.com/zaydbnharithah", label: "إنستغرام", bg: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
    icon: <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
  { href: "https://t.me/zaydbnharithah", label: "تيليغرام", bg: "#229ED9",
    icon: <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg> },
  { href: "https://youtube.com/@zaydbnharithah", label: "يوتيوب", bg: "#FF0000",
    icon: <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
  { href: "https://whatsapp.com/channel/0029VbAUFbQDTkK3k8qY7j1M", label: "قناة واتساب", bg: "#25D366",
    icon: <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });

  const handleShareLocation = async () => {
    const url = "https://maps.google.com/?q=33.812000,36.556306";
    try {
      if (navigator.share) await navigator.share({ title: "موقع ثانوية زيد بن حارثة", url });
      else { await navigator.clipboard.writeText(url); alert("تم نسخ رابط الموقع!"); }
    } catch { /* cancelled */ }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem("contacts") || "[]");
    existing.push({ ...form, date: new Date().toISOString() });
    localStorage.setItem("contacts", JSON.stringify(existing));
    await new Promise(r => setTimeout(r, 800));
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-bl from-[#76005A] to-[#4a0038] py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-5">
            <MessageCircle className="w-16 h-16 mx-auto text-yellow-300" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-4xl md:text-5xl font-black mb-3">تواصل معنا</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-white/85 text-xl">نسعد بتواصلكم في أي وقت — فريقنا في خدمتكم دائماً</motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-5 flex items-center gap-2"><MapPin className="w-5 h-5 text-[#009D43]" />العنوان والموقع</h2>
              <p className="font-bold text-gray-900">سوريا - ريف دمشق - عين التينة</p>
              <p className="text-sm text-gray-500 mb-3">بناء خالد خالد أبو الوليد</p>
              <div className="flex gap-2 flex-wrap">
                <CopyBtn text="سوريا - ريف دمشق - عين التينة، بناء خالد خالد أبو الوليد" label="نسخ العنوان" />
                <button onClick={handleShareLocation} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Share2 className="w-3.5 h-3.5" />مشاركة
                </button>
              </div>
              <a href="https://maps.google.com/?q=33.812000,36.556306" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm shadow-sm mt-3">
                <MapPin className="w-4 h-4" />افتح في الخريطة
              </a>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-5 flex items-center gap-2"><Phone className="w-5 h-5 text-[#009D43]" />أرقام التواصل</h2>
              <div className="space-y-4">
                {[
                  { label: "الرقم الرئيسي", value: "+963 939 623 830", href: "tel:+963939623830" },
                  { label: "رقم المدير", value: "+963 933 551 545", href: "tel:+963933551545" },
                  { label: "الهاتف الثابت (الأرضي)", value: "+963 11 776 0353", href: "tel:+963117760353" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">{item.label}</p>
                      <a href={item.href} className="font-bold text-gray-900 hover:text-[#009D43] transition-colors" dir="ltr">{item.value}</a>
                    </div>
                    <CopyBtn text={item.value} />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-5 flex items-center gap-2"><Mail className="w-5 h-5 text-[#009D43]" />البريد الإلكتروني</h2>
              <div className="flex items-center justify-between">
                <a href="mailto:ZaydbnHarithah@proton.me" className="font-medium text-gray-900 hover:text-[#009D43] transition-colors text-sm" dir="ltr">ZaydbnHarithah@proton.me</a>
                <CopyBtn text="ZaydbnHarithah@proton.me" />
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={3}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-5 flex items-center gap-2"><Clock className="w-5 h-5 text-[#009D43]" />أوقات الدوام</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">الأحد — الخميس</span>
                  <span className="font-bold text-gray-900">08:00 صباحاً — 01:00 ظهراً</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الجمعة — السبت</span>
                  <span className="font-bold text-gray-400">مغلق</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900 mb-5">تابعونا على منصات التواصل</h2>
              <div className="grid grid-cols-5 gap-3 mb-5">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    aria-label={s.label} title={s.label}
                    className="flex flex-col items-center gap-1.5 group">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center hover:opacity-80 transition-all hover:scale-105 shadow-sm"
                      style={{ background: s.bg }}>{s.icon}</div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors text-center leading-tight">{s.label}</span>
                  </a>
                ))}
              </div>
              <h3 className="font-bold text-gray-700 text-sm mb-3">تواصل مباشر</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "واتساب", href: "https://wa.me/963939623830", value: "+963 939 623 830", color: "text-green-600" },
                  { label: "تيليغرام", href: "https://t.me/chatzaydbnharithah", value: "@ChatZaydbnHarithah", color: "text-blue-500" },
                  { label: "اتصال", href: "tel:+963939623830", value: "+963 939 623 830", color: "text-[#009D43]" },
                  { label: "هاتف ثابت", href: "tel:+963117760353", value: "+963 11 776 0353", color: "text-gray-600" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-gray-500 w-20">{item.label}</span>
                    <a href={item.href} className={`font-semibold ${item.color} hover:underline`} dir="ltr" target={item.href.startsWith("http") ? "_blank" : undefined}>{item.value}</a>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-black text-gray-900 mb-6">أرسل رسالة</h2>
              {submitted ? (
                <div className="text-center py-10">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">تم استلام رسالتكم!</h3>
                  <p className="text-gray-600 text-sm">سنتواصل معكم قريباً إن شاء الله</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">الاسم *</label>
                      <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm" placeholder="اسمك الكامل" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">رقم الهاتف</label>
                      <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm" placeholder="+963 9XX XXX XXX" dir="ltr" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">الموضوع *</label>
                    <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm" placeholder="موضوع رسالتك" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">الرسالة *</label>
                    <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={5}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm resize-none" placeholder="اكتب رسالتك هنا..." />
                  </div>
                  <button type="submit" className="w-full py-3.5 bg-[#009D43] hover:bg-[#007a34] text-white font-bold rounded-xl transition-all shadow-md">إرسال الرسالة</button>
                </form>
              )}
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe title="الخريطة" src="https://maps.google.com/maps?q=33.812000,36.556306&z=15&output=embed" width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
