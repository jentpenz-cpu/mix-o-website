/**
 * Mix-O Partner with Mix-O Form Dialog
 * Fields: Name · Company · What you do · Email
 */

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface PartnerFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PartnerFormDialog({ isOpen, onClose }: PartnerFormDialogProps) {
  const { language } = useLanguage();
  const isZh = language === "zh";

  const labels = {
    title: isZh ? "成為合作夥伴" : "Partner with Mix-O",
    name: isZh ? "姓名" : "Name",
    company: isZh ? "公司" : "Company",
    whatYouDo: isZh ? "你們做什麼" : "What you do",
    email: isZh ? "電子郵件" : "Email",
    send: isZh ? "送出" : "Send",
    sending: isZh ? "送出中..." : "Sending...",
    success: isZh ? "✓ 已收到！" : "✓ Received!",
    successMsg: isZh ? "Jen 很快會與你聯繫。" : "Jen will be in touch.",
    error: isZh ? "發生錯誤，請重試。" : "Something went wrong. Please try again.",
  };

  const [formData, setFormData] = useState({ name: "", company: "", whatYouDo: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const subject = encodeURIComponent(`Partner with Mix-O — ${formData.name} (${formData.company})`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nCompany: ${formData.company}\nWhat they do: ${formData.whatYouDo}\nEmail: ${formData.email}`
      );
      window.location.href = `mailto:jen@mix-o.com?subject=${subject}&body=${body}`;
      setSubmitStatus("success");
      setFormData({ name: "", company: "", whatYouDo: "", email: "" });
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
              <div>
                <label className="section-label block mb-2">{labels.name}</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none" style={inputStyle} onFocus={(e) => (e.currentTarget.style.borderColor = "var(--copper)")} onBlur={(e) => (e.currentTarget.style.borderColor = "var(--parchment)")} />
              </div>
              <div>
                <label className="section-label block mb-2">{labels.company}</label>
                <input type="text" name="company" value={formData.company} onChange={handleChange} required className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none" style={inputStyle} onFocus={(e) => (e.currentTarget.style.borderColor = "var(--copper)")} onBlur={(e) => (e.currentTarget.style.borderColor = "var(--parchment)")} />
              </div>
              <div>
                <label className="section-label block mb-2">{labels.whatYouDo}</label>
                <textarea name="whatYouDo" value={formData.whatYouDo} onChange={handleChange} required rows={3} className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none resize-none" style={inputStyle} onFocus={(e) => (e.currentTarget.style.borderColor = "var(--copper)")} onBlur={(e) => (e.currentTarget.style.borderColor = "var(--parchment)")} />
              </div>
              <div>
                <label className="section-label block mb-2">{labels.email}</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none" style={inputStyle} onFocus={(e) => (e.currentTarget.style.borderColor = "var(--copper)")} onBlur={(e) => (e.currentTarget.style.borderColor = "var(--parchment)")} />
              </div>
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
