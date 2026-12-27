import { Target, Eye, BookOpen, GraduationCap } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeading from '../components/common/SectionHeading';
import Mentor from '../components/home/Mentor';
import TeachingMethodology from '../components/home/TeachingMethodology';
import AdmissionBanner from '../components/home/AdmissionBanner';
import Button from '../components/common/Button';
import { institute } from '../data/institute';

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us | R. Career Classes Jabalpur"
        description="Learn about R. Career Classes in Jabalpur, founder Mrs. Sangeeta Yadav (B.Ed. Gold Medalist, M.Sc. Mathematics, M.A. English), and our 18+ years of concept-focused teaching."
      />

      {/* Page Header */}
      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            About {institute.name}
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Building Strong Concepts for Academic Excellence
          </h1>
          <p className="mt-3 text-base sm:text-lg text-white/85 max-w-3xl mx-auto">
            {institute.mentor.bio}
          </p>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            icon={GraduationCap}
            title="Founder & Lead Mentor"
            subtitle="Dedicated academic leadership with 18+ years of classroom teaching experience"
          />
          <Mentor />
        </div>
      </section>

      {/* Philosophy, Mission & Vision */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5 text-[#4A0608]" />
            </div>
            <h2 className="font-heading font-extrabold text-xl text-[#650B0B]">
              Teaching Philosophy
            </h2>
            <p className="mt-2 text-sm text-[#4A3B3B] leading-relaxed">
              {institute.mentor.philosophy}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-crimson-gradient flex items-center justify-center mb-4">
              <Target className="w-5 h-5 text-[#FFC107]" />
            </div>
            <h2 className="font-heading font-extrabold text-xl text-[#650B0B]">Our Mission</h2>
            <p className="mt-2 text-sm text-[#4A3B3B] leading-relaxed">
              To provide structured, supportive, and concept-oriented coaching for Classes 6th to
              12th across CBSE and MP Board in both Hindi and English mediums.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
              <Eye className="w-5 h-5 text-[#4A0608]" />
            </div>
            <h2 className="font-heading font-extrabold text-xl text-[#650B0B]">Our Vision</h2>
            <p className="mt-2 text-sm text-[#4A3B3B] leading-relaxed">
              To nurture confident, disciplined learners in Jabalpur who master core subjects
              rather than relying on rote memorization.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button to="/courses" variant="crimson">
            Explore Our Courses
          </Button>
        </div>
      </section>

      <TeachingMethodology />
      <AdmissionBanner />
    </>
  );
}
