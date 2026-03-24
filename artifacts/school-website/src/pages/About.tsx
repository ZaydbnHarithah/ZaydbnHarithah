import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

const values = [
  { title: "الإخلاص", desc: "نسعى لرضا الله في كل عمل تعليمي وتربوي" },
  { title: "الإتقان", desc: "نلتزم بأعلى معايير الجودة في التعليم والتربية" },
  { title: "الانتماء", desc: "نغرس الهوية الإسلامية والوطنية في نفوس الطلاب" },
  { title: "التعاون", desc: "نبني شراكة حقيقية بين الأسرة والمدرسة والمجتمع" },
];

const curriculum = [
  {
    title: "المنهج الشرعي",
    subtitle: "وزارة الأوقاف والشؤون الإسلامية",
    color: "#009D43",
    subjects: [
      "علوم القرآن الكريم والتجويد",
      "الفقه الإسلامي والحلال والحرام",
      "العقيدة والتوحيد",
      "السيرة النبوية والتاريخ الإسلامي",
      "اللغة العربية والبلاغة",
      "الحديث النبوي الشريف",
    ],
    desc: "منهج شامل يُعمّق الانتماء للإسلام ويُرسّخ أصول الفقه والشريعة، مُعتمد من وزارة الأوقاف والشؤون الإسلامية.",
  },
  {
    title: "المنهج التربوي",
    subtitle: "وزارة التربية الوطنية",
    color: "#76005A",
    subjects: [
      "اللغة العربية والآداب",
      "اللغات الأجنبية (إنجليزي - فرنسي)",
      "الرياضيات والعلوم",
      "التاريخ والجغرافيا",
      "التكنولوجيا والمعلوماتية",
      "التربية الوطنية والمدنية",
    ],
    desc: "المنهج الرسمي المعتمد من وزارة التربية، يضمن تأهيل الطالب للامتحانات الرسمية ومتطلبات التعليم الجامعي.",
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#009D43] to-[#005a25] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-6"
          >
            <img
              src="/logo.png"
              alt="شعار المدرسة"
              className="h-28 w-auto mx-auto object-contain drop-shadow-xl"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            عن مدرستنا
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white/85 text-xl leading-relaxed"
          >
            منذ تأسيسها، تسعى ثانوية الصحابي زيد بن حارثة الشرعية إلى أن تكون
            مرجعاً تربوياً رائداً يجمع بين الأصالة والحداثة
          </motion.p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">
                قصتنا
              </span>
              <h2 className="text-3xl font-black text-gray-900 mb-5 leading-tight">
                مسيرة علم وإيمان في خدمة الأجيال
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  تأسست ثانوية الصحابي زيد بن حارثة الشرعية في عين الثينة لتكون
                  صرحاً علمياً وتربوياً يجمع بين العلم الشرعي الأصيل والمعرفة
                  الأكاديمية المعاصرة.
                </p>
                <p>
                  سُمّيت المدرسة باسم الصحابي الجليل زيد بن حارثة رضي الله عنه،
                  وهو من أوائل من اعتنق الإسلام وكان مقرباً من النبي محمد ﷺ،
                  ليكون نموذجاً يُحتذى به في الولاء والعلم والشجاعة.
                </p>
                <p>
                  تضم المدرسة كوكبة من المعلمين المؤهلين الذين يؤمنون بأن التعليم
                  رسالة قبل أن يكون مهنة، ويعملون على تهيئة بيئة مثلى للنمو
                  العلمي والروحي لكل طالب.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="bg-gradient-to-bl from-[#009D43]/5 to-[#76005A]/5 rounded-3xl p-8 border border-gray-100"
            >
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

      {/* Curriculum Section */}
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
              المناهج الدراسية
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              منهجان متكاملان لتكوين شخصية متوازنة
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              نفخر بتبنّينا منهجاً ثنائياً معتمداً من وزارتَي الأوقاف والتربية،
              يُعدّ الطالب للحياة الدينية والمدنية معاً
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {curriculum.map((curr, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div
                  className="h-2"
                  style={{ backgroundColor: curr.color }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-black mb-1" style={{ color: curr.color }}>
                    {curr.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium mb-4">{curr.subtitle}</p>
                  <p className="text-gray-700 text-sm leading-relaxed mb-6">{curr.desc}</p>
                  <ul className="space-y-2">
                    {curr.subjects.map((subj, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: curr.color }}
                        />
                        {subj}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
