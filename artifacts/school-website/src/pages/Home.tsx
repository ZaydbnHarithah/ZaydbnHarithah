import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, Users, Award, GraduationCap, Heart, Star, Download, MapPin, Camera } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const features = [
  {
    icon: <BookOpen className="w-7 h-7 text-[#009D43]" />,
    title: "المنهج الشرعي",
    desc: "منهج وزارة الأوقاف الشرعي المتكامل لتخريج أجيال راسخة في العلم الديني",
  },
  {
    icon: <GraduationCap className="w-7 h-7 text-[#009D43]" />,
    title: "المنهج التربوي",
    desc: "منهج وزارة التربية الوطني لضمان التفوق الأكاديمي والانفتاح على علوم العصر",
  },
  {
    icon: <Users className="w-7 h-7 text-[#009D43]" />,
    title: "بيئة تربوية آمنة",
    desc: "بيئة تعليمية محفزة تنمي شخصية الطالب وتبني القيم الإسلامية الأصيلة",
  },
  {
    icon: <Award className="w-7 h-7 text-[#009D43]" />,
    title: "إنجازات متميزة",
    desc: "سجل حافل بالنتائج المشرفة والمتفوقين على مستوى الشهادات الرسمية",
  },
  {
    icon: <Heart className="w-7 h-7 text-[#009D43]" />,
    title: "تربية روحية",
    desc: "برامج روحية وتزكوية تصقل النفس وتعمق الارتباط بالقرآن الكريم",
  },
  {
    icon: <Star className="w-7 h-7 text-[#009D43]" />,
    title: "أنشطة متنوعة",
    desc: "أنشطة لا صفية ثرية تنمي المواهب وتعزز العمل الجماعي والقيادة",
  },
];

const stats = [
  { value: "٢٠+", label: "عاماً من العطاء" },
  { value: "٥٠٠+", label: "خريج متميز" },
  { value: "٩٨٪", label: "نسبة النجاح" },
  { value: "٣٠+", label: "معلماً متخصصاً" },
];

const downloads = [
  { title: "المنهج الشرعي - الصف العاشر", size: "PDF", icon: "📖" },
  { title: "المنهج التربوي - الصف العاشر", size: "PDF", icon: "📚" },
  { title: "المنهج الشرعي - الصف الحادي عشر", size: "PDF", icon: "📖" },
  { title: "المنهج التربوي - الصف الحادي عشر", size: "PDF", icon: "📚" },
  { title: "الجدول الدراسي السنوي", size: "PDF", icon: "🗓️" },
  { title: "دليل الطالب والأسرة", size: "PDF", icon: "📋" },
];

const galleryItems = [
  { label: "حفل التخرج ٢٠٢٤", color: "from-[#009D43] to-[#005a25]", emoji: "🎓" },
  { label: "مسابقة القرآن الكريم", color: "from-[#76005A] to-[#4a0038]", emoji: "📿" },
  { label: "يوم المعلم", color: "from-[#009D43] to-[#007a34]", emoji: "👨‍🏫" },
  { label: "الرحلة السنوية", color: "from-amber-500 to-amber-700", emoji: "🏕️" },
  { label: "المعسكر الصيفي", color: "from-blue-500 to-blue-700", emoji: "⛺" },
  { label: "نشاط بيئي", color: "from-emerald-500 to-emerald-700", emoji: "🌿" },
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-[#009D43] via-[#007a34] to-[#005a25]" />
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-8"
          >
            <img
              src="/logo.png"
              alt="شعار مدرسة زيد بن حارثة"
              className="h-36 w-auto mx-auto object-contain drop-shadow-2xl"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight"
          >
            ثانوية الصحابي
            <span className="block text-yellow-300">زيد بن حارثة الشرعية</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            منارة تعليمية رائدة تخرج أجيالاً تجمع بين فقه الشريعة وعلوم العصر
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/admissions"
              className="px-8 py-4 bg-white text-[#009D43] font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg text-base"
            >
              انتسب إلينا
            </Link>
            <Link
              href="/donate"
              className="px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-xl hover:bg-yellow-300 transition-all shadow-lg text-base"
            >
              ادعمنا 💛
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      {/* Stats Section */}
      <section id="stats" className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
              >
                <div className="text-4xl font-black text-[#009D43] mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={4}
            className="flex justify-center mt-8"
          >
            <Link
              href="/about"
              className="px-7 py-3 border-2 border-[#009D43] text-[#009D43] font-bold rounded-xl hover:bg-[#009D43] hover:text-white transition-all text-sm"
            >
              اعرف أكثر عن مدرستنا
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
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
            <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">
              رسالتنا
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              نبني أجيالاً على أسس راسخة
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              نؤمن بأن التعليم الحقيقي هو الذي يوازن بين الأصالة والمعاصرة، فيخرج
              جيلاً مسلحاً بالعلم والإيمان والفكر النقدي
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#009D43]/10 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Downloads Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">
              <Download className="w-4 h-4" />
              تحميل المناهج
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              تنزيل المناهج الدراسية والكتب
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              حمّل المناهج والمقررات الدراسية للسنة الحالية مباشرة
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {downloads.map((file, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <button
                  className="w-full flex items-center gap-4 bg-gray-50 hover:bg-[#009D43]/5 border border-gray-200 hover:border-[#009D43]/30 rounded-xl p-4 transition-all text-right group"
                  onClick={() => alert("سيتم إضافة الملف قريباً")}
                >
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-2xl flex-shrink-0">
                    {file.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm group-hover:text-[#009D43] transition-colors truncate">
                      {file.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{file.size}</p>
                  </div>
                  <Download className="w-4 h-4 text-gray-400 group-hover:text-[#009D43] transition-colors flex-shrink-0" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#76005A]/10 text-[#76005A] rounded-full text-sm font-bold mb-4">
              <Camera className="w-4 h-4" />
              معرض الصور
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
              معرض الصور والأحداث
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              لحظات من حياتنا المدرسية تجسّد التعليم والتربية والأخوّة
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${item.color} aspect-video flex items-center justify-center cursor-pointer hover:scale-[1.02] transition-transform`}
              >
                <div className="text-center text-white p-4">
                  <div className="text-4xl mb-2">{item.emoji}</div>
                  <p className="font-bold text-sm">{item.label}</p>
                </div>
                <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              موقعنا
            </span>
            <h2 className="text-3xl font-black text-gray-900 mb-2">موقع المدرسة على الخريطة</h2>
            <p className="text-gray-500">سوريا - ريف دمشق - عين التينة</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="rounded-2xl overflow-hidden shadow-lg border border-gray-200"
          >
            <iframe
              title="موقع مدرسة زيد بن حارثة"
              src="https://maps.google.com/maps?q=33.812000,36.556306&z=15&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
            className="mt-4 flex justify-center"
          >
            <a
              href="https://maps.google.com/?q=33.812000,36.556306"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all shadow-md text-sm"
            >
              <MapPin className="w-4 h-4" />
              افتح في خرائط Google
            </a>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#76005A] to-[#9a0075] rounded-3xl p-10 md:p-14 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                انضم إلى عائلة زيد بن حارثة
              </h2>
              <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
                باب الانتساب مفتوح لأبنائكم الراغبين في نهل العلم الشرعي والأكاديمي
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/admissions"
                  className="inline-block px-10 py-4 bg-white text-[#76005A] font-black rounded-xl hover:bg-gray-50 transition-all shadow-lg text-base"
                >
                  انتسب إلينا
                </Link>
                <Link
                  href="/donate"
                  className="inline-block px-10 py-4 bg-yellow-400 text-gray-900 font-black rounded-xl hover:bg-yellow-300 transition-all shadow-lg text-base"
                >
                  ادعمنا 💛
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
