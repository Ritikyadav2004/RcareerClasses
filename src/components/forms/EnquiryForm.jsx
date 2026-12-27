import { useState } from 'react';
import { User, Users, Phone, GraduationCap, BookOpen, Languages, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const initialForm = {
  studentName: '',
  parentName: '',
  mobile: '',
  studentClass: '',
  board: '',
  medium: '',
  message: '',
};

export default function EnquiryForm({ defaultClass = '', compact = false }) {
  const [form, setForm] = useState({
    ...initialForm,
    studentClass: defaultClass,
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const nextErrors = {};
    if (!form.studentName.trim()) nextErrors.studentName = 'Please enter student full name.';
    if (!form.parentName.trim()) nextErrors.parentName = 'Please enter parent/guardian name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.studentClass) nextErrors.studentClass = 'Please select a class.';
    if (!form.board) nextErrors.board = 'Please select a board.';
    if (!form.medium) nextErrors.medium = 'Please select a medium.';
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const waUrl = buildWhatsAppUrl(form);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  const inputBase =
    'w-full rounded-xl border border-[#EBD8C5] bg-[#FFFDF9] pl-9 pr-3 py-2.5 text-sm text-[#211414] placeholder:text-[#6B5C5C]/70 focus:outline-none focus:border-[#990B15] focus:ring-1 focus:ring-[#990B15]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Student Full Name */}
        <div>
          <label className="sr-only" htmlFor="studentName">
            Student Full Name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#990B15] absolute left-3 top-3" />
            <input
              id="studentName"
              name="studentName"
              type="text"
              value={form.studentName}
              onChange={handleChange}
              placeholder="Student Full Name *"
              className={inputBase}
              required
            />
          </div>
          {errors.studentName && (
            <p className="text-xs text-[#B91C1C] mt-1">{errors.studentName}</p>
          )}
        </div>

        {/* Parent / Guardian Name */}
        <div>
          <label className="sr-only" htmlFor="parentName">
            Parent or Guardian Name
          </label>
          <div className="relative">
            <Users className="w-4 h-4 text-[#990B15] absolute left-3 top-3" />
            <input
              id="parentName"
              name="parentName"
              type="text"
              value={form.parentName}
              onChange={handleChange}
              placeholder="Parent / Guardian Name *"
              className={inputBase}
              required
            />
          </div>
          {errors.parentName && (
            <p className="text-xs text-[#B91C1C] mt-1">{errors.parentName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Mobile Number */}
        <div>
          <label className="sr-only" htmlFor="mobile">
            Mobile Number
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-[#990B15] absolute left-3 top-3" />
            <input
              id="mobile"
              name="mobile"
              type="tel"
              maxLength={10}
              value={form.mobile}
              onChange={handleChange}
              placeholder="10-Digit Mobile Number *"
              className={inputBase}
              required
            />
          </div>
          {errors.mobile && <p className="text-xs text-[#B91C1C] mt-1">{errors.mobile}</p>}
        </div>

        {/* Select Class */}
        <div>
          <label className="sr-only" htmlFor="studentClass">
            Select Class
          </label>
          <div className="relative">
            <GraduationCap className="w-4 h-4 text-[#990B15] absolute left-3 top-3" />
            <select
              id="studentClass"
              name="studentClass"
              value={form.studentClass}
              onChange={handleChange}
              className={inputBase}
              required
            >
              <option value="">Select Class *</option>
              <option value="Class 6th">Class 6th (Foundation)</option>
              <option value="Class 7th">Class 7th (Foundation)</option>
              <option value="Class 8th">Class 8th (Foundation)</option>
              <option value="Class 9th">Class 9th (Board Prep)</option>
              <option value="Class 10th">Class 10th (Board Prep)</option>
              <option value="Class 11th (Science PCM)">Class 11th (Science PCM)</option>
              <option value="Class 12th (Science PCM)">Class 12th (Science PCM)</option>
            </select>
          </div>
          {errors.studentClass && (
            <p className="text-xs text-[#B91C1C] mt-1">{errors.studentClass}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Select Board */}
        <div>
          <label className="sr-only" htmlFor="board">
            Select Board
          </label>
          <div className="relative">
            <BookOpen className="w-4 h-4 text-[#990B15] absolute left-3 top-3" />
            <select
              id="board"
              name="board"
              value={form.board}
              onChange={handleChange}
              className={inputBase}
              required
            >
              <option value="">Select Board *</option>
              <option value="CBSE">CBSE</option>
              <option value="MP Board">MP Board</option>
            </select>
          </div>
          {errors.board && <p className="text-xs text-[#B91C1C] mt-1">{errors.board}</p>}
        </div>

        {/* Select Medium */}
        <div>
          <label className="sr-only" htmlFor="medium">
            Select Medium
          </label>
          <div className="relative">
            <Languages className="w-4 h-4 text-[#990B15] absolute left-3 top-3" />
            <select
              id="medium"
              name="medium"
              value={form.medium}
              onChange={handleChange}
              className={inputBase}
              required
            >
              <option value="">Select Medium *</option>
              <option value="English Medium">English Medium</option>
              <option value="Hindi Medium">Hindi Medium</option>
            </select>
          </div>
          {errors.medium && <p className="text-xs text-[#B91C1C] mt-1">{errors.medium}</p>}
        </div>
      </div>

      {!compact && (
        <div>
          <label className="sr-only" htmlFor="message">
            Optional Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={2}
            value={form.message}
            onChange={handleChange}
            placeholder="Optional message (preferred batch timing, subjects, questions)..."
            className="w-full rounded-xl border border-[#EBD8C5] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#211414] placeholder:text-[#6B5C5C]/70 focus:outline-none focus:border-[#990B15] focus:ring-1 focus:ring-[#990B15]"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-[#4A0608] font-heading font-extrabold text-sm sm:text-base py-3 px-6 rounded-full shadow-gold hover:brightness-105 active:scale-[0.99] transition-all"
      >
        <Send className="w-4 h-4" />
        <span>Submit Enquiry via WhatsApp</span>
      </button>

      <p className="text-[11px] text-center text-[#6B5C5C]">
        Submitting opens WhatsApp with your prefilled enquiry to +91 9343596661. No data is stored.
      </p>
    </form>
  );
}
