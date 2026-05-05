import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, FileText, Users, Settings, Download, Upload, Plus, Trash2, Edit2, Save, X, Eye, EyeOff, BookOpen, Star, Shield, ClipboardList, ChevronDown, ChevronUp, CheckCircle, Link as LinkIcon } from "lucide-react";
import { loadSharia, saveSharia, loadEducational, saveEducational, type CurriculumGrade, type EduGrade } from "@/data/curriculum";
import { saveFile, getFileUrl, listFileKeys, deleteFile } from "@/lib/fileStorage";

// ─── Types ────────────────────────────────────────────────────────────────────
type AdminUser = { id: string; name: string; username: string; password: string; role: string };

// ─── Auth ─────────────────────────────────────────────────────────────────────
function initAdminUsers(): AdminUser[] {
  try {
    const stored = localStorage.getItem("adminUsers");
    if (stored) return JSON.parse(stored);
  } catch { /* */ }
  const def: AdminUser[] = [{ id: "super", name: "المدير الرئيسي", username: "admin", password: "zayd2024", role: "superadmin" }];
  localStorage.setItem("adminUsers", JSON.stringify(def));
  return def;
}

function checkLogin(username: string, password: string): boolean {
  const users = initAdminUsers();
  return users.some(u => u.username === username && u.password === password);
}

// ─── Shared Styles ────────────────────────────────────────────────────────────
const inputCls = "w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none text-sm transition-all";
const btnGreen = "px-5 py-2.5 bg-[#009D43] hover:bg-[#007a34] text-white font-bold rounded-xl text-sm transition-all shadow-sm flex items-center gap-2";
const btnGray = "px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm transition-all";

function EmptyState({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="text-center py-16 text-gray-400">
      <div className="text-5xl mb-3">{icon}</div>
      <p className="font-medium">{label}</p>
    </div>
  );
}

// ─── Registrations Tab ────────────────────────────────────────────────────────
function RegistrationsTab() {
  const [items] = useState<any[]>(() => JSON.parse(localStorage.getItem("inquiries") || "[]"));
  const [sel, setSel] = useState<string | null>(null);

  if (!items.length) return <EmptyState icon="📋" label="لا يوجد طلبات تسجيل بعد" />;
  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-400 mb-4">{items.length} طلب تسجيل</p>
      {items.map((item, i) => {
        const key = item.submittedAt + i;
        return (
          <div key={key} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-black text-gray-900">{item.studentName || "—"}</div>
                <div className="text-sm text-gray-500">
                  {item.grade ? `الصف ${item.grade}` : ""}
                  {item.submittedAt ? ` • ${new Date(item.submittedAt).toLocaleDateString("ar-SA")}` : ""}
                </div>
              </div>
              <button onClick={() => setSel(sel === key ? null : key)} className="text-[#009D43] text-xs font-bold hover:underline">
                {sel === key ? "إخفاء" : "عرض التفاصيل"}
              </button>
            </div>
            <AnimatePresence>
              {sel === key && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["اسم الأب", item.fatherName], ["اسم الأم", item.motherName],
                      ["تاريخ الميلاد", item.birthDate], ["العنوان", item.address],
                      ["رقم التواصل", item.phoneCode ? `${item.phoneCode}${item.phone}` : item.phone],
                      ["البريد الإلكتروني", item.email],
                      ["صاحب الرقم", item.phoneOwner === "غير ذلك" ? item.phoneOwnerOther : item.phoneOwner],
                      ["صاحب البريد", item.emailOwner === "غير ذلك" ? item.emailOwnerOther : item.emailOwner],
                    ].map(([k, v]) => v ? (
                      <div key={k as string}><p className="text-xs text-gray-400">{k}</p><p className="font-medium text-gray-900">{v as string}</p></div>
                    ) : null)}
                    {item.notes && (
                      <div className="col-span-2"><p className="text-xs text-gray-400">ملاحظات</p><p className="font-medium text-gray-900">{item.notes}</p></div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ─── Contacts Tab ─────────────────────────────────────────────────────────────
function ContactsTab() {
  const [items] = useState<any[]>(() => JSON.parse(localStorage.getItem("contacts") || "[]"));
  if (!items.length) return <EmptyState icon="✉️" label="لا يوجد رسائل بعد" />;
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex justify-between mb-2">
            <div className="font-black text-gray-900">{item.name}</div>
            <span className="text-xs text-gray-400">{item.date ? new Date(item.date).toLocaleDateString("ar-SA") : ""}</span>
          </div>
          <p className="text-xs text-gray-500 mb-2">{item.phone} {item.subject ? `• ${item.subject}` : ""}</p>
          <p className="text-sm text-gray-700 leading-relaxed">{item.message}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Students Tab ─────────────────────────────────────────────────────────────
function StudentsTab() {
  const [students, setStudents] = useState<any[]>(() => JSON.parse(localStorage.getItem("students") || "[]"));
  const [form, setForm] = useState({ name: "", grade: "سابع", parent: "" });
  const [adding, setAdding] = useState(false);

  const addStudent = () => {
    if (!form.name) return;
    const updated = [...students, { id: Date.now().toString(), ...form }];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    setForm({ name: "", grade: "سابع", parent: "" });
    setAdding(false);
  };

  const remove = (id: string) => {
    const updated = students.filter((s: any) => s.id !== id);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-gray-500">{students.length} طالب مسجّل</p>
        <button onClick={() => setAdding(true)} className={btnGreen}><Plus className="w-4 h-4" />إضافة طالب</button>
      </div>
      {adding && (
        <div className="bg-white rounded-2xl border border-[#009D43]/30 p-5 mb-4 shadow-sm">
          <h3 className="font-bold mb-3 text-gray-900">إضافة طالب جديد</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="اسم الطالب" />
            <select value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })} className={inputCls}>
              {["سابع", "ثامن", "تاسع", "عاشر", "حادي عشر", "ثاني عشر"].map(g => <option key={g}>{g}</option>)}
            </select>
            <input value={form.parent} onChange={e => setForm({ ...form, parent: e.target.value })} className={inputCls} placeholder="ولي الأمر" />
          </div>
          <div className="flex gap-2">
            <button onClick={addStudent} className={btnGreen}>حفظ</button>
            <button onClick={() => setAdding(false)} className={btnGray}>إلغاء</button>
          </div>
        </div>
      )}
      {!students.length ? <EmptyState icon="👨‍🎓" label="لا يوجد طلاب مسجّلون بعد" /> : (
        <div className="space-y-3">
          {students.map((s: any) => (
            <div key={s.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-between shadow-sm">
              <div>
                <p className="font-bold text-gray-900">{s.name}</p>
                <p className="text-sm text-gray-500">الصف {s.grade}{s.parent ? ` • ${s.parent}` : ""}</p>
              </div>
              <button onClick={() => remove(s.id)} className="text-red-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Curriculum Tab ───────────────────────────────────────────────────────────
function CurriculumTab() {
  const [sub, setSub] = useState<"sharia" | "educational">("sharia");
  const [sharia, setSharia] = useState<CurriculumGrade[]>([]);
  const [educational, setEducational] = useState<EduGrade[]>([]);
  const [idbKeys, setIdbKeys] = useState<string[]>([]);
  const [openGrade, setOpenGrade] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [urlInputs, setUrlInputs] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSharia(loadSharia());
    setEducational(loadEducational());
    listFileKeys().then(setIdbKeys);
  }, []);

  const getFileStatus = (subj: { fileUrl: string | null; fileKey: string }) => {
    if (subj.fileUrl) return { status: "static", label: "متوفر (ثابت)" };
    if (idbKeys.includes(subj.fileKey)) return { status: "uploaded", label: "مرفوع" };
    return { status: "none", label: "غير متوفر" };
  };

  const handleUpload = async (subjId: string, fileKey: string, file: File) => {
    setUploading(subjId);
    try {
      await saveFile(fileKey, file);
      const keys = await listFileKeys();
      setIdbKeys(keys);
    } finally {
      setUploading(null);
    }
  };

  const handleUrlSave = (gradeId: string, subjId: string, url: string) => {
    const updated = sharia.map(g => g.id === gradeId ? {
      ...g, subjects: g.subjects.map(s => s.id === subjId ? { ...s, fileUrl: url || null } : s)
    } : g);
    setSharia(updated);
    saveSharia(updated);
  };

  const handleSubjNameChangeSharia = (gradeId: string, subjId: string, name: string) => {
    setSharia(prev => prev.map(g => g.id === gradeId ? {
      ...g, subjects: g.subjects.map(s => s.id === subjId ? { ...s, name } : s)
    } : g));
  };

  const handleSubjNameChangeEdu = (gradeId: string, subjId: string, name: string) => {
    setEducational(prev => prev.map(g => g.id === gradeId ? {
      ...g, subjects: g.subjects.map(s => s.id === subjId ? { ...s, name } : s)
    } : g));
  };

  const handleDeleteIdbFile = async (fileKey: string) => {
    await deleteFile(fileKey);
    setIdbKeys(prev => prev.filter(k => k !== fileKey));
  };

  const saveAll = () => {
    saveSharia(sharia);
    saveEducational(educational);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
          <button onClick={() => setSub("sharia")} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${sub === "sharia" ? "bg-[#009D43] text-white shadow-sm" : "text-gray-500"}`}>📖 الشرعي</button>
          <button onClick={() => setSub("educational")} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${sub === "educational" ? "bg-[#76005A] text-white shadow-sm" : "text-gray-500"}`}>📚 التربوي</button>
        </div>
        <button onClick={saveAll} className={btnGreen}>
          {saved ? <><CheckCircle className="w-4 h-4" />تم الحفظ</> : <><Save className="w-4 h-4" />حفظ التغييرات</>}
        </button>
      </div>

      {sub === "sharia" ? (
        <div className="space-y-3">
          <p className="text-xs text-gray-400 mb-3">عدّل أسماء المواد أو ارفع ملفات PDF أو أدخل رابطاً لكل مادة.</p>
          {sharia.map(grade => (
            <div key={grade.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <button onClick={() => setOpenGrade(openGrade === grade.id ? null : grade.id)}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors text-right">
                <div>
                  <p className="font-black text-gray-900">{grade.name}</p>
                  <p className="text-xs text-gray-500">{grade.subjects.length} مادة • {grade.level}</p>
                </div>
                {openGrade === grade.id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {openGrade === grade.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="border-t border-gray-100 p-4 space-y-3 bg-gray-50">
                      {grade.subjects.map(subj => {
                        const { status, label } = getFileStatus(subj);
                        return (
                          <div key={subj.id} className="bg-white rounded-xl border border-gray-200 p-4">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <input value={subj.name} onChange={e => handleSubjNameChangeSharia(grade.id, subj.id, e.target.value)}
                                className={`${inputCls} flex-1 min-w-32`} />
                              <span className={`px-2 py-1 rounded-lg text-xs font-bold flex-shrink-0 ${status === "static" ? "bg-[#009D43]/15 text-[#009D43]" : status === "uploaded" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                                {label}
                              </span>
                              {status !== "none" && (
                                <button onClick={() => {
                                  if (subj.fileUrl) {
                                    const s2 = sharia.map(g => g.id === grade.id ? { ...g, subjects: g.subjects.map(s => s.id === subj.id ? { ...s, fileUrl: null } : s) } : g);
                                    setSharia(s2);
                                    saveSharia(s2);
                                  } else {
                                    handleDeleteIdbFile(subj.fileKey);
                                  }
                                }} className="text-red-400 hover:text-red-600 flex-shrink-0"><X className="w-4 h-4" /></button>
                              )}
                            </div>
                            <div className="flex gap-2 flex-wrap">
                              <label className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 bg-[#009D43]/10 text-[#009D43] rounded-lg text-xs font-bold hover:bg-[#009D43]/20 transition-colors">
                                <Upload className="w-3.5 h-3.5" />
                                {uploading === subj.id ? "جارٍ الرفع..." : "رفع PDF"}
                                <input type="file" accept="application/pdf" className="sr-only" disabled={uploading === subj.id}
                                  onChange={e => { if (e.target.files?.[0]) handleUpload(subj.id, subj.fileKey, e.target.files[0]); e.target.value = ""; }} />
                              </label>
                              <div className="flex-1 flex gap-1 min-w-0">
                                <input value={urlInputs[subj.id] ?? subj.fileUrl ?? ""} onChange={e => setUrlInputs(prev => ({ ...prev, [subj.id]: e.target.value }))}
                                  className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 text-xs outline-none focus:border-[#009D43] min-w-0" placeholder="أو أدخل رابط ملف PDF..." dir="ltr" />
                                <button onClick={() => handleUrlSave(grade.id, subj.id, urlInputs[subj.id] ?? "")}
                                  className="px-3 py-1.5 bg-gray-700 text-white rounded-lg text-xs font-bold hover:bg-gray-900 transition-colors flex-shrink-0">
                                  <LinkIcon className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-gray-400 mb-3">عدّل أسماء المواد التربوية. الكتب تُنزّل من موقع وزارة التربية.</p>
          {educational.map(grade => (
            <div key={grade.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <button onClick={() => setOpenGrade(openGrade === grade.id ? null : grade.id)}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors text-right">
                <div>
                  <p className="font-black text-gray-900">{grade.name}</p>
                  <p className="text-xs text-gray-500">{grade.subjects.length} مادة</p>
                </div>
                {openGrade === grade.id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              <AnimatePresence>
                {openGrade === grade.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="border-t border-gray-100 p-4 grid grid-cols-2 gap-3 bg-gray-50">
                      {grade.subjects.map(subj => (
                        <input key={subj.id} value={subj.name} onChange={e => handleSubjNameChangeEdu(grade.id, subj.id, e.target.value)}
                          className={`${inputCls} font-medium`} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── School Info Tab ──────────────────────────────────────────────────────────
function SchoolInfoTab() {
  const loadInfo = () => {
    try { return JSON.parse(localStorage.getItem("schoolInfo") || "{}"); } catch { return {}; }
  };
  const [info, setInfo] = useState<Record<string, any>>(loadInfo);
  const [saved, setSaved] = useState<string | null>(null);

  const sections = [
    { key: "achievements", title: "إنجازات متميزة", icon: "🏆" },
    { key: "spiritual", title: "تربية روحية", icon: "🌙" },
    { key: "activities", title: "أنشطة متنوعة", icon: "⭐" },
  ];

  const update = (key: string, field: string, value: string) =>
    setInfo(prev => ({ ...prev, [key]: { ...(prev[key] || {}), [field]: value } }));

  const updateItems = (key: string, text: string) => {
    const items = text.split("\n").map((s: string) => s.trim()).filter(Boolean);
    setInfo(prev => ({ ...prev, [key]: { ...(prev[key] || {}), items } }));
  };

  const save = (key: string) => {
    localStorage.setItem("schoolInfo", JSON.stringify(info));
    setSaved(key);
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div className="space-y-6">
      <p className="text-xs text-gray-400">هذه المعلومات تظهر في نافذة "اعرف أكثر" في صفحة الرئيسية وعن الثانوية.</p>
      {sections.map(sec => (
        <div key={sec.key} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-black text-gray-900 text-lg mb-4">{sec.icon} {sec.title}</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">وصف قصير</label>
              <textarea value={info[sec.key]?.description || ""} onChange={e => update(sec.key, "description", e.target.value)} rows={3}
                className={`${inputCls} resize-none`} placeholder="اكتب وصفاً للقسم..." />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">النقاط (سطر واحد لكل نقطة)</label>
              <textarea value={(info[sec.key]?.items || []).join("\n")} onChange={e => updateItems(sec.key, e.target.value)} rows={4}
                className={`${inputCls} resize-none`} placeholder={"نقطة أولى\nنقطة ثانية\n..."} />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">رابط صورة (اختياري)</label>
              <input value={info[sec.key]?.imageUrl || ""} onChange={e => update(sec.key, "imageUrl", e.target.value)}
                className={inputCls} placeholder="https://..." dir="ltr" />
            </div>
            <button onClick={() => save(sec.key)} className={btnGreen}>
              {saved === sec.key ? <><CheckCircle className="w-4 h-4" />تم الحفظ</> : <><Save className="w-4 h-4" />حفظ</>}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Admin Users Tab ──────────────────────────────────────────────────────────
function AdminUsersTab() {
  const [users, setUsers] = useState<AdminUser[]>(initAdminUsers);
  const [form, setForm] = useState({ name: "", username: "", password: "" });
  const [adding, setAdding] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [showPw, setShowPw] = useState<Record<string, boolean>>({});

  const persist = (updated: AdminUser[]) => {
    setUsers(updated);
    localStorage.setItem("adminUsers", JSON.stringify(updated));
  };

  const addUser = () => {
    if (!form.name || !form.username || !form.password) return;
    persist([...users, { id: Date.now().toString(), ...form, role: "admin" }]);
    setForm({ name: "", username: "", password: "" });
    setAdding(false);
  };

  const removeUser = (id: string) => {
    if (id === "super") return;
    persist(users.filter(u => u.id !== id));
  };

  const updateUser = (id: string, field: string, value: string) =>
    persist(users.map(u => u.id === id ? { ...u, [field]: value } : u));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-gray-500">{users.length} مدير مسجّل</p>
        <button onClick={() => setAdding(true)} className={btnGreen}><Plus className="w-4 h-4" />إضافة مدير</button>
      </div>
      {adding && (
        <div className="bg-white rounded-2xl border border-[#009D43]/30 p-5 mb-4 shadow-sm">
          <h3 className="font-bold mb-3 text-gray-900">إضافة مدير جديد</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">الاسم الكامل *</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="الاسم الكامل" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">اسم المستخدم *</label>
              <input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} className={inputCls} placeholder="username" dir="ltr" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">كلمة المرور *</label>
              <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className={inputCls} placeholder="كلمة مرور قوية" dir="ltr" />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={addUser} className={btnGreen}>إضافة</button>
            <button onClick={() => setAdding(false)} className={btnGray}>إلغاء</button>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {users.map(user => (
          <div key={user.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="w-10 h-10 bg-[#009D43]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#009D43]" />
              </div>
              {editId === user.id ? (
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input value={user.name} onChange={e => updateUser(user.id, "name", e.target.value)} className={inputCls} />
                  <input value={user.username} onChange={e => updateUser(user.id, "username", e.target.value)} className={inputCls} dir="ltr" />
                  <input type="text" value={user.password} onChange={e => updateUser(user.id, "password", e.target.value)} className={inputCls} dir="ltr" />
                </div>
              ) : (
                <div className="flex-1">
                  <p className="font-black text-gray-900">{user.name}</p>
                  <div className="flex items-center gap-3 text-sm text-gray-500 flex-wrap">
                    <span dir="ltr">{user.username}</span>
                    <span>•</span>
                    <span dir="ltr" className="font-mono">{showPw[user.id] ? user.password : "••••••"}</span>
                    <button onClick={() => setShowPw(prev => ({ ...prev, [user.id]: !prev[user.id] }))}>
                      {showPw[user.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              )}
              <div className="flex gap-2 flex-shrink-0">
                {user.role !== "superadmin" && (
                  <>
                    <button onClick={() => setEditId(editId === user.id ? null : user.id)}
                      className="p-2 text-[#009D43] hover:bg-[#009D43]/10 rounded-lg transition-colors">
                      {editId === user.id ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                    </button>
                    <button onClick={() => removeUser(user.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
                {user.role === "superadmin" && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">مدير رئيسي</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkLogin(username, password)) {
      sessionStorage.setItem("isAdminLoggedIn", "true");
      onLogin();
    } else {
      setError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-10 shadow-2xl w-full max-w-sm">
        <div className="text-center mb-8">
          <img src="/zayd-logo.png" alt="الشعار" className="h-20 w-auto mx-auto mb-4 object-contain" />
          <h1 className="text-2xl font-black text-gray-900">لوحة التحكم</h1>
          <p className="text-gray-500 text-sm">ثانوية زيد بن حارثة الشرعية</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input value={username} onChange={e => setUsername(e.target.value)} className={inputCls} placeholder="اسم المستخدم" autoComplete="username" />
          <div className="relative">
            <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
              className={`${inputCls} pr-4 pl-10`} placeholder="كلمة المرور" autoComplete="current-password" dir="ltr" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button type="submit" className="w-full py-3 bg-[#009D43] hover:bg-[#007a34] text-white font-bold rounded-xl transition-all shadow-md text-base">دخول</button>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Main Admin ───────────────────────────────────────────────────────────────
const tabs = [
  { id: "registrations", label: "طلبات التسجيل", emoji: "📋" },
  { id: "contacts", label: "الرسائل", emoji: "✉️" },
  { id: "students", label: "بيانات الطلاب", emoji: "👨‍🎓" },
  { id: "curriculum", label: "إدارة المناهج", emoji: "📖" },
  { id: "schoolInfo", label: "معلومات الثانوية", emoji: "⭐" },
  { id: "adminUsers", label: "المديرون", emoji: "🔐" },
];

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem("isAdminLoggedIn") === "true");
  const [activeTab, setActiveTab] = useState("registrations");

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;

  const logout = () => {
    sessionStorage.removeItem("isAdminLoggedIn");
    setLoggedIn(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-950" dir="rtl">
      <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/zayd-logo.png" alt="الشعار" className="h-9 w-auto object-contain" />
          <div>
            <h1 className="text-white font-black text-sm leading-none">لوحة التحكم</h1>
            <p className="text-gray-400 text-xs">ثانوية زيد بن حارثة</p>
          </div>
        </div>
        <button onClick={logout} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors text-sm font-bold">
          <LogOut className="w-4 h-4" />تسجيل الخروج
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-56 bg-gray-900 border-l border-gray-800 flex-shrink-0 hidden md:flex flex-col py-4 gap-1">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 mx-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-right ${activeTab === tab.id ? "bg-[#009D43] text-white shadow-md" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
              <span className="text-base">{tab.emoji}</span>{tab.label}
            </button>
          ))}
        </aside>

        <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-gray-900 border-t border-gray-800 flex overflow-x-auto">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center py-2 px-1 min-w-0 transition-colors ${activeTab === tab.id ? "text-[#009D43]" : "text-gray-500"}`}>
              <span className="text-lg">{tab.emoji}</span>
              <span className="text-[10px] mt-0.5 truncate w-full text-center">{tab.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        <main className="flex-1 overflow-y-auto p-6 pb-24 md:pb-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-white text-xl font-black mb-6">{tabs.find(t => t.id === activeTab)?.label}</h2>
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {activeTab === "registrations" && <RegistrationsTab />}
                {activeTab === "contacts" && <ContactsTab />}
                {activeTab === "students" && <StudentsTab />}
                {activeTab === "curriculum" && <CurriculumTab />}
                {activeTab === "schoolInfo" && <SchoolInfoTab />}
                {activeTab === "adminUsers" && <AdminUsersTab />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
