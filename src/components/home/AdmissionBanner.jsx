import { Megaphone, Check, Phone, MessageCircle, GraduationCap, Clock, Sparkles } from 'lucide-react';
import EnquiryForm from '../forms/EnquiryForm';
import { institute } from '../../data/institute';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function AdmissionBanner() {
  return (
    <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#990B15] via-[#7A0911] to-[#5D070B] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Promotional Card */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-black/15 border border-[#F5C451]/35 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                  <Megaphone className="w-7 h-7 text-[#4A0608]" />
                </div>
                <div>
                  <span className="inline-block text-xs font-heading font-bold uppercase tracking-wider text-[#FFC107]">
                    For Classes 6th to 12th
                  </span>
                  <h2 className="font-heading font-black text-3xl sm:text-4xl leading-tight">
                    Admissions <span className="text-[#FFC107]">Open Now!</span>
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm font-medium text-white/95 pt-1">
                {['CBSE & MP Board', 'Hindi & English Medium', 'PCM (11th & 12th)'].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2 border border-white/10"
                  >
                    <Check className="w-4 h-4 text-[#FFC107] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Policy & Timings Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="bg-white/10 border border-[#F5C451]/30 rounded-xl p-3.5 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-bold text-[#FFC107]">3 Days Free Demo</p>
                  <p className="text-white/85 text-xs mt-0.5">
                    Attend 3 free demo classes before admission.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 border border-[#F5C451]/30 rounded-xl p-3.5 flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading font-bold text-[#FFC107]">3:00 PM – 8:00 PM</p>
                  <p className="text-white/85 text-xs mt-0.5">
                    All batches &amp; centre visits during 3 to 8 PM.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <p className="text-xs text-[#F5C451]/90 font-medium">
                Fee Policy: Advance monthly payment • Visit coaching during 3:00 PM – 8:00 PM
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={institute.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#650B0B] font-heading font-bold text-sm px-5 py-3 rounded-full shadow hover:bg-[#FFF8EE] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#990B15]" />
                  <span>Call: {institute.phoneDisplay}</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-heading font-bold text-sm px-5 py-3 rounded-full shadow hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Enquiry Card */}
          <div className="lg:col-span-6 flex">
            <div className="w-full bg-white text-[#211414] rounded-2xl border-2 border-[#FFC107] shadow-2xl p-6 sm:p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-[#990B15]" />
                <h3 className="font-heading font-extrabold text-xl text-[#650B0B]">
                  Enquire for Admission
                </h3>
              </div>
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
