import { useState } from "react";
import { ChevronDown } from "lucide-react";

const countries = [
  { code: "+963", flag: "🇸🇾", name: "سوريا", pattern: /^9\d{8}$/, placeholder: "9XX XXX XXX", max: 9 },
  { code: "+961", flag: "🇱🇧", name: "لبنان", pattern: /^\d{7,8}$/, placeholder: "XX XXX XXX", max: 8 },
  { code: "+962", flag: "🇯🇴", name: "الأردن", pattern: /^7\d{8}$/, placeholder: "7XX XXX XXX", max: 9 },
  { code: "+964", flag: "🇮🇶", name: "العراق", pattern: /^7\d{9}$/, placeholder: "7XX XXXX XXX", max: 10 },
  { code: "+966", flag: "🇸🇦", name: "السعودية", pattern: /^5\d{8}$/, placeholder: "5XX XXX XXX", max: 9 },
  { code: "+971", flag: "🇦🇪", name: "الإمارات", pattern: /^5\d{8}$/, placeholder: "5XX XXX XXX", max: 9 },
  { code: "+90", flag: "🇹🇷", name: "تركيا", pattern: /^5\d{9}$/, placeholder: "5XX XXX XXXX", max: 10 },
  { code: "+49", flag: "🇩🇪", name: "ألمانيا", pattern: /^\d{10,11}$/, placeholder: "XXX XXXXXXX", max: 11 },
  { code: "+44", flag: "🇬🇧", name: "بريطانيا", pattern: /^7\d{9}$/, placeholder: "7XX XXXX XXX", max: 10 },
  { code: "+1", flag: "🇺🇸", name: "أمريكا", pattern: /^\d{10}$/, placeholder: "XXX XXX XXXX", max: 10 },
];

type PhoneFieldProps = {
  label: string;
  required?: boolean;
  value: string;
  countryCode: string;
  onChange: (val: string) => void;
  onCountryChange: (code: string) => void;
  error?: string;
};

export default function PhoneField({
  label, required = false, value, countryCode, onChange, onCountryChange, error,
}: PhoneFieldProps) {
  const [open, setOpen] = useState(false);
  const selected = countries.find(c => c.code === countryCode) ?? countries[0];

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value.replace(/\D/g, "");
    if (v.startsWith("0")) v = v.slice(1);
    if (v.length <= selected.max) onChange(v);
  };

  const isValid = !value || selected.pattern.test(value);

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}{required && " *"}
      </label>
      <div className={`flex rounded-2xl border-2 overflow-hidden bg-white transition-colors ${error ? "border-red-400" : isValid && value ? "border-[#009D43]" : "border-gray-200"}`}>
        {/* Country dropdown */}
        <div className="relative flex-shrink-0">
          <button type="button" onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 px-3 py-3 bg-gray-50 border-l-2 border-gray-200 hover:bg-gray-100 transition-colors h-full text-sm font-medium select-none">
            <span className="text-lg leading-none">{selected.flag}</span>
            <span className="text-gray-700 text-xs">{selected.code}</span>
            <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open && (
            <div className="absolute top-full right-0 mt-1 w-44 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-56 overflow-y-auto">
              {countries.map(c => (
                <button key={c.code} type="button"
                  onClick={() => { onCountryChange(c.code); setOpen(false); onChange(""); }}
                  className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-gray-50 transition-colors ${c.code === countryCode ? "bg-[#009D43]/10 text-[#009D43] font-bold" : "text-gray-700"}`}>
                  <span className="text-lg leading-none">{c.flag}</span>
                  <span>{c.name}</span>
                  <span className="text-gray-400 text-xs mr-auto" dir="ltr">{c.code}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {/* Number input */}
        <input
          type="tel"
          value={value}
          onChange={handleInput}
          placeholder={selected.placeholder}
          maxLength={selected.max}
          dir="ltr"
          className="flex-1 px-4 py-3 outline-none text-sm bg-white font-mono"
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {value && !isValid && !error && (
        <p className="text-amber-500 text-xs mt-1">
          يجب أن يكون الرقم {selected.max} أرقام ولا يبدأ بـ 0
        </p>
      )}
    </div>
  );
}

export { countries };
