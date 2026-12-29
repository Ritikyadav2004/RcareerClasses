import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import EnquiryForm from '../components/forms/EnquiryForm';
import { institute } from '../data/institute';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact Us | R. Career Classes Jabalpur"
        description="Contact R. Career Classes in Jabalpur, Madhya Pradesh. Call +91 9343596661 or send a WhatsApp admission enquiry."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Get in Touch
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Contact R. Career Classes
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Have questions about admissions, batch timings, or subjects? Reach out to us directly.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm space-y-4">
              <h2 className="font-heading font-extrabold text-xl text-[#650B0B]">
                Direct Contact
              </h2>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3DF] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#990B15]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B5C5C]">Phone Number</p>
                  <a
                    href={institute.phoneHref}
                    className="font-heading font-bold text-lg text-[#650B0B] hover:underline"
                  >
                    {institute.phoneDisplay}
                  </a>
                </div>
              </div>

              {institute.email && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF3DF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#990B15]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#6B5C5C]">Official Email</p>
                    <a
                      href={`mailto:${institute.email}`}
                      className="font-heading font-bold text-sm text-[#650B0B] hover:underline break-all"
                    >
                      {institute.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3DF] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#990B15]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B5C5C]">Location</p>
                  <p className="font-heading font-bold text-sm text-[#211414]">
                    {institute.locationFull}
                  </p>
                  <p className="text-xs text-[#6B5C5C] mt-0.5">{institute.addressNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3DF] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#990B15]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B5C5C]">Coaching Timings</p>
                  <p className="text-sm text-[#211414]">{institute.timings}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={institute.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-crimson-gradient text-white font-heading font-bold text-sm py-3 px-4 rounded-full"
                >
                  <Phone className="w-4 h-4 text-[#FFC107]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-heading font-bold text-sm py-3 px-4 rounded-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Configurable Google Maps Section */}
            <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
              <h2 className="font-heading font-extrabold text-lg text-[#650B0B] mb-2">
                Jabalpur Campus Location
              </h2>
              {institute.mapEmbedUrl ? (
                <iframe
                  title="R. Career Classes Location Map"
                  src={institute.mapEmbedUrl}
                  className="w-full h-56 rounded-xl border border-[#EBD8C5]"
                  loading="lazy"
                />
              ) : (
                <div className="rounded-xl bg-[#FFF8EE] border border-[#EBD8C5] p-5 text-center">
                  <MapPin className="w-8 h-8 text-[#990B15] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#211414]">
                    {institute.locationFull}
                  </p>
                  <p className="text-xs text-[#6B5C5C] mt-1">
                    Interactive Google Map will appear here once the exact street address is
                    configured.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border-2 border-[#FFC107] shadow-card p-6 sm:p-8">
              <h2 className="font-heading font-extrabold text-2xl text-[#650B0B] mb-1">
                Send an Admission Enquiry
              </h2>
              <p className="text-sm text-[#6B5C5C] mb-5">
                Fill in the student details below to open a prefilled WhatsApp message directly
                with R. Career Classes.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
