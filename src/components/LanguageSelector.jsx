import React from "react";
import { Globe } from "lucide-react";

export default function LanguageSelector({ lang, setLang }) {
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ne" : "en")}
      className="flex items-center gap-1.5 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-none border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm active:scale-95 transition-all cursor-pointer"
      aria-label="Toggle Language"
    >
      <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-krishi-forest" />
      <span>{lang === "en" ? "नेपाली" : "English"}</span>
    </button>
  );
}
