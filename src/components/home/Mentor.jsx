import { Award, BookOpen, GraduationCap, Sigma, UserCheck } from 'lucide-react';
import { institute } from '../../data/institute';

const qualIcons = {
  award: GraduationCap,
  sigma: Sigma,
  book: BookOpen,
  medal: Award,
};

export default function Mentor() {
  const { mentor } = institute;

  return (
    <div className="bg-white rounded-2xl border border-[#EBD8C5] shadow-card p-6 sm:p-7 h-full flex flex-col justify-center">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Golden Framed Portrait Area */}
        <div className="relative shrink-0">
          {/* Top-left Gold Medal Badge */}
          <div
            className="absolute -top-3 -left-3 z-10 w-10 h-10 rounded-full bg-crimson-gradient border-2 border-[#FFC107] flex items-center justify-center shadow-md"
            title="B.Ed. Gold Medalist"
          >
            <Award className="w-5 h-5 text-[#FFC107]" />
          </div>

          <div
            className={`w-44 h-52 sm:w-48 sm:h-56 rounded-2xl border-4 border-[#F5C451] bg-gradient-to-b from-[#FFF8EE] to-[#F7E5C8] shadow-md overflow-hidden flex flex-col items-center justify-center text-center ${
              mentor.photoUrl ? '' : 'p-4'
            }`}
          >
            {mentor.photoUrl ? (
              <img
                src={mentor.photoUrl}
                alt={`${mentor.name} – ${mentor.title}`}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <>
                <div className="w-20 h-20 rounded-full bg-crimson-gradient border-2 border-[#FFC107] flex items-center justify-center shadow-inner mb-3">
                  <UserCheck className="w-9 h-9 text-[#FFC107]" />
                </div>
                <span className="font-heading font-bold text-sm text-[#650B0B]">
                  {mentor.name}
                </span>
                <span className="mt-1 inline-block text-[11px] font-medium text-[#6B5C5C] bg-white/80 border border-[#EBD8C5] rounded-full px-2.5 py-0.5">
                  Official Portrait Placeholder
                </span>
              </>
            )}
          </div>
        </div>

        {/* Mentor Details */}
        <div className="flex-1 text-center sm:text-left">
          <span className="inline-block bg-[#650B0B] text-white font-heading font-semibold text-xs px-3.5 py-1 rounded-full">
            Meet Your Mentor
          </span>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B] mt-2.5">
            {mentor.name}
          </h2>

          <span className="inline-block mt-1.5 bg-gold-gradient text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full">
            {mentor.title}
          </span>

          <ul className="mt-4 space-y-2.5">
            {mentor.qualifications.map((qual) => {
              const Icon = qualIcons[qual.icon] || Award;
              const isGoldMedalist = qual.label.includes('Gold Medalist');
              return (
                <li
                  key={qual.label}
                  className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-[#211414]"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#FFF3DF] border border-[#F5C451]/60 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#990B15]" />
                  </span>
                  {isGoldMedalist ? (
                    <span>
                      B.Ed.{' '}
                      <span className="font-heading font-bold text-[#B45309] bg-[#FEF3C7] border border-[#F59E0B]/50 px-2 py-0.5 rounded-full text-xs">
                        (Gold Medalist)
                      </span>
                    </span>
                  ) : (
                    <span>{qual.label}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
