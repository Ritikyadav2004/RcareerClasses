import { Link } from 'react-router-dom';
import { BookOpen, Check, ArrowRight, Languages, GraduationCap } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { courses } from '../data/courses';

export default function CoursesPage() {
  return (
    <>
      <PageMeta
        title="All Courses | Classes 6th to 12th Coaching – R. Career Classes"
        description="Explore our coaching programs in Jabalpur: Foundation (Classes 6th–8th), Board Preparation (Classes 9th–10th), and Science PCM (Classes 11th–12th) for CBSE & MP Board."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Classes 6th to 12th
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Our Academic Programs
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/85 max-w-2xl mx-auto">
            Dedicated coaching for CBSE &amp; MP Board students in both Hindi and English Medium.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border-2 border-[#EBD8C5] shadow-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="bg-crimson-gradient text-white font-heading font-bold text-xs px-3 py-1 rounded-full">
                    {course.classes}
                  </span>
                  <span className="bg-gold-gradient text-[#4A0608] font-heading font-bold text-xs px-3 py-1 rounded-full">
                    {course.badge}
                  </span>
                </div>

                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B]">
                  {course.title} {course.subtitle || ''}
                </h2>

                <p className="text-sm sm:text-base text-[#4A3B3B] leading-relaxed">
                  {course.shortDescription}
                </p>

                <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-medium text-[#6B5C5C]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#990B15]" />
                    Boards: {course.boards.join(' & ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="w-4 h-4 text-[#990B15]" />
                    Mediums: {course.mediums.join(' & ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#990B15]" />
                    Subjects: {course.subjects.join(', ')}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#211414]">
                      <Check className="w-4 h-4 text-[#990B15] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 lg:border-l lg:border-[#EBD8C5] lg:pl-6">
                <Link
                  to={course.path}
                  className="w-full inline-flex items-center justify-center gap-2 bg-crimson-gradient text-white font-heading font-bold text-sm py-3 px-5 rounded-full hover:brightness-110 transition-all"
                >
                  <span>View Course Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={`/admission?course=${encodeURIComponent(`${course.classes} - ${course.title}`)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-[#4A0608] font-heading font-bold text-sm py-3 px-5 rounded-full shadow-gold hover:brightness-105 transition-all"
                >
                  <span>Enquire for This Course</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AdmissionBanner />
    </>
  );
}
