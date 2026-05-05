import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, Upload, X } from "lucide-react";

type CountryCode = { code: string; flag: string; label: string };
const countryCodes: CountryCode[] = [
  { code: "+963", flag: "🇸🇾", label: "سوريا" },
  { code: "+961", flag: "🇱🇧", label: "لبنان" },
  { code: "+962", flag: "🇯🇴", label: "الأردن" },
  { code: "+964", flag: "🇮🇶", label: "العراق" },
  { code: "+966", flag: "🇸🇦", label: "السعودية" },
  { code: "+971", flag: "🇦🇪", label: "الإمارات" },
  { code: "+90", flag: "🇹🇷", label: "تركيا" },
  { code: "+49", flag: "🇩🇪", label: "ألمانيا" },
  { code: "+44", flag: "🇬🇧", label: "بريطانيا" },
  { code: "+1", flag: "🇺🇸", label: "أمريكا" },
];

const inputClass = "w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#009D43] focus:ring-2 focus:ring-[#009D43]/20 outline-none transition-all text-sm bg-white";
const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";
const sectionTitle = "text-lg font-black text-[#009D43] mb-4 pb-2 border-b-2 border-[#009D43]/20";

type FormData = {
  grade: string;
  firstName: string; fatherName: string; grandfatherName: string; familyName: string;
  motherFirstName: string; motherFamilyName: string;
  birthPlace: string; birthDate: string; nationality: string;
  registrationPlace: string; registrationNumber: string;
  currentAddress: string; nationalIdStudent: string; nationalIdFather: string;
  fatherPhone: string; fatherPhoneCode: string;
  motherPhone: string; motherPhoneCode: string;
  studentPhone: string; studentPhoneCode: string;
  landlinePhone: string;
  emailOwner: string; emailOwnerOther: string; email: string;
  prevSchool: string; prevSchoolLocation: string;
  docs: { [key: string]: FileList };
  notes: string;
};

function PhoneField({ label, namePrefix, register, errors, control, required = false }:
  { label: string; namePrefix: string; register: any; errors: any; control: any; required?: boolean }) {
  return (
    <div>
      <label className={labelClass}>{label}{required && " *"}</label>
      <div className="flex gap-2">
        <Controller name={`${namePrefix}Code`} control={control} defaultValue="+963"
          render={({ field }) => (
            <select {...field} className={`${inputClass} w-28 flex-shrink-0 px-2`}>
              {countryCodes.map(c => (
                <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
              ))}
            </select>
          )} />
        <input {...register(namePrefix, {
          required: required ? "هذا الحقل مطلوب" : false,
          validate: (v: string) => !v || /^[1-9]\d{8}$/.test(v.replace(/\s/g, "")) || "يجب أن يكون الرقم 9 أرقام ولا يبدأ بـ 0",
        })}
          className={`${inputClass} flex-1`} placeholder="9XX XXX XXX" dir="ltr" maxLength={12} />
      </div>
      {errors[namePrefix] && <p className="text-red-500 text-xs mt-1">{errors[namePrefix].message}</p>}
    </div>
  );
}

type UploadedFile = { name: string; key: string };

export default function Tasgel() {
  const { register, handleSubmit, control, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: { fatherPhoneCode: "+963", motherPhoneCode: "+963", studentPhoneCode: "+963", emailOwner: "الأب" }
  });
  const [submitted, setSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const emailOwner = watch("emailOwner");

  const docFields = [
    { key: "jelaa", label: "صورة الجلاء المدرسي للصف السابق" },
    { key: "fatherPage", label: "صورة صفحة الأب في دفتر العائلة" },
    { key: "motherPage", label: "صورة صفحة الأم في دفتر العائلة" },
    { key: "studentPage", label: "صورة الولد (الطالب) في دفتر العائلة" },
    { key: "qaid", label: "صورة وثيقة إخراج القيد" },
  ];

  const handleFileChange = (key: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const existing = uploadedFiles.filter(f => f.key !== key);
    const newFiles = Array.from(files).map(f => ({ name: f.name, key }));
    setUploadedFiles([...existing, ...newFiles]);
  };

  const removeFile = (key: string) => {
    setUploadedFiles(prev => prev.filter(f => f.key !== key));
  };

  const onSubmit = async (data: FormData) => {
    const existing = JSON.parse(localStorage.getItem("registrations") || "[]");
    existing.push({ ...data, uploadedFiles, submittedAt: new Date().toISOString() });
    localStorage.setItem("registrations", JSON.stringify(existing));
    await new Promise(r => setTimeout(r, 1000));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="rtl">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-lg">
          <div className="w-24 h-24 bg-[#009D43]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-[#009D43]" />
          </div>
          <h1 className="text-3xl font-black text-gray-900 mb-3">تم إرسال الاستمارة بنجاح!</h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            شكراً لكم. سيتواصل معكم فريق القبول في ثانوية زيد بن حارثة الشرعية قريباً
            للتأكيد وتحديد موعد اختبار القبول. بارك الله فيكم.
          </p>
          <div className="flex justify-center gap-3">
            <a href="/" className="px-6 py-3 bg-[#009D43] text-white font-bold rounded-xl hover:bg-[#007a34] transition-all text-sm">
              الصفحة الرئيسية
            </a>
            <a href="https://wa.me/963939623830" target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1da851] transition-all text-sm">
              تواصل عبر واتساب
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4" dir="rtl">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <img src="/zayd-logo.png" alt="شعار الثانوية" className="h-20 w-auto mx-auto object-contain mb-4" />
          <img src="/zayd-name.png" alt="ثانوية زيد بن حارثة الشرعية" className="h-14 w-auto mx-auto object-contain mb-3" />
          <h1 className="text-2xl font-black text-gray-900 mb-1">استمارة التسجيل الرسمية</h1>
          <p className="text-gray-500 text-sm">العام الدراسي 2025-2026</p>
        </div>

        {/* Note */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-800 mb-1">ملاحظة هامة</p>
              <p className="text-amber-700 text-sm leading-relaxed">
                يرجى ملء هذه المعلومات بدقة كما هي موجودة في <strong>«إخراج القيد»</strong> و<strong>«الهوية الشخصية»</strong>،
                مع الانتباه للأحرف مثل <strong>ا أو أ</strong> وحرف <strong>ه أو ة</strong>. يرجى تدقيق ذلك بعناية.
              </p>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Grade Selection */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className={sectionTitle}>الصف المطلوب</h2>
            <div>
              <label className={labelClass}>الصف الدراسي المطلوب التسجيل فيه *</label>
              <div className="grid grid-cols-3 gap-3">
                {["سابع", "ثامن", "تاسع"].map((g) => (
                  <label key={g} className="cursor-pointer">
                    <input type="radio" {...register("grade", { required: "يرجى اختيار الصف" })} value={g} className="sr-only peer" />
                    <div className="text-center py-4 rounded-xl border-2 border-gray-200 peer-checked:border-[#009D43] peer-checked:bg-[#009D43]/5 peer-checked:text-[#009D43] font-bold transition-all hover:border-[#009D43]/50">
                      الصف {g}
                    </div>
                  </label>
                ))}
              </div>
              {errors.grade && <p className="text-red-500 text-xs mt-2">{errors.grade.message}</p>}
            </div>
          </motion.div>

          {/* Personal Info */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className={sectionTitle}>المعلومات الشخصية للطالب</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "firstName", label: "اسم الطالب الأول", placeholder: "الاسم الأول فقط", required: true },
                { name: "fatherName", label: "اسم الأب", placeholder: "اسم الأب فقط", required: true },
                { name: "grandfatherName", label: "اسم الجد", placeholder: "اسم الجد فقط", required: true },
                { name: "familyName", label: "الكنية", placeholder: "كنية العائلة", required: true },
                { name: "motherFirstName", label: "اسم الأم الأول", placeholder: "اسم الأم فقط", required: true },
                { name: "motherFamilyName", label: "كنية الأم", placeholder: "كنية الأم", required: true },
                { name: "birthPlace", label: "مكان الولادة", placeholder: "المدينة / المنطقة", required: true },
                { name: "nationality", label: "الجنسية", placeholder: "سوري / لبناني ...", required: true },
                { name: "registrationPlace", label: "مكان القيد", placeholder: "المحافظة / المنطقة" },
                { name: "registrationNumber", label: "رقم القيد", placeholder: "رقم القيد" },
                { name: "currentAddress", label: "عنوان السكن الحالي", placeholder: "المدينة والحي", required: true },
                { name: "nationalIdStudent", label: "الرقم الوطني للطالب", placeholder: "الرقم الوطني" },
                { name: "nationalIdFather", label: "الرقم الوطني للأب", placeholder: "الرقم الوطني للأب" },
              ].map((field: any) => (
                <div key={field.name} className={field.name === "currentAddress" ? "sm:col-span-2" : ""}>
                  <label className={labelClass}>{field.label}{field.required && " *"}</label>
                  <input {...register(field.name, { required: field.required ? "هذا الحقل مطلوب" : false })}
                    className={inputClass} placeholder={field.placeholder} />
                  {errors[field.name as keyof FormData] && (
                    <p className="text-red-500 text-xs mt-1">{(errors[field.name as keyof FormData] as any)?.message}</p>
                  )}
                </div>
              ))}
              <div>
                <label className={labelClass}>تاريخ الولادة *</label>
                <input type="date" {...register("birthDate", { required: "هذا الحقل مطلوب" })} className={inputClass} />
                {errors.birthDate && <p className="text-red-500 text-xs mt-1">{errors.birthDate.message}</p>}
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className={sectionTitle}>معلومات التواصل</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PhoneField label="رقم التواصل للأب أو ولي الأمر (واتساب واتصال)" namePrefix="fatherPhone" register={register} errors={errors} control={control} required />
              <PhoneField label="رقم التواصل للأم (واتساب واتصال)" namePrefix="motherPhone" register={register} errors={errors} control={control} />
              <PhoneField label="رقم التواصل للطالب (إن وجد)" namePrefix="studentPhone" register={register} errors={errors} control={control} />
              <div>
                <label className={labelClass}>رقم الهاتف الأرضي (إن وجد)</label>
                <input {...register("landlinePhone")} className={inputClass} placeholder="011 XXX XXXX" dir="ltr" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>البريد الإلكتروني</label>
                <div className="flex gap-2">
                  <select {...register("emailOwner")} className={`${inputClass} w-36 flex-shrink-0 px-2`}>
                    <option value="الأب">الأب</option>
                    <option value="الأم">الأم</option>
                    <option value="ولي الأمر">ولي الأمر</option>
                  </select>
                  <input {...register("email", {
                    validate: v => !v || /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(v) || "البريد الإلكتروني غير صحيح",
                    pattern: { value: /^[a-zA-Z0-9._%+\-@.]+$/, message: "يُقبل البريد الإلكتروني باللغة الإنجليزية فقط" }
                  })}
                    className={`${inputClass} flex-1`} placeholder="example@email.com" dir="ltr" />
                </div>
                {emailOwner === "ولي الأمر" && (
                  <input {...register("emailOwnerOther")} className={`${inputClass} mt-2`} placeholder="صلة القرابة" />
                )}
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>
          </motion.div>

          {/* Previous School */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className={sectionTitle}>المدرسة السابقة</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>اسم المدرسة السابقة</label>
                <input {...register("prevSchool")} className={inputClass} placeholder="اسم المدرسة" />
              </div>
              <div>
                <label className={labelClass}>مكان المدرسة السابقة</label>
                <input {...register("prevSchoolLocation")} className={inputClass} placeholder="المدينة / المنطقة" />
              </div>
            </div>
          </motion.div>

          {/* Documents */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className={sectionTitle}>الوثائق المطلوبة</h2>
            <p className="text-sm text-gray-500 mb-5 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              ⚠️ يجب إحضار الوثائق الأصلية للثانوية بتاريخ يُخبركم به فريق القبول لاحقاً. يمكن رفع صور منها الآن.
            </p>
            <div className="space-y-3">
              {docFields.map((doc) => {
                const uploaded = uploadedFiles.filter(f => f.key === doc.key);
                return (
                  <div key={doc.key} className="border border-gray-200 rounded-xl p-4 hover:border-[#009D43]/30 transition-colors">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm font-medium text-gray-700">{doc.label}</span>
                      <label className="flex items-center gap-2 px-4 py-2 bg-[#009D43]/10 hover:bg-[#009D43]/20 text-[#009D43] rounded-lg text-xs font-bold cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />رفع
                        <input type="file" accept="image/*,.pdf" className="hidden" onChange={e => handleFileChange(doc.key, e.target.files)} />
                      </label>
                    </label>
                    <AnimatePresence>
                      {uploaded.map((f, i) => (
                        <motion.div key={i} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                          className="flex items-center justify-between mt-2 bg-green-50 rounded-lg px-3 py-1.5">
                          <span className="text-xs text-green-700 truncate">{f.name}</span>
                          <button type="button" onClick={() => removeFile(doc.key)} className="text-red-400 hover:text-red-600 flex-shrink-0 mr-2">
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Notes */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className={sectionTitle}>معلومات إضافية</h2>
            <textarea {...register("notes")} rows={4}
              className={`${inputClass} resize-none`}
              placeholder="أي معلومات إضافية تودّ إخبارنا بها..." />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <button type="submit" disabled={isSubmitting}
              className="w-full py-4 bg-[#009D43] hover:bg-[#007a34] text-white font-black rounded-2xl transition-all disabled:opacity-60 shadow-lg text-lg">
              {isSubmitting ? "جارٍ إرسال الاستمارة..." : "✅ إرسال استمارة التسجيل"}
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">
              للاستفسار تواصل معنا عبر{" "}
              <a href="https://wa.me/963939623830" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-semibold">واتساب</a>
              {" "}أو{" "}
              <a href="tel:+963939623830" className="text-[#009D43] font-semibold">الهاتف</a>
            </p>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
