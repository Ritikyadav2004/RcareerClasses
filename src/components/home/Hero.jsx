import { motion } from 'framer-motion';
import {
  BookOpen,
  Languages,
  Atom,
  ArrowRight,
  Check,
  Award,
  GraduationCap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { institute } from '../../data/institute';

export default function Hero() {
  return (
    <section
      id="hero-section"
      className="relative bg-hero-gradient text-white overflow-hidden pb-16 sm:pb-20"
    >
      {/* Subtle radial golden glow */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-[#FFC107]/15 blur-3xl -translate-y-1/4 translate-x-1/4"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14 pb-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-[#F5C451]/40 rounded-full px-3.5 py-1 text-xs sm:text-sm font-medium text-[#F5C451]">
              <GraduationCap className="w-4 h-4" />
              <span>Jabalpur, Madhya Pradesh • Est. Excellence</span>
            </div>

            <div>
              <p className="font-heading font-bold text-xl sm:text-2xl text-white/95 tracking-tight">
                {institute.name}
              </p>
              <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-[52px] leading-[1.1] mt-1">
                <span className="block text-white">Build Concepts,</span>
                <span className="block text-gold-gradient italic mt-1">Score Higher!</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#FFF8EE]/90 font-medium">
              {institute.subTagline}
            </p>

            {/* Key Highlights Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-white/25 bg-black/20 border border-[#F5C451]/25 rounded-xl p-3.5">
              <div className="flex items-center gap-2.5 sm:pr-3">
                <BookOpen className="w-5 h-5 text-[#FFC107] shrink-0" />
                <div className="text-xs sm:text-sm leading-tight">
                  <span className="block font-semibold text-white">CBSE &amp;</span>
                  <span className="block text-white/85">MP Board</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:px-3">
                <Languages className="w-5 h-5 text-[#FFC107] shrink-0" />
                <div className="text-xs sm:text-sm leading-tight">
                  <span className="block font-semibold text-white">Hindi &amp;</span>
                  <span className="block text-white/85">English Medium</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:pl-3">
                <Atom className="w-5 h-5 text-[#FFC107] shrink-0" />
                <div className="text-xs sm:text-sm leading-tight">
                  <span className="block font-semibold text-white">PCM for</span>
                  <span className="block text-white/85">11th &amp; 12th</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/admission"
                className="inline-flex items-center gap-2 bg-gold-gradient text-[#4A0608] font-heading font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Badge + Student Photo + Pillars */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* 20+ Years Golden Laurel Badge */}
            <div className="hidden sm:flex absolute -left-2 md:left-0 top-4 z-20 flex-col items-center justify-center w-28 h-28 rounded-full bg-gradient-to-b from-[#650B0B] to-[#3B0406] border-2 border-[#FFC107] shadow-gold text-center p-2">
              <Award className="w-5 h-5 text-[#FFC107] mb-0.5" />
              <span className="font-heading font-black text-xl leading-none text-[#FFC107]">
                20+
              </span>
              <span className="text-[10px] font-semibold text-white leading-tight mt-0.5">
                Years of Teaching Excellence
              </span>
            </div>

            {/* Golden Decorative Curved Frame around Student Image */}
            <div className="relative w-full max-w-md lg:max-w-lg mx-auto">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#F5C451]/70 shadow-2xl bg-[#650B0B]">
                <img
                  src="/images/hero-students.jpg"
                  alt="Confident Indian high school students carrying books at R. Career Classes"
                  className="w-full h-[300px] sm:h-[360px] object-cover object-top"
                />
                {/* Subtle crimson bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A0608]/75 via-transparent to-transparent pointer-events-none" />

                {/* Mobile 20+ badge */}
                <div className="sm:hidden absolute top-3 left-3 bg-[#4A0608]/90 border border-[#FFC107] rounded-full px-3 py-1 text-xs font-bold text-[#FFC107]">
                  20+ Years Excellence
                </div>

                {/* Concept, Practice, Revision, Results Overlay */}
                <div className="absolute right-3 bottom-4 sm:right-4 sm:bottom-6 bg-[#4A0608]/85 backdrop-blur-sm border border-[#F5C451]/50 rounded-xl px-3.5 py-2.5 space-y-1">
                  {['Concept', 'Practice', 'Revision', 'Results'].map((pillar) => (
                    <div
                      key={pillar}
                      className="flex items-center gap-1.5 text-xs sm:text-sm font-heading font-semibold text-white"
                    >
                      <Check className="w-4 h-4 text-[#FFC107] shrink-0" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
