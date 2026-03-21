/**
 * Mix-O Pour with Us Form Dialog
 * Fields: Name · Company/Brand · Specialty · Email
 */

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface PourWithUsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PourWithUsDialog({ isOpen, onClose }: PourWithUsDialogProps) {
  const { language } = useLanguage();
  const isZh = language === "zh";

  const labels = {
    title: isZh ? "與我們合作" : "Pour with Us",
    name: isZh ? "姓名" : "Name",
    company: isZh ? "公司 / 個人品牌" : "Company / Personal Brand",
    specialty: isZh ? "專長領域" : "Area of Expertise",
    email: isZh ? "電子郵件" : "Email",
    send: isZh ? "送出" : "Send",
    sending: isZh ? "送出中..." : "Sending...",
    success: isZh ? "✓ 已收到！" : "✓ Received!",
    successMsg: isZh ? "Jen 很快會與你聯繫。" : "Jen will be in touch.",
    error: isZh ? "發生錯誤，請重試。" : "Something went wrong. Please try again.",
  };

  const [formData, setFormData] = useState({ name: "", company: "", specialty: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const subject = encodeURIComponent(`Pour with Us — ${formData.name} (${formData.company})`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nCompany/Brand: ${formData.company}\nSpecialty: ${formData.specialty}\nEmail: ${formData.email}`
      );
      window.location.href = `mailto:jen@mix-o.com?subject=${subject}&body=${body}`;
      setSubmitStatus("success");
      setFormData({ name: "", company: "", specialty: "", email: "" });
      setTimeout(() => { onClose(); setSubmitStatus("idle"); }, 2000);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const inputStyle = { borderColor: "var(--parchment)", color: "var(--ink)", backgroundColor: "var(--warm-white)" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded" style={{ backgroundColor: "var(--warm-white)", color: "var(--ink)", boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
        <div className="sticky top-0 border-b p-6 flex items-center justify-between" style={{ backgroundColor: "var(--warm-white)", borderColor: "var(--parchment)", zIndex: 10 }}>
          <h2 className="text-2xl font-outfit font-light">{labels.title}</h2>
          <button onClick={onClose} className="text-2xl leading-none transition-colors" style={{ color: "var(--grey)", cursor: "pointer" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--grey)")}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {submitStatus === "success" ? (
            <div className="text-center py-8">
              <p className="font-dm-sans font-light text-base mb-2" style={{ color: "var(--copper)" }}>{labels.success}</p>
              <p className="font-dm-sans font-light text-sm" style={{ color: "var(--grey)" }}>{labels.successMsg}</p>
            </div>
          ) : (
            <>
              {(["name", "company", "specialty", "email"] as const).map((field) => (
                <div key={field}>
                  <label className="section-label block mb-2">{labels[field]}</label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    required
                    className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none"
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--copper)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--parchment)")}
                  />
                </div>
              ))}
              {submitStatus === "error" && <p className="text-red-600 font-dm-sans font-light text-sm">{labels.error}</p>}
              <button type="submit" disabled={isSubmitting} className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? labels.sending : labels.send}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
