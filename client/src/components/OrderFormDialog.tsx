/**
 * Mix-O Order a Round Contact Form
 * 
 * Design: Modal dialog with form
 * Fields: Name · Company · What are you trying to solve? (textarea) · Which solution interests you? (dropdown) · Email
 * Submit: "Send the order" - sends to jen@mix-o.com via mailto
 */

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/lib/translations";

interface OrderFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const solutions = [
  "Ask. Know. Act.",
  "Voice to Insight",
  "Digital Twin",
  "Brand Intelligence",
  "Not sure yet",
];

export default function OrderFormDialog({ isOpen, onClose }: OrderFormDialogProps) {
  const { language } = useLanguage();
  const t = translations[language];
  
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    problem: "",
    solution: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Order a Round from ${formData.name} (${formData.company})`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nSolution: ${formData.solution}\n\nWhat are you trying to solve?\n${formData.problem}`
      );
      const mailtoLink = `mailto:jen@mix-o.com?subject=${subject}&body=${body}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      setSubmitStatus("success");
      setFormData({ name: "", company: "", problem: "", solution: "", email: "" });
      setTimeout(() => {
        onClose();
        setSubmitStatus("idle");
      }, 2000);
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded" style={{ backgroundColor: 'var(--warm-white)', color: 'var(--ink)', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)' }}>
        {/* Header */}
        <div className="sticky top-0 border-b p-6 flex items-center justify-between" style={{ backgroundColor: 'var(--warm-white)', borderColor: 'var(--parchment)', zIndex: 10 }}>
          <h2 className="text-2xl font-outfit font-light">{t.form.title}</h2>
          <button
            onClick={onClose}
            className="transition-colors text-2xl leading-none"
            style={{ color: 'var(--grey)', cursor: 'pointer' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--grey)')}
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {submitStatus === "success" ? (
            <div className="text-center py-8">
              <p className="font-dm-sans font-light text-base mb-2" style={{ color: 'var(--copper)' }}>
                {t.form.success}
              </p>
              <p className="font-dm-sans font-light text-sm" style={{ color: 'var(--grey)' }}>
                {t.form.successMessage}
              </p>
            </div>
          ) : (
            <>
              {/* Name */}
              <div>
                <label className="section-label block mb-2">{t.form.name}</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none"
                  style={{ borderColor: 'var(--parchment)', color: 'var(--ink)', backgroundColor: 'var(--warm-white)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--copper)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--parchment)')}
                />
              </div>

              {/* Company */}
              <div>
                <label className="section-label block mb-2">{t.form.company}</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none"
                  style={{ borderColor: 'var(--parchment)', color: 'var(--ink)', backgroundColor: 'var(--warm-white)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--copper)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--parchment)')}
                />
              </div>

              {/* Problem */}
              <div>
                <label className="section-label block mb-2">{t.form.problem}</label>
                <textarea
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none resize-none"
                  style={{ borderColor: 'var(--parchment)', color: 'var(--ink)', backgroundColor: 'var(--warm-white)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--copper)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--parchment)')}
                />
              </div>

              {/* Solution */}
              <div>
                <label className="section-label block mb-2">{t.form.solution}</label>
                <select
                  name="solution"
                  value={formData.solution}
                  onChange={handleChange}
                  required
                  className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none"
                  style={{ borderColor: 'var(--parchment)', color: 'var(--ink)', backgroundColor: 'var(--warm-white)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--copper)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--parchment)')}
                >
                  <option value="">{t.form.selectSolution}</option>
                  {solutions.map((sol) => (
                    <option key={sol} value={sol}>
                      {sol}
                    </option>
                  ))}
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="section-label block mb-2">{t.form.email}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border px-4 py-2 font-dm-sans font-light focus:outline-none"
                  style={{ borderColor: 'var(--parchment)', color: 'var(--ink)', backgroundColor: 'var(--warm-white)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--copper)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--parchment)')}
                />
              </div>

              {/* Error Message */}
              {submitStatus === "error" && (
                <p className="text-red-600 font-dm-sans font-light text-sm">
                  {t.form.error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t.form.sending : t.form.send}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
