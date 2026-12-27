import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Check, ArrowRight, Atom, FlaskConical, Sigma } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { courses } from '../../data/courses';

function CourseIllustration({ id }) {
  if (id === 'foundation') {
    return (
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FFE082] to-[#FFC107] flex items-center justify-center shadow-sm shrink-0">
        <BookOpen className="w-7 h-7 text-[#650B0B]" />
      </div>
    );
  }
  if (id === 'board-preparation') {
    return (
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F3E8FF] to-[#E9D5FF] border border-[#D8B4FE] flex items-center justify-center shadow-sm shrink-0">
        <BookOpen className="w-7 h-7 text-[#650B0B]" />
      </div>
    );
  }
  return (
    <div className="w-14 h-14 rounded-xl bg-white/15 border border-[#FFC107]/50 flex items-center justify-center shadow-sm shrink-0">
      <FlaskConical className="w-7 h-7 text-[#FFC107]" />
    </div>
  );
}

export default function Courses() {
  return (
    <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          icon={BookOpen}
          title="Our Courses"
          subtitle="Structured & result-oriented programs for every academic stage"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {courses.map((course, idx) => {
            const isCrimson = course.theme === 'crimson';
            const isLavender = course.theme === 'lavender';

            const cardBg = isCrimson
              ? 'bg-gradient-to-br from-[#990B15] via-[#7A0911] to-[#4A0608] text-white border-[#F5C451]/60'
              : isLavender
              ? 'bg-gradient-to-br from-[#FAF5FF] via-[#FFFDF9] to-[#FFF8EE] text-[#211414] border-[#EBD8C5]'
              : 'bg-gradient-to-br from-[#FFFDF9] to-[#FFF3DF] text-[#211414] border-[#EBD8C5]';

            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-2xl border-2 p-6 shadow-card hover:shadow-trust hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between ${cardBg}`}
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start gap-4">
                    <CourseIllustration id={course.id} />
                    <div>
                      <h3
                        className={`font-heading font-extrabold text-xl leading-tight ${
                          isCrimson ? 'text-white' : 'text-[#650B0B]'
                        }`}
                      >
                        {course.classes}
                      </h3>
                      {course.subtitle && (
                        <p className="font-heading font-bold text-sm text-[#F5C451] mt-0.5">
                          {course.subtitle}
                        </p>
                      )}
                      <span className="inline-block mt-2 bg-gold-gradient text-[#4A0608] font-heading font-bold text-xs px-3 py-1 rounded-full shadow-sm">
                        {course.badge}
                      </span>
                    </div>
                  </div>

                  {/* PCM Subject Pills for 11th-12th */}
                  {course.id === 'pcm' ? (
                    <div className="mt-5">
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { name: 'Physics', Icon: Atom },
                          { name: 'Chemistry', Icon: FlaskConical },
                          { name: 'Maths', Icon: Sigma },
                        ].map(({ name, Icon }) => (
                          <div
                            key={name}
                            className="bg-white text-[#650B0B] rounded-lg px-2 py-2 flex items-center justify-center gap-1.5 font-heading font-bold text-xs shadow-sm"
                          >
                            <Icon className="w-3.5 h-3.5 text-[#990B15] shrink-0" />
                            <span>{name}</span>
                          </div>
                        ))}
                      </div>
                      <ul className="mt-4 space-y-2">
                        {course.highlights.slice(1).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-white/90">
                            <Check className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <ul className="mt-5 space-y-2.5">
                      {course.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#211414]">
                          <Check className="w-4 h-4 text-[#990B15] shrink-0 mt-0.5" />
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Explore Course Button */}
                <div className="mt-6 pt-4 border-t border-current/10">
                  <Link
                    to={course.path}
                    className={`w-full inline-flex items-center justify-center gap-2 font-heading font-bold text-sm py-2.5 px-4 rounded-full transition-all ${
                      isCrimson
                        ? 'bg-gold-gradient text-[#4A0608] hover:brightness-105'
                        : 'bg-[#990B15] text-white hover:bg-[#650B0B]'
                    }`}
                  >
                    <span>Explore Course</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
