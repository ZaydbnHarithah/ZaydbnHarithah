import { motion } from "framer-motion";
import { Heart, Building2, Phone, MapPin } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const paymentMethods = [
  {
    id: 1,
    title: "شام كاش",
    subtitle: "Sham Cash",
    icon: "📱",
    color: "from-[#009D43] to-[#007a34]",
    borderColor: "border-[#009D43]",
    bgLight: "bg-[#009D43]/5",
    desc: "يمكنكم التبرع بسهولة عبر تطبيق شام كاش بإرسال المبلغ إلى الحساب التالي:",
    details: [
      { label: "رقم الحساب", value: "963939623830+" },
      { label: "اسم المستفيد", value: "مدرسة زيد بن حارثة الشرعية" },
    ],
    action: null,
  },
  {
    id: 2,
    title: "تحويل مصرفي",
    subtitle: "Bank Transfer",
    icon: "🏦",
    color: "from-[#76005A] to-[#4a0038]",
    borderColor: "border-[#76005A]",
    bgLight: "bg-[#76005A]/5",
    desc: "يمكن التحويل عبر أي مصرف إلى الحساب البنكي الخاص بالمدرسة:",
    details: [
      { label: "اسم البنك", value: "بنك سورية الدولي الإسلامي" },
      { label: "اسم صاحب الحساب", value: "ثانوية زيد بن حارثة الشرعية" },
      { label: "رقم الحساب", value: "يرجى التواصل للحصول على IBAN" },
    ],
    action: { label: "تواصل معنا للحصول على البيانات", href: "https://wa.me/963939623830" },
  },
  {
    id: 3,
    title: "التواصل مع المسؤول",
    subtitle: "Contact Administration",
    icon: "📞",
    color: "from-blue-600 to-blue-800",
    borderColor: "border-blue-500",
    bgLight: "bg-blue-50",
    desc: "تواصل مباشرة مع إدارة المدرسة عبر الهاتف أو واتساب لترتيب التبرع:",
    details: [
      { label: "هاتف / واتساب", value: "+963 939 623 830" },
      { label: "تيليغرام", value: "@ChatZaydbnHarithah" },
      { label: "البريد الإلكتروني", value: "ZaydbnHarithah@proton.me" },
    ],
    action: { label: "تواصل عبر واتساب الآن", href: "https://wa.me/963939623830" },
  },
  {
    id: 4,
    title: "المجيء إلى الثانوية",
    subtitle: "Visit the School",
    icon: "🏫",
    color: "from-amber-500 to-amber-700",
    borderColor: "border-amber-500",
    bgLight: "bg-amber-50",
    desc: "يسعدنا استقبالكم في مقر المدرسة لتسليم تبرعكم يداً بيد:",
    details: [
      { label: "العنوان", value: "سوريا - ريف دمشق - عين التينة" },
      { label: "أوقات الاستقبال", value: "من الأحد إلى الخميس ٨ص - ٤م" },
    ],
    action: { label: "احصل على الاتجاهات", href: "https://maps.google.com/?q=33.812000,36.556306" },
  },
];

const verses = [
  {
    type: "آية كريمة",
    text: "مَّن ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً",
    source: "سورة البقرة - آية ٢٤٥",
  },
  {
    type: "حديث شريف",
    text: "إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    source: "رواه مسلم",
  },
  {
    type: "آية كريمة",
    text: "وَمَا تُنفِقُواْ مِنْ خَيْرٍ يُوَفَّ إِلَيْكُمْ وَأَنتُمْ لاَ تُظْلَمُونَ",
    source: "سورة البقرة - آية ٢٧٢",
  },
  {
    type: "حديث شريف",
    text: "مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",
    source: "رواه مسلم",
  },
];

export default function Donate() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-bl from-yellow-400 via-yellow-500 to-amber-600 py-20 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
            className="text-6xl mb-6"
          >
            💛
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-4xl md:text-5xl font-black text-gray-900 mb-4"
          >
            ادعمنا في بناء الأجيال
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-gray-800 text-xl leading-relaxed max-w-2xl mx-auto"
          >
            تبرّعك لمدرسة زيد بن حارثة صدقة جارية تنفع الطالب وتنفعك في الدنيا والآخرة
          </motion.p>
        </div>
      </section>

      {/* Verses & Hadiths */}
      <section className="py-16 bg-[#005a25]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {verses.map((v, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <span className="inline-block px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-xs font-bold mb-3">
                  {v.type}
                </span>
                <p className="text-white text-lg font-semibold leading-relaxed mb-3 font-serif">
                  «{v.text}»
                </p>
                <p className="text-yellow-300 text-sm font-medium">{v.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-100 text-yellow-700 rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />
              طرق التبرع
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              اختر طريقة التبرع المناسبة لك
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              نوفر لكم أربع طرق ميسّرة للتبرع — كلها مقبولة وموثوقة بإذن الله
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paymentMethods.map((method, i) => (
              <motion.div
                key={method.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`bg-white rounded-2xl shadow-sm border-2 ${method.borderColor} overflow-hidden`}
              >
                <div className={`bg-gradient-to-r ${method.color} p-5 flex items-center gap-4`}>
                  <div className="text-4xl">{method.icon}</div>
                  <div>
                    <h3 className="text-white font-black text-xl">{method.title}</h3>
                    <p className="text-white/75 text-sm">{method.subtitle}</p>
                  </div>
                </div>
                <div className={`p-6 ${method.bgLight}`}>
                  <p className="text-gray-700 text-sm mb-4 leading-relaxed">{method.desc}</p>
                  <div className="space-y-2 mb-5">
                    {method.details.map((d, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <span className="text-gray-500 text-xs font-semibold min-w-[100px] pt-0.5">{d.label}:</span>
                        <span className="text-gray-800 text-sm font-medium" dir="ltr">{d.value}</span>
                      </div>
                    ))}
                  </div>
                  {method.action && (
                    <a
                      href={method.action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-block w-full text-center py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r ${method.color} hover:opacity-90 transition-opacity shadow-sm`}
                    >
                      {method.action.label}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <div className="text-5xl mb-4">🤲</div>
            <h2 className="text-2xl font-black text-gray-900 mb-3">جزاكم الله خير الجزاء</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              كل تبرع — مهما كان حجمه — يُسهم في بناء جيل قرآني مبدع.
              تبرّعكم صدقة جارية تُكتب في ميزان حسناتكم بإذن الله.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/963939623830"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1da851] transition-all shadow-md text-sm"
              >
                💬 تواصل عبر واتساب
              </a>
              <a
                href="https://t.me/ChatZaydbnHarithah"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 transition-all shadow-md text-sm"
              >
                ✈️ تواصل عبر تيليغرام
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
