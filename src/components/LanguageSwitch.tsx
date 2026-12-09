"use client";
import { chooseLanguage, useLanguage } from "@/lib/language";

export default function LanguageSwitch() {
  const { language } = useLanguage();
  return (
    <div
      className="language-switch"
      role="group"
      aria-label={language === "gu" ? "ભાષા પસંદ કરો" : "Choose language"}
    >
      {(["en", "gu"] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={language === code}
          onClick={() => chooseLanguage(code)}
        >
          {code === "en" ? "EN" : "ગુજરાતી"}
        </button>
      ))}
    </div>
  );
}
