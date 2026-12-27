import {
  Target,
  UserCheck,
  ClipboardCheck,
  HelpCircle,
  TrendingUp,
  BookOpen,
  Layers,
  RefreshCw,
} from 'lucide-react';
import { institute } from '../../data/institute';

const iconMap = {
  target: Target,
  userCheck: UserCheck,
  clipboardCheck: ClipboardCheck,
  messageQuestion: HelpCircle,
  trending: TrendingUp,
  bookOpen: BookOpen,
  layers: Layers,
  refresh: RefreshCw,
};

export default function WhyChooseUs() {
  return (
    <div className="h-full flex flex-col justify-center">
      <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B] mb-5 text-center lg:text-left">
        Why Choose R. Career Classes?
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
        {institute.whyChooseUs.map((item) => {
          const Icon = iconMap[item.icon] || Target;
          return (
            <div
              key={item.title}
              className="bg-white rounded-xl border border-[#EBD8C5] p-3.5 text-center shadow-sm hover:border-[#FFC107] hover:shadow-md transition-all"
              title={item.description}
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-[#FFF3DF] to-[#FFE082]/60 flex items-center justify-center mb-2">
                <Icon className="w-5 h-5 text-[#990B15]" />
              </div>
              <p className="font-heading font-bold text-xs sm:text-[13px] text-[#211414] leading-snug">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
