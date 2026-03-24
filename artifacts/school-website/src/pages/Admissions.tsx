import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { CheckCircle, AlertCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const conditions = [
  "أن يكون المتقدم من الذكور (المدرسة للبنين فقط)",
  "أن يكون الطالب قد أتم المرحلة الإعدادية بنجاح",
  "أن يُحضر شهادة المرحلة الإعدادية أو ما يعادلها",
  "أن يكون محسن السيرة والسلوك، ويُقدّم شهادة حسن سيرة",
  "أن يكون ملتزماً بالزي المدرسي والنظام الداخلي",
  "استكمال الأوراق الثبوتية المطلوبة خلال المدة المحددة",
  "اجتياز المقابلة الشخصية مع الإدارة بنجاح",
  "موافقة ولي الأمر الخطية على الانتساب والالتزام بالأنظمة",
];

const requiredDocs = [
  "صورة عن الهوية الشخصية أو وثيقة السفر",
  "شهادة الانتهاء من المرحلة الإعدادية مصدّقة",
  "صورتان شمسيتان حديثتان",
  "شهادة حسن سيرة وسلوك",
  "سجل عائلي (قيد عائلي)",
  "استمارة التسجيل مكتملة وموقّعة من ولي الأمر",
];

type FormData = {
  studentName: string;
  dob: string;
  nationality: string;
  previousSchool: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  notes: string;
};

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#76005A] to-[#4a0038] py-20 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            بوابة الانتساب
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-white/85 text-xl"
          >
            انضم إلى مسيرة العلم والإيمان في رحاب مدرسة زيد بن حارثة
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Conditions */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
              className="mb-8"
            >
              <span className="inline-block px-4 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-full text-sm font-bold mb-4">
                شروط القبول
              </span>
              <h2 className="text-2xl font-black text-gray-900 mb-4">
                شروط ومعايير الانتساب
              </h2>
              <div className="space-y-3">
                {conditions.map((cond, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-[#009D43] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-relaxed">{cond}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="bg-amber-50 border border-amber-200 rounded-2xl p-6"
            >
              <div className="flex gap-2 items-center mb-3">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-amber-800">المستندات المطلوبة</h3>
              </div>
              <ul className="space-y-2">
                {requiredDocs.map((doc, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-amber-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-6">
                استمارة التسجيل
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-[#009D43]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-[#009D43]" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">
                    تم استلام طلبكم!
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    سيتواصل معكم فريق القبول في المدرسة خلال ٤٨ ساعة للتأكيد وتحديد
                    موعد المقابلة الشخصية. بارك الله فيكم.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        اسم الطالب الكامل *
                      </label>
                      <input
                        {...register("studentName", { required: "هذا الحقل مطلوب" })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                        placeholder="الاسم الثلاثي"
                      />
                      {errors.studentName && (
                        <p className="text-red-500 text-xs mt-1">{errors.studentName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        تاريخ الميلاد *
                      </label>
                      <input
                        type="date"
                        {...register("dob", { required: "هذا الحقل مطلوب" })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                      />
                      {errors.dob && (
                        <p className="text-red-500 text-xs mt-1">{errors.dob.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        الجنسية
                      </label>
                      <input
                        {...register("nationality")}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                        placeholder="لبناني / سوري / ..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        المدرسة السابقة
                      </label>
                      <input
                        {...register("previousSchool")}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                        placeholder="اسم المدرسة"
                      />
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm font-bold text-gray-600 mb-3">معلومات ولي الأمر</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                          اسم ولي الأمر *
                        </label>
                        <input
                          {...register("parentName", { required: "هذا الحقل مطلوب" })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                          placeholder="الاسم الكامل"
                        />
                        {errors.parentName && (
                          <p className="text-red-500 text-xs mt-1">{errors.parentName.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                          رقم الهاتف *
                        </label>
                        <input
                          type="tel"
                          {...register("parentPhone", { required: "هذا الحقل مطلوب" })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                          placeholder="+961 XX XXX XXX"
                          dir="ltr"
                        />
                        {errors.parentPhone && (
                          <p className="text-red-500 text-xs mt-1">{errors.parentPhone.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      {...register("parentEmail")}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                      placeholder="example@email.com"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      العنوان / منطقة السكن
                    </label>
                    <input
                      {...register("address")}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm"
                      placeholder="المدينة والحي"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      ملاحظات إضافية
                    </label>
                    <textarea
                      {...register("notes")}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm resize-none"
                      placeholder="أي معلومات إضافية تودّ إخبارنا بها..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#009D43] hover:bg-[#007a34] text-white font-bold rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                  >
                    {isSubmitting ? "جارٍ إرسال الطلب..." : "إرسال طلب التسجيل"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
