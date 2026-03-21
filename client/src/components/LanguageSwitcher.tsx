import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2" style={{ marginLeft: "auto" }}>
      <button
        onClick={() => setLanguage("en")}
        className="px-3 py-1 font-dm-sans font-light text-sm transition-colors"
        style={{
          color: language === "en" ? "var(--copper)" : "var(--grey)",
          borderBottom: language === "en" ? "1px solid var(--copper)" : "none",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          if (language !== "en") {
            e.currentTarget.style.color = "var(--ink)";
          }
        }}
        onMouseLeave={(e) => {
          if (language !== "en") {
            e.currentTarget.style.color = "var(--grey)";
          }
        }}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("zh")}
        className="px-3 py-1 font-dm-sans font-light text-sm transition-colors"
        style={{
          color: language === "zh" ? "var(--copper)" : "var(--grey)",
          borderBottom: language === "zh" ? "1px solid var(--copper)" : "none",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          if (language !== "zh") {
            e.currentTarget.style.color = "var(--ink)";
          }
        }}
        onMouseLeave={(e) => {
          if (language !== "zh") {
            e.currentTarget.style.color = "var(--grey)";
          }
        }}
      >
        中文
      </button>
    </div>
  );
}
