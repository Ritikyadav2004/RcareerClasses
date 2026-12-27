import { Award, GraduationCap, BookOpen, Languages, TrendingUp } from 'lucide-react';
import { institute } from '../../data/institute';

const iconMap = {
  award: Award,
  graduation: GraduationCap,
  book: BookOpen,
  languages: Languages,
  trending: TrendingUp,
};

export default function TrustBar() {
  return (
    <section className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8" aria-label="Institute Highlights">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-[#FFFDF9] via-[#FFF8EE] to-[#FFFDF9] rounded-2xl shadow-trust border border-[#F5C451]/60 p-4 sm:p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[#EBD8C5]">
            {institute.trustHighlights.map((item, idx) => {
              const Icon = iconMap[item.icon] || Award;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 lg:px-4 ${
                    idx === institute.trustHighlights.length - 1
                      ? 'col-span-2 sm:col-span-1 justify-center sm:justify-start'
                      : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFF3CD] to-[#FFE082] border border-[#F5C451] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#990B15]" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`font-heading font-extrabold text-sm sm:text-base leading-tight ${
                        item.id === 'gold-medalist' ? 'text-[#B45309]' : 'text-[#650B0B]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs text-[#6B5C5C] leading-tight mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
