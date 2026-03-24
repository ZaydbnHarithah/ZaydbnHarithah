import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { BookOpen, Calendar, Bell, TrendingUp, User, LogOut, FileText } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

type LoginData = { username: string; password: string };

const mockStudent = {
  name: "أحمد محمود الكريم",
  class: "الصف العاشر - الشعبة أ",
  year: "2025-2026",
  grades: [
    { subject: "علوم القرآن الكريم", grade: 95, max: 100 },
    { subject: "الفقه الإسلامي", grade: 88, max: 100 },
    { subject: "اللغة العربية", grade: 90, max: 100 },
    { subject: "اللغة الإنجليزية", grade: 82, max: 100 },
    { subject: "الرياضيات", grade: 78, max: 100 },
    { subject: "العلوم", grade: 85, max: 100 },
  ],
  attendance: { present: 45, total: 48, percentage: 93.75 },
  announcements: [
    { date: "20 مارس 2026", text: "اجتماع أولياء الأمور بتاريخ 28 مارس 2026 في تمام الساعة 5 مساءً" },
    { date: "15 مارس 2026", text: "امتحانات الفصل الثاني تبدأ يوم الاثنين الموافق 1 أبريل 2026" },
    { date: "10 مارس 2026", text: "رحلة المدرسة السنوية بتاريخ 5 أبريل 2026 - يرجى التسجيل مسبقاً" },
  ],
};

const quickLinks = [
  { icon: <BookOpen className="w-5 h-5" />, label: "المواد الدراسية" },
  { icon: <Calendar className="w-5 h-5" />, label: "الجدول الدراسي" },
  { icon: <TrendingUp className="w-5 h-5" />, label: "تقرير التقدم" },
  { icon: <FileText className="w-5 h-5" />, label: "الواجبات" },
];

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginData>();
  const [error, setError] = useState("");

  const onSubmit = async (data: LoginData) => {
    await new Promise(r => setTimeout(r, 1000));
    if (data.username && data.password) {
      onLogin();
    } else {
      setError("يرجى إدخال بيانات صحيحة");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-[#009D43]/5 to-[#76005A]/5 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img
            src="/name.png"
            alt="مدرسة زيد بن حارثة الشرعية"
            className="h-14 w-auto mx-auto object-contain mb-2"
          />
          <img
            src="/logo.png"
            alt="شعار المدرسة"
            className="h-14 w-auto mx-auto object-contain mb-3"
          />
          <h1 className="text-2xl font-black text-gray-900">بوابة الأهل</h1>
          <p className="text-gray-500 text-sm mt-1">أدخل بيانات الدخول للمتابعة</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              اسم المستخدم
            </label>
            <input
              {...register("username", { required: true })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all"
              placeholder="أدخل اسم المستخدم"
            />
            {errors.username && <p className="text-red-500 text-xs mt-1">هذا الحقل مطلوب</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              كلمة المرور
            </label>
            <input
              type="password"
              {...register("password", { required: true })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">هذا الحقل مطلوب</p>}
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-[#009D43] hover:bg-[#007a34] text-white font-bold rounded-xl transition-all disabled:opacity-60 shadow-md mt-2"
          >
            {isSubmitting ? "جارٍ الدخول..." : "تسجيل الدخول"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          للحصول على بيانات الدخول، تواصل مع إدارة المدرسة
        </p>
      </motion.div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-[#009D43] to-[#007a34] rounded-2xl p-8 text-white mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-48 h-48 bg-white/5 rounded-full -translate-x-16 -translate-y-16" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-8 translate-y-8" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-white/80 text-sm mb-1">مرحباً بكم في رحاب</p>
              <h1 className="text-2xl sm:text-3xl font-black mb-3">مدرسة زيد بن حارثة</h1>
              <p className="text-white/90 text-sm leading-relaxed max-w-2xl">
                أهلاً بكم في رحاب مدرسة زيد بن حارثة.. شركاؤنا في بناء جيلٍ قرآنيٍّ مبدع.
                نسعد بمتابعتكم لرحلة ابنكم التعليمية والتربوية، سائلين المولى أن يوفقنا
                وإياكم لما فيه خير الدارين.
              </p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 rounded-xl transition-all text-sm font-semibold self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" />
              خروج
            </button>
          </div>
        </motion.div>

        {/* Student Info */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#009D43]/10 rounded-full flex items-center justify-center">
              <User className="w-7 h-7 text-[#009D43]" />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900">{mockStudent.name}</h2>
              <p className="text-gray-500 text-sm">{mockStudent.class} | السنة الدراسية {mockStudent.year}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Grades */}
          <div className="lg:col-span-2">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6"
            >
              <h3 className="text-lg font-black text-gray-900 mb-5 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#009D43]" />
                نتائج الفصل الدراسي الأول
              </h3>
              <div className="space-y-3">
                {mockStudent.grades.map((g, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{g.subject}</span>
                      <span className="font-bold" style={{ color: g.grade >= 90 ? "#009D43" : g.grade >= 75 ? "#f59e0b" : "#ef4444" }}>
                        {g.grade}/{g.max}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(g.grade / g.max) * 100}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: g.grade >= 90 ? "#009D43" : g.grade >= 75 ? "#f59e0b" : "#ef4444" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {quickLinks.map((link, i) => (
                <button
                  key={i}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center gap-2 hover:border-[#009D43] hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 bg-[#009D43]/10 rounded-full flex items-center justify-center text-[#009D43]">
                    {link.icon}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 text-center">{link.label}</span>
                </button>
              ))}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Attendance */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#009D43]" />
                سجل الحضور
              </h3>
              <div className="text-center">
                <div className="text-4xl font-black text-[#009D43] mb-1">
                  {mockStudent.attendance.percentage.toFixed(0)}٪
                </div>
                <p className="text-sm text-gray-500">
                  {mockStudent.attendance.present} يوماً من أصل {mockStudent.attendance.total}
                </p>
              </div>
            </motion.div>

            {/* Announcements */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#009D43]" />
                إشعارات المدرسة
              </h3>
              <div className="space-y-4">
                {mockStudent.announcements.map((ann, i) => (
                  <div key={i} className="border-r-2 border-[#009D43] pr-3">
                    <p className="text-xs text-gray-400 mb-1">{ann.date}</p>
                    <p className="text-sm text-gray-700 leading-relaxed">{ann.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Parents() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="pt-0">
      <AnimatePresence mode="wait">
        {!loggedIn ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginForm onLogin={() => setLoggedIn(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Dashboard onLogout={() => setLoggedIn(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
