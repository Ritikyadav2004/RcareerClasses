import { Link } from 'react-router-dom';
import { Award, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { resultHighlightsBanner, results } from '../../data/results';

const iconMap = {
  award: Award,
  users: Users,
  shield: ShieldCheck,
};

export default function Achievements() {
  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Red & Gold Results Banner */}
        <div className="relative bg-gradient-to-r from-[#650B0B] via-[#990B15] to-[#650B0B] rounded-2xl border-2 border-[#F5C451]/70 shadow-trust px-6 py-7 sm:px-8 text-white overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Laurel Title */}
            <div className="lg:col-span-3 flex items-center justify-center lg:justify-start gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-[#FFC107] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-[#FFC107]" />
              </div>
              <div>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl leading-tight text-white">
                  Our Results
                  <span className="block text-[#FFC107]">Speak</span>
                </h2>
              </div>
            </div>

            {/* Center Highlights */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x sm:divide-white/20">
              {resultHighlightsBanner.map((item, idx) => {
                const Icon = iconMap[item.icon] || Award;
                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-3 ${idx > 0 ? 'sm:pl-4' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#4A0608]" />
                    </div>
                    <div>
                      <p className="font-heading font-extrabold text-base sm:text-lg text-[#FFC107] leading-tight">
                        {item.title}
                      </p>
                      <p className="text-xs text-white/85 leading-tight mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Tilted Golden Ribbon */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="bg-gold-gradient text-[#4A0608] font-heading font-extrabold text-sm sm:text-base px-5 py-2.5 rounded-xl shadow-gold -rotate-2 text-center border border-white/40">
                Board Toppers
                <span className="block text-xs font-bold">R. Career Classes!</span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Board Toppers Row */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="text-sm font-heading font-bold text-[#650B0B]">
              Board Toppers – R. Career Classes
            </p>
            <Link
              to="/results"
              className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-[#990B15] hover:text-[#650B0B]"
            >
              <span>View Results Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {results.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border-2 border-[#EBD8C5] p-5 shadow-sm hover:border-[#FFC107] transition-all flex items-center gap-4"
              >
                <div className="w-20 h-20 rounded-full border-2 border-[#FFC107] overflow-hidden shrink-0 shadow-sm bg-[#650B0B]">
                  <img
                    src={item.photo}
                    alt={`${item.studentName} – ${item.studentClass} (${item.score})`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block text-[11px] font-bold bg-[#FFF3DF] text-[#990B15] border border-[#F5C451] px-2.5 py-0.5 rounded-full">
                    {item.studentClass}
                  </span>
                  <h3 className="font-heading font-extrabold text-base text-[#211414] mt-1 truncate">
                    {item.studentName}
                  </h3>
                  <p className="font-heading font-black text-lg text-[#990B15] leading-tight mt-0.5">
                    {item.score}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
