import { Link } from "wouter";
import { useState } from "react";
import { Copy, Check, MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن الثانوية" },
  { href: "/admissions", label: "الانتساب للثانوية" },
  { href: "/parents", label: "بوابة الأهل" },
  { href: "/news", label: "الأخبار" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/donate", label: "ادعمنا ❤️" },
];

const socialLinks = [
  {
    href: "https://t.me/zaydbnharithah",
    label: "قناة تيليغرام",
    bg: "#229ED9",
    icon: (
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    href: "https://instagram.com/zaydbnharithah",
    label: "إنستغرام",
    bg: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
    icon: (
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    href: "https://facebook.com/zaydbnharithah",
    label: "فيسبوك",
    bg: "#1877F2",
    icon: (
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    href: "https://youtube.com/@zaydbnharithah",
    label: "يوتيوب",
    bg: "#FF0000",
    icon: (
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    href: "https://whatsapp.com/channel/0029VbAUFbQDTkK3k8qY7j1M",
    label: "قناة واتساب",
    bg: "#25D366",
    icon: (
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="text-gray-500 hover:text-[#009D43] transition-colors" title="نسخ">
      {copied ? <Check className="w-3.5 h-3.5 text-[#009D43]" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export default function Footer() {
  const handleShareLocation = async () => {
    const url = "https://maps.google.com/?q=33.812000,36.556306";
    try {
      if (navigator.share) await navigator.share({ title: "موقع ثانوية زيد بن حارثة", url });
      else { await navigator.clipboard.writeText(url); alert("تم نسخ رابط الموقع!"); }
    } catch { /* cancelled */ }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-right">
            {/* Mobile: zayd-name, Desktop: zayd-name2 – both white */}
            <img src="/zayd-name.png" alt="ثانوية زيد بن حارثة الشرعية"
              className="block sm:hidden h-16 w-auto object-contain brightness-0 invert" />
            <img src="/zayd-name2.png" alt="ثانوية زيد بن حارثة الشرعية"
              className="hidden sm:block h-24 w-auto object-contain brightness-0 invert" />
            <p className="text-sm text-gray-400 leading-relaxed">
              منارة تعليمية رائدة تخرج أجيالاً
              <br />تجمع بين فقه الشريعة وعلوم العصر
            </p>
            <Link href="/donate"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-yellow-400 text-gray-900 font-black rounded-xl hover:bg-yellow-300 transition-colors text-sm shadow">
              ❤️ تبرع الآن
            </Link>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-r-4 border-[#009D43] pr-3">الأقسام</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#009D43] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 border-r-4 border-[#009D43] pr-3">تواصل معنا</h3>
            <address className="not-italic text-sm space-y-3 text-gray-400 mb-5">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#009D43] flex-shrink-0 mt-0.5" />
                <div>
                  <p>سوريا - ريف دمشق - عين التينة</p>
                  <p className="text-xs text-gray-500 mt-0.5">بناء خالد خالد أبو الوليد</p>
                  <button onClick={handleShareLocation} className="text-xs text-blue-400 hover:text-blue-300 mt-1 block">🗺️ مشاركة الموقع</button>
                </div>
              </div>
              {[
                { label: "", value: "+963 939 623 830", href: "tel:+963939623830" },
                { label: "", value: "+963 117 760 353", href: "tel:+963117760353" },
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#009D43] flex-shrink-0" />
                  <a href={p.href} className="hover:text-[#009D43] transition-colors" dir="ltr">{p.value}</a>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#009D43] flex-shrink-0" />
                <a href="mailto:ZaydbnHarithah@proton.me" className="hover:text-[#009D43] transition-colors text-xs" dir="ltr">ZaydbnHarithah@proton.me</a>
              </div>
            </address>

            {/* Social icons */}
            <div className="flex flex-wrap gap-2 mb-4">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label} title={s.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity shadow flex-shrink-0"
                  style={{ background: s.bg }}>
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Direct chat */}
            <div className="flex gap-2">
              <a href="https://wa.me/963939623830" target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#25D366]/15 hover:bg-[#25D366]/25 rounded-lg transition-colors text-xs text-green-400">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                دردشة
              </a>
              <a href="https://t.me/chatzaydbnharithah" target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#229ED9]/15 hover:bg-[#229ED9]/25 rounded-lg transition-colors text-xs text-blue-400">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
                دردشة
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500 space-y-1">
          <p>© {new Date().getFullYear()} ثانوية زيد بن حارثة الشرعية — جميع الحقوق محفوظة</p>
          <p>By <a href="https://ahmadkhalel.com" target="_blank" rel="noopener noreferrer" className="text-[#009D43] hover:text-[#007a34] transition-colors">Ahmad Khalel</a></p>
        </div>
      </div>
    </footer>
  );
}
