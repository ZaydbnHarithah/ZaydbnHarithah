import { motion } from "framer-motion";
import { Link } from "wouter";
import { BookOpen, Users, Award, GraduationCap, Heart, Star } from "lucide-react";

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
              سجّل الآن
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all text-base"
            >
              اعرف أكثر
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b border-gray-100">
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

      {/* CTA Banner */}
      <section className="py-20">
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
              <Link
                href="/admissions"
                className="inline-block px-10 py-4 bg-white text-[#76005A] font-black rounded-xl hover:bg-gray-50 transition-all shadow-lg text-base"
              >
                ابدأ التسجيل الآن
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
