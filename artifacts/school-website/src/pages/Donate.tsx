import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Copy, Check, MapPin, Phone } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] as any },
  }),
};

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 hover:bg-white rounded-lg text-xs font-bold text-gray-700 transition-all shadow-sm">
      {copied ? <Check className="w-3.5 h-3.5 text-[#009D43]" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "تم النسخ" : "نسخ"}
    </button>
  );
}

const verses = [
  { type: "آية كريمة", text: "مَّن ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً", source: "سورة البقرة - آية ٢٤٥" },
  { type: "حديث شريف", text: "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ", source: "رواه مسلم" },
  { type: "آية كريمة", text: "وَمَا تُنفِقُواْ مِنْ خَيْرٍ يُوَفَّ إِلَيْكُمْ وَأَنتُمْ لاَ تُظْلَمُونَ", source: "سورة البقرة - آية ٢٧٢" },
  { type: "حديث شريف", text: "مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ", source: "رواه مسلم" },
];

export default function Donate() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-bl from-amber-300 via-amber-400 to-yellow-500 py-20 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, delay: 0.2 }} className="text-6xl mb-6">❤️</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }} className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            ادعمنا في بناء الأجيال
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }} className="text-gray-800 text-xl leading-relaxed max-w-2xl mx-auto">
            تبرّعك لثانوية زيد بن حارثة صدقة جارية تنفع الطالب وتنفعك في الدنيا والآخرة
          </motion.p>
        </div>
      </section>

      {/* Verses */}
      <section className="py-16 bg-[#005a25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {verses.map((v, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <span className="inline-block px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-xs font-bold mb-3">{v.type}</span>
                <p className="text-white text-lg font-semibold leading-relaxed mb-3 font-serif">«{v.text}»</p>
                <p className="text-yellow-300 text-sm font-medium">{v.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-100 text-yellow-700 rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />طرق التبرع
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">اختر طريقة التبرع المناسبة لك</h2>
            <p className="text-gray-600 max-w-xl mx-auto">نوفر لكم طرقاً ميسّرة للتبرع — كلها مقبولة وموثوقة بإذن الله</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sham Cash */}
            <motion.div custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white rounded-2xl shadow-sm border-2 border-[#009D43] overflow-hidden">
              <div className="bg-gradient-to-r from-[#009D43] to-[#007a34] p-5 flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-md flex-shrink-0 p-2">
                  <img src="/shamcash-logo.png" alt="شام كاش" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="text-white font-black text-xl">شام كاش</h3>
                  <p className="text-white/75 text-sm">Sham Cash</p>
                </div>
              </div>
              <div className="p-6 bg-[#009D43]/5">
                <p className="text-gray-700 text-sm mb-5 leading-relaxed">يمكنكم التبرع بسهولة عبر تطبيق شام كاش بإرسال المبلغ إلى:</p>
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 shadow-sm">
                      <div>
                        <p className="text-xs text-gray-500 mb-0.5">رقم الحساب</p>
                        <p className="font-bold text-gray-900 text-xs" dir="ltr">0541ce966968ea22969d206dad3ce16e</p>
                      </div>
                      <CopyBtn text="0541ce966968ea22969d206dad3ce16e" />
                    </div>
                    <div className="bg-white rounded-xl px-4 py-3 shadow-sm">
                      <p className="text-xs text-gray-500 mb-0.5">اسم صاحب الحساب</p>
                      <p className="font-bold text-gray-900 text-sm">ثانوية زيد بن حارثة الشرعية</p>
                    </div>
                  </div>
                  {/* QR Code */}
                  <div className="flex-shrink-0 bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
                    <img src="/shamcash-account.png" alt="QR شام كاش" className="w-32 h-32 object-contain" />
                    <p className="text-center text-xs text-gray-400 mt-1">امسح الكود للدفع</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bank Transfer */}
            <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white rounded-2xl shadow-sm border-2 border-[#76005A] overflow-hidden">
              <div className="bg-gradient-to-r from-[#76005A] to-[#4a0038] p-5 flex items-center gap-4">
                <div className="text-4xl">🏦</div>
                <div>
                  <h3 className="text-white font-black text-xl">تحويل مصرفي</h3>
                  <p className="text-white/75 text-sm">Bank Transfer</p>
                </div>
              </div>
              <div className="p-6 bg-[#76005A]/5">
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="text-5xl mb-4">🔜</div>
                  <p className="text-gray-500 font-semibold text-lg">غير متوفر حالياً</p>
                  <p className="text-gray-400 text-sm mt-2">سيتم تفعيل هذا الخيار قريباً بإذن الله</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Admin */}
            <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white rounded-2xl shadow-sm border-2 border-blue-500 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-5 flex items-center gap-4">
                <div className="text-4xl">📞</div>
                <div>
                  <h3 className="text-white font-black text-xl">التواصل مع المسؤول</h3>
                  <p className="text-white/75 text-sm">Contact Administration</p>
                </div>
              </div>
              <div className="p-6 bg-blue-50">
                <p className="text-gray-700 text-sm mb-5">تواصل مع إدارة الثانوية لترتيب التبرع:</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <p className="font-bold text-gray-900" dir="ltr">+963 933 551 545</p>
                    </div>
                    <CopyBtn text="+963933551545" />
                  </div>
                  <a href="tel:+963933551545" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm">
                    <Phone className="w-4 h-4" />اتصل الآن
                  </a>
                  <a href="https://wa.me/963933551545" target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#1da851] transition-colors shadow-sm">
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    واتساب
                  </a>
                </div>
              </div>
            </motion.div>

            {/* At School */}
            <motion.div custom={3} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white rounded-2xl shadow-sm border-2 border-amber-500 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-amber-700 p-5 flex items-center gap-4">
                <div className="text-4xl">🏫</div>
                <div>
                  <h3 className="text-white font-black text-xl">في مقر الثانوية</h3>
                  <p className="text-white/75 text-sm">Visit School</p>
                </div>
              </div>
              <div className="p-6 bg-amber-50">
                <p className="text-gray-700 text-sm mb-5">يسعدنا استقبالكم في مقر الثانوية لتسليم تبرعكم يداً بيد:</p>
                <div className="space-y-3">
                  <div className="bg-white rounded-xl px-4 py-3 shadow-sm">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">سوريا - ريف دمشق - عين التينة</p>
                        <p className="text-xs text-gray-500 mt-0.5">بناء خالد خالد أبو الوليد</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-4 py-3 shadow-sm">
                    <p className="text-xs text-gray-500 mb-1">أوقات الدوام</p>
                    <p className="font-bold text-gray-900 text-sm">الأحد — الخميس</p>
                    <p className="text-gray-600 text-sm">08:00 صباحاً — 01:00 ظهراً</p>
                  </div>
                  <a href="https://maps.google.com/?q=33.812000,36.556306" target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-white bg-amber-600 hover:bg-amber-700 transition-colors shadow-sm">
                    <MapPin className="w-4 h-4" />احصل على الاتجاهات
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="text-5xl mb-4">🤲</div>
            <h2 className="text-2xl font-black text-gray-900 mb-3">جزاكم الله خير الجزاء</h2>
            <p className="text-gray-600 leading-relaxed">كل تبرع — مهما كان حجمه — يُسهم في بناء جيل قرآني مبدع. تبرّعكم صدقة جارية تُكتب في ميزان حسناتكم بإذن الله.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
