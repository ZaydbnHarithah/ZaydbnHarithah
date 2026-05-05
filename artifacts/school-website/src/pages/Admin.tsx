import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LogOut, FileText, Users, Settings, Download, Upload, Plus, Trash2, Edit3, Save, X, Eye, EyeOff } from "lucide-react";
import * as XLSX from "xlsx";

const ADMIN_USER = "admin";
const ADMIN_PASS = "zayd2024";

type Registration = { firstName: string; fatherName: string; grade: string; fatherPhone: string; email: string; submittedAt: string; [key: string]: any };
type Contact = { name: string; phone: string; subject: string; message: string; date: string };
type Inquiry = { name: string; phone: string; notes: string; date: string };
type GradeEntry = { shafahi: number; wazaif: number; muzakara: number; imtihan: number };
type Student = {
  id: string; username: string; password: string;
  name: string; class: string; year: string;
  grades: Array<{ subject: string; sem1: GradeEntry; sem2: GradeEntry }>;
  attendance: { present: number; total: number };
};

const defaultGradeEntry = (): GradeEntry => ({ shafahi: 0, wazaif: 0, muzakara: 0, imtihan: 0 });
function getTotal(g: GradeEntry) { return (g.shafahi + g.wazaif + g.muzakara + g.imtihan) / 2; }

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState(""); const [showPass, setShowPass] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (u === ADMIN_USER && p === ADMIN_PASS) onLogin();
    else setErr("بيانات الدخول غير صحيحة");
  };
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4" dir="rtl">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <img src="/zayd-logo.png" alt="شعار الثانوية" className="h-16 w-auto mx-auto mb-3" />
          <h1 className="text-xl font-black text-gray-900">لوحة التحكم</h1>
          <p className="text-sm text-gray-500">ثانوية زيد بن حارثة الشرعية</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input value={u} onChange={e => setU(e.target.value)} placeholder="اسم المستخدم" autoComplete="username"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm" />
          <div className="relative">
            <input type={showPass ? "text" : "password"} value={p} onChange={e => setP(e.target.value)} placeholder="كلمة المرور" autoComplete="current-password"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm pl-10" />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {err && <p className="text-red-500 text-sm text-center">{err}</p>}
          <button type="submit" className="w-full py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all">دخول</button>
        </form>
      </motion.div>
    </div>
  );
}

type Tab = "registrations" | "contacts" | "students" | "settings";

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("registrations");
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  useEffect(() => {
    setRegistrations(JSON.parse(localStorage.getItem("registrations") || "[]"));
    setContacts(JSON.parse(localStorage.getItem("contacts") || "[]"));
    setInquiries(JSON.parse(localStorage.getItem("inquiries") || "[]"));
    const storedStudents = JSON.parse(localStorage.getItem("students") || "[]");
    if (storedStudents.length === 0) {
      const defaultStudents: Student[] = [
        {
          id: "1", username: "ahmad", password: "2589", name: "أحمد محمود الكريم",
          class: "الصف السابع", year: "2025-2026",
          grades: [
            { subject: "علوم القرآن الكريم", sem1: { shafahi: 22, wazaif: 23, muzakara: 44, imtihan: 85 }, sem2: { shafahi: 23, wazaif: 24, muzakara: 46, imtihan: 88 } },
            { subject: "الفقه الإسلامي", sem1: { shafahi: 20, wazaif: 21, muzakara: 42, imtihan: 80 }, sem2: { shafahi: 22, wazaif: 22, muzakara: 43, imtihan: 82 } },
            { subject: "اللغة العربية", sem1: { shafahi: 21, wazaif: 22, muzakara: 43, imtihan: 82 }, sem2: { shafahi: 22, wazaif: 23, muzakara: 45, imtihan: 85 } },
            { subject: "الرياضيات", sem1: { shafahi: 18, wazaif: 19, muzakara: 36, imtihan: 72 }, sem2: { shafahi: 20, wazaif: 20, muzakara: 38, imtihan: 75 } },
          ],
          attendance: { present: 45, total: 48 },
        }
      ];
      setStudents(defaultStudents);
      localStorage.setItem("students", JSON.stringify(defaultStudents));
    } else {
      setStudents(storedStudents);
    }
  }, []);

  const saveStudents = (updated: Student[]) => {
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  const exportToExcel = (data: any[], filename: string, sheetName: string) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  const importFromExcel = (e: React.ChangeEvent<HTMLInputElement>, type: "students") => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = new Uint8Array(ev.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const ws = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(ws) as any[];
      if (type === "students") {
        const mapped: Student[] = jsonData.map((row, i) => ({
          id: String(i + 1),
          username: String(row["اسم المستخدم"] || ""),
          password: String(row["كلمة المرور"] || ""),
          name: String(row["اسم الطالب"] || ""),
          class: String(row["الصف"] || ""),
          year: String(row["السنة الدراسية"] || "2025-2026"),
          grades: [],
          attendance: { present: Number(row["أيام الحضور"] || 0), total: Number(row["مجموع الأيام"] || 48) },
        }));
        saveStudents(mapped);
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = "";
  };

  const addStudent = () => {
    const newStudent: Student = {
      id: String(Date.now()), username: "", password: "", name: "", class: "الصف السابع", year: "2025-2026",
      grades: [], attendance: { present: 0, total: 48 },
    };
    setEditingStudent(newStudent);
  };

  const deleteStudent = (id: string) => {
    if (!confirm("هل تريد حذف هذا الطالب؟")) return;
    saveStudents(students.filter(s => s.id !== id));
  };

  const saveStudent = (student: Student) => {
    const existing = students.find(s => s.id === student.id);
    if (existing) saveStudents(students.map(s => s.id === student.id ? student : s));
    else saveStudents([...students, student]);
    setEditingStudent(null);
  };

  const addGradeRow = (student: Student) => {
    const updated = { ...student, grades: [...student.grades, { subject: "", sem1: defaultGradeEntry(), sem2: defaultGradeEntry() }] };
    setEditingStudent(updated);
  };

  const tabs = [
    { id: "registrations" as Tab, label: "استمارات التسجيل", icon: <FileText className="w-4 h-4" /> },
    { id: "contacts" as Tab, label: "رسائل التواصل", icon: <FileText className="w-4 h-4" /> },
    { id: "students" as Tab, label: "الطلاب والدرجات", icon: <Users className="w-4 h-4" /> },
    { id: "settings" as Tab, label: "الإعدادات", icon: <Settings className="w-4 h-4" /> },
  ];

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-56 bg-gray-900 text-white flex flex-col z-50">
        <div className="p-5 border-b border-gray-700">
          <img src="/zayd-logo.png" alt="logo" className="h-10 w-auto mx-auto mb-2" />
          <p className="text-center text-xs text-gray-400">لوحة التحكم</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.id ? "bg-[#009D43] text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
              {tab.icon}{tab.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={() => { setLoggedIn(false); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl text-sm transition-all">
            <LogOut className="w-4 h-4" />خروج
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mr-56 p-8">
        {/* Registrations */}
        {activeTab === "registrations" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black text-gray-900">استمارات التسجيل ({registrations.length + inquiries.length})</h1>
              <button onClick={() => exportToExcel([...registrations, ...inquiries], "استمارات-التسجيل", "التسجيل")}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm">
                <Download className="w-4 h-4" />تصدير Excel
              </button>
            </div>
            {registrations.length === 0 && inquiries.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center text-gray-400">لا توجد استمارات تسجيل بعد</div>
            ) : (
              <div className="space-y-4">
                {[...registrations, ...inquiries].map((reg, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-black text-gray-900">{reg.firstName ? `${reg.firstName} ${reg.fatherName}` : reg.name}</h3>
                        <p className="text-sm text-gray-500">{reg.grade || reg.notes || "—"} | {reg.fatherPhone || reg.phone || "—"}</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(reg.submittedAt || reg.date).toLocaleDateString("ar-SA")}</p>
                      </div>
                      <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#009D43]/10 text-[#009D43]">
                        {reg.firstName ? "استمارة كاملة" : "استفسار"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contacts */}
        {activeTab === "contacts" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black text-gray-900">رسائل التواصل ({contacts.length})</h1>
              <button onClick={() => exportToExcel(contacts, "رسائل-التواصل", "الرسائل")}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm">
                <Download className="w-4 h-4" />تصدير Excel
              </button>
            </div>
            {contacts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center text-gray-400">لا توجد رسائل بعد</div>
            ) : (
              <div className="space-y-4">
                {contacts.map((c, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-black text-gray-900">{c.name}</h3>
                      <span className="text-xs text-gray-400">{new Date(c.date).toLocaleDateString("ar-SA")}</span>
                    </div>
                    <p className="text-sm font-medium text-[#009D43] mb-1">{c.subject}</p>
                    <p className="text-sm text-gray-600">{c.message}</p>
                    <p className="text-xs text-gray-400 mt-2" dir="ltr">{c.phone}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Students */}
        {activeTab === "students" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black text-gray-900">الطلاب والدرجات ({students.length})</h1>
              <div className="flex gap-3">
                <label className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all text-sm cursor-pointer">
                  <Upload className="w-4 h-4" />استيراد Excel
                  <input type="file" accept=".xlsx,.xls" className="hidden" onChange={e => importFromExcel(e, "students")} />
                </label>
                <button onClick={() => exportToExcel(students.map(s => ({ "اسم المستخدم": s.username, "كلمة المرور": s.password, "اسم الطالب": s.name, "الصف": s.class, "السنة الدراسية": s.year, "أيام الحضور": s.attendance.present, "مجموع الأيام": s.attendance.total })), "بيانات-الطلاب", "الطلاب")}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm">
                  <Download className="w-4 h-4" />تصدير Excel
                </button>
                <button onClick={addStudent} className="flex items-center gap-2 px-5 py-2.5 bg-[#76005A] text-white font-bold rounded-xl hover:bg-[#9a0075] transition-all text-sm">
                  <Plus className="w-4 h-4" />إضافة طالب
                </button>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-700">
              💡 يمكن استيراد بيانات الطلاب من Excel. يجب أن تحتوي الأعمدة على: اسم المستخدم، كلمة المرور، اسم الطالب، الصف، السنة الدراسية، أيام الحضور، مجموع الأيام.
            </div>

            <div className="space-y-4">
              {students.map(student => (
                <div key={student.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-black text-gray-900">{student.name || "—"}</h3>
                      <p className="text-sm text-gray-500">{student.class} | اسم المستخدم: <span dir="ltr" className="font-mono">{student.username}</span></p>
                      <p className="text-xs text-gray-400 mt-1">الحضور: {student.attendance.present}/{student.attendance.total} | عدد المواد: {student.grades.length}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingStudent(student)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => deleteStudent(student.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div>
            <h1 className="text-2xl font-black text-gray-900 mb-6">الإعدادات</h1>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-black text-gray-900 mb-4">إدارة البيانات</h2>
              <div className="space-y-3">
                <button onClick={() => { if (confirm("هل تريد حذف جميع استمارات التسجيل؟")) { localStorage.removeItem("registrations"); localStorage.removeItem("inquiries"); setRegistrations([]); setInquiries([]); } }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-all text-sm border border-red-200">
                  <Trash2 className="w-4 h-4" />حذف جميع استمارات التسجيل
                </button>
                <button onClick={() => { if (confirm("هل تريد حذف جميع الرسائل؟")) { localStorage.removeItem("contacts"); setContacts([]); } }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-all text-sm border border-red-200">
                  <Trash2 className="w-4 h-4" />حذف جميع رسائل التواصل
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full my-4 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-black text-gray-900">تعديل بيانات الطالب</h2>
              <button onClick={() => setEditingStudent(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "اسم الطالب", key: "name" as keyof Student },
                  { label: "اسم المستخدم", key: "username" as keyof Student },
                  { label: "كلمة المرور", key: "password" as keyof Student },
                  { label: "الصف", key: "class" as keyof Student },
                  { label: "السنة الدراسية", key: "year" as keyof Student },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">{f.label}</label>
                    <input value={String(editingStudent[f.key] || "")}
                      onChange={e => setEditingStudent({ ...editingStudent, [f.key]: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 focus:border-[#009D43] outline-none" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">الحضور (حاضر/مجموع)</label>
                  <div className="flex gap-1">
                    <input type="number" value={editingStudent.attendance.present}
                      onChange={e => setEditingStudent({ ...editingStudent, attendance: { ...editingStudent.attendance, present: Number(e.target.value) } })}
                      className="w-1/2 px-3 py-2 text-sm rounded-xl border border-gray-200 focus:border-[#009D43] outline-none" placeholder="حاضر" />
                    <input type="number" value={editingStudent.attendance.total}
                      onChange={e => setEditingStudent({ ...editingStudent, attendance: { ...editingStudent.attendance, total: Number(e.target.value) } })}
                      className="w-1/2 px-3 py-2 text-sm rounded-xl border border-gray-200 focus:border-[#009D43] outline-none" placeholder="مجموع" />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-gray-600">المواد والدرجات</label>
                  <button type="button" onClick={() => addGradeRow(editingStudent)} className="text-xs text-[#009D43] font-bold flex items-center gap-1 hover:underline">
                    <Plus className="w-3 h-3" />إضافة مادة
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-right p-2 font-bold text-gray-600">المادة</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">ش1</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">و1</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">م1</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">ا1</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">ش2</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">و2</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">م2</th>
                        <th className="text-center p-2 font-bold text-gray-500 w-12">ا2</th>
                        <th className="w-8"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {editingStudent.grades.map((g, i) => (
                        <tr key={i} className="border-t border-gray-100">
                          <td className="p-1">
                            <input value={g.subject} onChange={e => { const grades = [...editingStudent.grades]; grades[i] = { ...g, subject: e.target.value }; setEditingStudent({ ...editingStudent, grades }); }}
                              className="w-full px-2 py-1 rounded-lg border border-gray-200 text-xs" placeholder="اسم المادة" />
                          </td>
                          {(["sem1", "sem2"] as const).map(sem => (
                            (["shafahi", "wazaif", "muzakara", "imtihan"] as (keyof GradeEntry)[]).map(key => (
                              <td key={`${sem}-${key}`} className="p-1">
                                <input type="number" min="0" max={key === "imtihan" ? 100 : key === "muzakara" ? 50 : 25}
                                  value={g[sem][key]}
                                  onChange={e => { const grades = [...editingStudent.grades]; grades[i] = { ...g, [sem]: { ...g[sem], [key]: Number(e.target.value) } }; setEditingStudent({ ...editingStudent, grades }); }}
                                  className="w-full px-1 py-1 rounded-lg border border-gray-200 text-center text-xs" />
                              </td>
                            ))
                          ))}
                          <td className="p-1 text-center">
                            <button type="button" onClick={() => { const grades = editingStudent.grades.filter((_, j) => j !== i); setEditingStudent({ ...editingStudent, grades }); }}
                              className="text-red-400 hover:text-red-600"><X className="w-3 h-3" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-400 mt-2">ش=شفهي /25، و=وظائف /25، م=مذاكرة /50، ا=امتحان /100 | الفصل الأول (1) والثاني (2)</p>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => saveStudent(editingStudent)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm">
                  <Save className="w-4 h-4" />حفظ
                </button>
                <button onClick={() => setEditingStudent(null)} className="px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all text-sm">إلغاء</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
