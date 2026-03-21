import { useState } from "react";
import { useVersion } from "@/contexts/VersionContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Version2AuthDialog() {
  const { isAuthenticated, authenticate } = useVersion();
  const { language } = useLanguage();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authenticate(password)) {
      setPassword("");
      setError("");
      setIsOpen(false);
    } else {
      setError(language === "zh" ? "密碼錯誤" : "Incorrect password");
    }
  };

  if (isAuthenticated) {
    return null;
  }

  return (
    <>
      {/* Version 2 Preview Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 px-3 py-2 text-xs font-dm-sans font-light transition-all z-40"
        style={{
          backgroundColor: "rgba(184, 114, 46, 0.1)",
          color: "var(--copper)",
          border: "1px solid var(--copper)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(184, 114, 46, 0.2)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(184, 114, 46, 0.1)")}
      >
        {language === "zh" ? "版本二預覽" : "Preview v2"}
      </button>

      {/* Auth Dialog */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white p-8 rounded-none max-w-sm w-full mx-4"
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: "var(--warm-white)" }}
          >
            <h2 className="text-2xl font-outfit font-light mb-4" style={{ color: "var(--ink)" }}>
              {language === "zh" ? "版本二預覽" : "Preview Version 2"}
            </h2>
            <p className="font-dm-sans font-light text-base mb-6" style={{ color: "var(--grey)" }}>
              {language === "zh"
                ? "輸入密碼以查看包含所有合作夥伴的版本二預覽"
                : "Enter password to view version 2 with all partners"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder={language === "zh" ? "密碼" : "Password"}
                className="w-full px-4 py-2 font-dm-sans font-light border"
                style={{
                  borderColor: error ? "var(--copper)" : "var(--border)",
                  backgroundColor: "var(--warm-white)",
                  color: "var(--ink)",
                }}
              />
              {error && (
                <p className="text-sm font-dm-sans font-light" style={{ color: "var(--copper)" }}>
                  {error}
                </p>
              )}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-2 font-dm-sans font-light border transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--parchment)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  {language === "zh" ? "取消" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 font-dm-sans font-light transition-colors"
                  style={{
                    backgroundColor: "var(--copper)",
                    color: "var(--warm-white)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--copper-mid)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--copper)")}
                >
                  {language === "zh" ? "確認" : "Confirm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
