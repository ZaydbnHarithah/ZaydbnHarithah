import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { BookOpen, Calendar, Bell, TrendingUp, User, LogOut, FileText } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] as any },
  }),
};

type LoginData = { username: string; password: string };

type GradeEntry = {
  shafahi: number; wazaif: number; muzakara: number; imtihan: number;
};

type SubjectGrades = {
  subject: string;
  sem1: GradeEntry;
  sem2: GradeEntry;
};

const mockStudent = {
  name: "أحمد محمود الكريم",
  class: "الصف السابع",
  year: "2025-2026",
  grades: [
    { subject: "علوم القرآن الكريم", sem1: { shafahi: 22, wazaif: 23, muzakara: 44, imtihan: 85 }, sem2: { shafahi: 23, wazaif: 24, muzakara: 46, imtihan: 88 } },
    { subject: "الفقه الإسلامي", sem1: { shafahi: 20, wazaif: 21, muzakara: 42, imtihan: 80 }, sem2: { shafahi: 22, wazaif: 22, muzakara: 43, imtihan: 82 } },
    { subject: "اللغة العربية", sem1: { shafahi: 21, wazaif: 22, muzakara: 43, imtihan: 82 }, sem2: { shafahi: 22, wazaif: 23, muzakara: 45, imtihan: 85 } },
    { subject: "اللغة الإنجليزية", sem1: { shafahi: 19, wazaif: 20, muzakara: 38, imtihan: 78 }, sem2: { shafahi: 20, wazaif: 21, muzakara: 40, imtihan: 80 } },
    { subject: "الرياضيات", sem1: { shafahi: 18, wazaif: 19, muzakara: 36, imtihan: 72 }, sem2: { shafahi: 20, wazaif: 20, muzakara: 38, imtihan: 75 } },
    { subject: "العلوم", sem1: { shafahi: 20, wazaif: 21, muzakara: 40, imtihan: 82 }, sem2: { shafahi: 21, wazaif: 22, muzakara: 42, imtihan: 84 } },
  ] as SubjectGrades[],
  attendance: { present: 45, total: 48, percentage: 93.75 },
  announcements: [
    { date: "20 مارس 2026", text: "اجتماع أولياء الأمور بتاريخ 28 مارس 2026 في تمام الساعة 5 مساءً" },
    { date: "15 مارس 2026", text: "امتحانات الفصل الثاني تبدأ يوم الاثنين الموافق 1 أبريل 2026" },
    { date: "10 مارس 2026", text: "رحلة الثانوية السنوية بتاريخ 5 أبريل 2026 - يرجى التسجيل مسبقاً" },
  ],
};

function getTotal(g: GradeEntry) { return (g.shafahi + g.wazaif + g.muzakara + g.imtihan) / 2; }
function getMaxTotal() { return (25 + 25 + 50 + 100) / 2; }
function getPercent(g: GradeEntry) { return (getTotal(g) / getMaxTotal()) * 100; }
function getSemAvg(grades: SubjectGrades[], sem: "sem1" | "sem2") {
  const totals = grades.map(g => getTotal(g[sem]));
  return totals.reduce((a, b) => a + b, 0) / totals.length;
}
function getColor(pct: number) { return pct >= 85 ? "#009D43" : pct >= 70 ? "#f59e0b" : "#ef4444"; }

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginData>();
  const [error, setError] = useState("");

  const onSubmit = async (data: LoginData) => {
    await new Promise(r => setTimeout(r, 800));
    const users = JSON.parse(localStorage.getItem("students") || "[]");
    const found = users.find((u: { username: string; password: string }) =>
      u.username === data.username && u.password === data.password
    );
    if (data.username === "ahmad" && data.password === "2589") {
      onLogin();
    } else if (found) {
      onLogin();
    } else {
      setError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-[#009D43]/5 to-[#76005A]/5 p-4 pt-24">
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/zayd-name.png" alt="ثانوية زيد بن حارثة الشرعية" className="h-16 w-auto mx-auto object-contain mb-4" />
          <h1 className="text-2xl font-black text-gray-900">بوابة الأهل</h1>
          <p className="text-gray-500 text-sm mt-1">أدخل بيانات الدخول للمتابعة</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">اسم المستخدم</label>
            <input {...register("username", { required: true })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all"
              placeholder="أدخل اسم المستخدم" autoComplete="username" />
            {errors.username && <p className="text-red-500 text-xs mt-1">هذا الحقل مطلوب</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">كلمة المرور</label>
            <input type="password" {...register("password", { required: true })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all"
              placeholder="••••••••" autoComplete="current-password" />
            {errors.password && <p className="text-red-500 text-xs mt-1">هذا الحقل مطلوب</p>}
          </div>
          {error && <p className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">{error}</p>}
          <button type="submit" disabled={isSubmitting}
            className="w-full py-3.5 bg-[#009D43] hover:bg-[#007a34] text-white font-bold rounded-xl transition-all disabled:opacity-60 shadow-md mt-2">
            {isSubmitting ? "جارٍ الدخول..." : "تسجيل الدخول"}
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-6">للحصول على بيانات الدخول، تواصل مع إدارة الثانوية</p>
      </motion.div>
    </div>
  );
}

function GradesTable({ grades }: { grades: SubjectGrades[] }) {
  const [activeSem, setActiveSem] = useState<"sem1" | "sem2" | "annual">("sem1");
  const semLabel = activeSem === "sem1" ? "الفصل الأول" : activeSem === "sem2" ? "الفصل الثاني" : "المعدل السنوي";

  return (
    <div>
      <div className="flex gap-2 mb-5 flex-wrap">
        {(["sem1", "sem2", "annual"] as const).map((s) => (
          <button key={s} onClick={() => setActiveSem(s)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSem === s ? "bg-[#009D43] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            {s === "sem1" ? "الفصل الأول" : s === "sem2" ? "الفصل الثاني" : "المعدل السنوي"}
          </button>
        ))}
      </div>

      {activeSem !== "annual" ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 rounded-xl">
                <th className="text-right py-3 px-4 font-bold text-gray-700">المادة</th>
                <th className="text-center py-3 px-3 font-bold text-gray-600 text-xs">شفهي<br/><span className="text-gray-400">/25</span></th>
                <th className="text-center py-3 px-3 font-bold text-gray-600 text-xs">وظائف<br/><span className="text-gray-400">/25</span></th>
                <th className="text-center py-3 px-3 font-bold text-gray-600 text-xs">مذاكرة<br/><span className="text-gray-400">/50</span></th>
                <th className="text-center py-3 px-3 font-bold text-gray-600 text-xs">امتحان<br/><span className="text-gray-400">/100</span></th>
                <th className="text-center py-3 px-3 font-bold text-gray-600 text-xs">مجموع<br/><span className="text-gray-400">/100</span></th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g, i) => {
                const entry = g[activeSem];
                const total = getTotal(entry);
                const pct = getPercent(entry);
                return (
                  <tr key={i} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-800">{g.subject}</td>
                    <td className="py-3 px-3 text-center text-gray-700">{entry.shafahi}</td>
                    <td className="py-3 px-3 text-center text-gray-700">{entry.wazaif}</td>
                    <td className="py-3 px-3 text-center text-gray-700">{entry.muzakara}</td>
                    <td className="py-3 px-3 text-center text-gray-700">{entry.imtihan}</td>
                    <td className="py-3 px-3 text-center font-black" style={{ color: getColor(pct) }}>
                      {total.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-200 bg-gray-50">
                <td className="py-3 px-4 font-black text-gray-900" colSpan={5}>المتوسط</td>
                <td className="py-3 px-3 text-center font-black text-[#009D43]">
                  {getSemAvg(grades, activeSem).toFixed(1)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div className="space-y-3">
          {grades.map((g, i) => {
            const avg = (getTotal(g.sem1) + getTotal(g.sem2)) / 2;
            const pct = (avg / getMaxTotal()) * 100;
            return (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{g.subject}</span>
                  <span className="font-black" style={{ color: getColor(pct) }}>{avg.toFixed(1)}/100</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
                    className="h-full rounded-full" style={{ backgroundColor: getColor(pct) }} />
                </div>
              </div>
            );
          })}
          <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
            <span className="font-black text-gray-900">المعدل السنوي العام</span>
            <span className="text-xl font-black text-[#009D43]">
              {((getSemAvg(grades, "sem1") + getSemAvg(grades, "sem2")) / 2).toFixed(1)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const quickLinks = [
    { icon: <BookOpen className="w-5 h-5" />, label: "المواد الدراسية" },
    { icon: <Calendar className="w-5 h-5" />, label: "الجدول الدراسي" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "تقرير التقدم" },
    { icon: <FileText className="w-5 h-5" />, label: "الواجبات" },
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-[#009D43] to-[#007a34] rounded-2xl p-8 text-white mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 bg-white/5 rounded-full -translate-x-16 -translate-y-16" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-white/80 text-sm mb-1">مرحباً بكم في رحاب</p>
              <h1 className="text-2xl sm:text-3xl font-black mb-3">ثانوية زيد بن حارثة الشرعية</h1>
              <p className="text-white/90 text-sm leading-relaxed max-w-2xl">
                أهلاً بكم في بوابة الأهل.. شركاؤنا في بناء جيلٍ قرآنيٍّ مبدع.
                نسعد بمتابعتكم لرحلة ابنكم التعليمية والتربوية.
              </p>
            </div>
            <button onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 rounded-xl transition-all text-sm font-semibold self-start sm:self-auto">
              <LogOut className="w-4 h-4" />خروج
            </button>
          </div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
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
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-black text-gray-900 mb-5 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#009D43]" />النتائج الدراسية
              </h3>
              <GradesTable grades={mockStudent.grades} />
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quickLinks.map((link, i) => (
                <button key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center gap-2 hover:border-[#009D43] hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-[#009D43]/10 rounded-full flex items-center justify-center text-[#009D43]">{link.icon}</div>
                  <span className="text-xs font-semibold text-gray-700 text-center">{link.label}</span>
                </button>
              ))}
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#009D43]" />سجل الحضور
              </h3>
              <div className="text-center">
                <div className="text-4xl font-black text-[#009D43] mb-1">{mockStudent.attendance.percentage.toFixed(0)}٪</div>
                <p className="text-sm text-gray-500">{mockStudent.attendance.present} يوماً من أصل {mockStudent.attendance.total}</p>
              </div>
            </motion.div>
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#009D43]" />إشعارات الثانوية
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
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <LoginForm onLogin={() => setLoggedIn(true)} />
          </motion.div>
        ) : (
          <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Dashboard onLogout={() => setLoggedIn(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
