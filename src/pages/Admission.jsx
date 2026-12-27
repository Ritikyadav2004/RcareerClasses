import { useSearchParams } from 'react-router-dom';
import { GraduationCap, Check, Phone } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import EnquiryForm from '../components/forms/EnquiryForm';
import { institute } from '../data/institute';

export default function AdmissionPage() {
  const [searchParams] = useSearchParams();
  const courseParam = searchParams.get('course') || '';

  let defaultClass = '';
  if (courseParam.includes('6th')) defaultClass = 'Class 6th';
  else if (courseParam.includes('9th')) defaultClass = 'Class 9th';
  else if (courseParam.includes('11th')) defaultClass = 'Class 11th (Science PCM)';

  return (
    <>
      <PageMeta
        title="Admission Enquiry | R. Career Classes Jabalpur"
        description="Submit an admission enquiry for Classes 6th to 12th (CBSE & MP Board, Hindi & English Medium, Science PCM) at R. Career Classes, Jabalpur."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Admissions Open
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Admission Enquiry
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Classes 6th to 12th • CBSE &amp; MP Board • Hindi &amp; English Medium • Science (PCM)
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#650B0B] mb-3">
                <GraduationCap className="w-6 h-6 text-[#990B15]" />
                <h2 className="font-heading font-extrabold text-xl">Why Enquire Today?</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#4A3B3B]">
                {[
                  '18+ years of teaching experience by Mrs. Sangeeta Yadav',
                  '3 Days Free Demo Classes before admission',
                  'All batches scheduled between 3:00 PM and 8:00 PM',
                  'Visit the coaching centre during 3:00 PM – 8:00 PM for admission',
                  'Advance monthly fee payment policy',
                  'Separate support for CBSE & MP Board (Hindi & English Medium)',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#990B15] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-[#EBD8C5]">
                <p className="text-xs text-[#6B5C5C] mb-2">Prefer speaking directly?</p>
                <a
                  href={institute.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#650B0B] text-white font-heading font-bold text-sm px-5 py-2.5 rounded-full"
                >
                  <Phone className="w-4 h-4 text-[#FFC107]" />
                  <span>Call {institute.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border-2 border-[#FFC107] shadow-card p-6 sm:p-8">
              <h2 className="font-heading font-extrabold text-2xl text-[#650B0B] mb-1">
                Student Enquiry Form
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5C5C] mb-5">
                Complete the form below to send your enquiry via WhatsApp.
              </p>
              <EnquiryForm defaultClass={defaultClass} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
