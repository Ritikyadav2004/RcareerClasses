import { Link } from 'react-router-dom';
import { Check, ArrowLeft, BookOpen, Languages, Phone, MessageCircle } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import EnquiryForm from '../components/forms/EnquiryForm';
import { courses } from '../data/courses';
import { institute } from '../data/institute';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function CourseDetails({ courseId }) {
  const course = courses.find((c) => c.id === courseId) || courses[0];

  const defaultClass =
    course.id === 'foundation'
      ? 'Class 6th'
      : course.id === 'board-preparation'
      ? 'Class 9th'
      : 'Class 11th (Science PCM)';

  return (
    <>
      <PageMeta
        title={`${course.classes} ${course.title} | R. Career Classes Jabalpur`}
        description={course.shortDescription}
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#FFC107] hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full">
              {course.classes}
            </span>
            <span className="bg-white/15 border border-white/30 text-white font-heading font-semibold text-xs px-3.5 py-1 rounded-full">
              {course.badge}
            </span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            {course.title} {course.subtitle || ''}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/85 max-w-3xl">
            {course.shortDescription}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Course Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
              <h2 className="font-heading font-extrabold text-xl text-[#650B0B] mb-4">
                Program Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-[#FFF8EE] rounded-xl p-4 border border-[#EBD8C5]">
                  <div className="flex items-center gap-2 font-heading font-bold text-[#650B0B]">
                    <BookOpen className="w-4 h-4 text-[#990B15]" />
                    <span>Supported Boards</span>
                  </div>
                  <p className="mt-1 text-[#4A3B3B]">{course.boards.join(' & ')}</p>
                </div>
                <div className="bg-[#FFF8EE] rounded-xl p-4 border border-[#EBD8C5]">
                  <div className="flex items-center gap-2 font-heading font-bold text-[#650B0B]">
                    <Languages className="w-4 h-4 text-[#990B15]" />
                    <span>Teaching Mediums</span>
                  </div>
                  <p className="mt-1 text-[#4A3B3B]">{course.mediums.join(' & ')}</p>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-heading font-bold text-base text-[#650B0B] mb-2">
                  Subjects Covered
                </h3>
                <div className="flex flex-wrap gap-2">
                  {course.subjects.map((sub) => (
                    <span
                      key={sub}
                      className="bg-[#FFF3DF] border border-[#F5C451] text-[#650B0B] font-heading font-semibold text-xs sm:text-sm px-3.5 py-1.5 rounded-full"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
              <h2 className="font-heading font-extrabold text-xl text-[#650B0B] mb-4">
                Curriculum &amp; Teaching Focus
              </h2>
              <ul className="space-y-3">
                {course.curriculumFocus.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#211414]">
                    <Check className="w-5 h-5 text-[#990B15] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFF3DF] rounded-2xl border border-[#F5C451] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-heading font-bold text-base text-[#650B0B]">
                  Need batch timings or fee details?
                </p>
                <p className="text-xs sm:text-sm text-[#4A3B3B]">
                  Speak directly with R. Career Classes, Jabalpur.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={institute.phoneHref}
                  className="inline-flex items-center gap-1.5 bg-[#650B0B] text-white font-heading font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full"
                >
                  <Phone className="w-4 h-4 text-[#FFC107]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl({ courseName: `${course.classes} - ${course.title}` })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#25D366] text-white font-heading font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border-2 border-[#FFC107] shadow-card p-6 sticky top-24">
              <h2 className="font-heading font-extrabold text-xl text-[#650B0B] mb-1">
                Enquire for {course.title}
              </h2>
              <p className="text-xs text-[#6B5C5C] mb-4">
                Fill your details below to send an admission enquiry on WhatsApp.
              </p>
              <EnquiryForm defaultClass={defaultClass} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
