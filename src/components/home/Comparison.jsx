import { Check } from 'lucide-react';
import { institute } from '../../data/institute';

export default function Comparison() {
  return (
    <div>
      <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B] mb-4">
        Our Core Commitment
      </h2>

      <div className="bg-white rounded-2xl border-2 border-[#EBD8C5] shadow-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-crimson-gradient text-white">
              <th className="py-3 px-4 font-heading font-bold text-sm">Academic Feature</th>
              <th className="py-3 px-4 font-heading font-bold text-sm text-center bg-[#FFC107] text-[#4A0608] w-36">
                R. Career Classes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBD8C5]">
            {institute.comparisonFeatures.map((row) => (
              <tr key={row.feature} className="hover:bg-[#FFF8EE]/70 transition-colors">
                <td className="py-3 px-4">
                  <p className="font-heading font-semibold text-xs sm:text-sm text-[#211414]">
                    {row.feature}
                  </p>
                  <p className="text-[11px] text-[#6B5C5C]">{row.note}</p>
                </td>
                <td className="py-3 px-4 text-center bg-[#FFFDF2]">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FFC107]/25 text-[#990B15]">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
