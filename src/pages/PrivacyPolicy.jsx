import PageMeta from '../components/common/PageMeta';
import { institute } from '../data/institute';

export default function PrivacyPolicy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy | R. Career Classes Jabalpur"
        description="Privacy Policy for R. Career Classes website."
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-[#EBD8C5] p-6 sm:p-10 shadow-sm space-y-5">
          <h1 className="font-heading font-black text-3xl text-[#650B0B]">Privacy Policy</h1>
          <p className="text-sm text-[#6B5C5C]">
            Effective Year: {new Date().getFullYear()} • {institute.name}, {institute.locationFull}
          </p>

          <div className="space-y-4 text-sm text-[#4A3B3B] leading-relaxed">
            <p>
              At <strong>{institute.name}</strong>, we respect the privacy of students and parents
              visiting our website.
            </p>
            <h2 className="font-heading font-bold text-lg text-[#650B0B]">
              1. Information Collection
            </h2>
            <p>
              This website does not store personal information in browser storage or any external
              database. When you submit an admission enquiry form, your details are formatted into
              a WhatsApp message that you choose to send directly to our official contact number (
              {institute.phoneDisplay}).
            </p>
            <h2 className="font-heading font-bold text-lg text-[#650B0B]">
              2. Use of Information
            </h2>
            <p>
              Information shared via phone or WhatsApp is used solely to respond to admission
              enquiries, share batch timings, and guide students and parents regarding our courses.
            </p>
            <h2 className="font-heading font-bold text-lg text-[#650B0B]">
              3. Demo Classes, Batch Timings &amp; Fee Payment Policy
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>3 Days Free Demo Classes:</strong> New students are offered 3 days of free
                demo classes before confirming admission.
              </li>
              <li>
                <strong>Advance Monthly Payment:</strong> Coaching fees are collected on an
                advance monthly payment basis.
              </li>
              <li>
                <strong>Batch Timings &amp; Visits:</strong> All batches are scheduled from 3:00 PM
                to 8:00 PM. Students and parents may also visit the coaching institute during 3:00
                PM to 8:00 PM for admission enquiries.
              </li>
            </ul>
            <h2 className="font-heading font-bold text-lg text-[#650B0B]">4. Contact</h2>
            <p>
              For any privacy-related questions, please contact {institute.name} at{' '}
              <a href={institute.phoneHref} className="text-[#990B15] font-semibold underline">
                {institute.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
