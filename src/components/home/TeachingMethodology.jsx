import { Lightbulb, PenTool, Repeat, CheckCircle2, ArrowRight, ArrowDown } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { institute } from '../../data/institute';

const stepIcons = {
  lightbulb: Lightbulb,
  penTool: PenTool,
  repeat: Repeat,
  checkCircle: CheckCircle2,
};

export default function TeachingMethodology() {
  return (
    <section className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-white/70 border-y border-[#EBD8C5]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Teaching Methodology"
          subtitle="A disciplined 4-step approach from core understanding to exam readiness"
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-6 items-stretch">
          {institute.methodology.map((item, idx) => {
            const Icon = stepIcons[item.icon] || Lightbulb;
            const isLast = idx === institute.methodology.length - 1;

            return (
              <div key={item.step} className="relative flex flex-col md:flex-row items-center">
                <div className="w-full h-full bg-[#FFF8EE] rounded-2xl border-2 border-[#EBD8C5] hover:border-[#FFC107] p-5 text-center shadow-sm transition-all flex flex-col items-center">
                  <span className="inline-block bg-crimson-gradient text-[#FFC107] font-heading font-extrabold text-xs px-3 py-0.5 rounded-full mb-3">
                    STEP {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center shadow-sm mb-3">
                    <Icon className="w-6 h-6 text-[#4A0608]" />
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-[#650B0B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6B5C5C] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {!isLast && (
                  <>
                    <div
                      className="hidden md:flex items-center justify-center w-8 shrink-0 -mx-2 z-10"
                      aria-hidden="true"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#FFC107] text-[#4A0608] flex items-center justify-center shadow">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                    <div
                      className="flex md:hidden items-center justify-center my-1"
                      aria-hidden="true"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#FFC107] text-[#4A0608] flex items-center justify-center shadow">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
