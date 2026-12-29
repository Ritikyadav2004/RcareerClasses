import { useState } from 'react';
import { Award, Filter } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { results } from '../data/results';

export default function ResultsPage() {
  const [classFilter, setClassFilter] = useState('All');

  const classesList = ['All', ...new Set(results.map((r) => r.studentClass))];

  const filtered = results.filter((item) => {
    return classFilter === 'All' || item.studentClass === classFilter;
  });

  return (
    <>
      <PageMeta
        title="Student Results & Board Toppers | R. Career Classes Jabalpur"
        description="Meet the Board Toppers of R. Career Classes, Jabalpur: Paras Shilpi (XII – 89%), Shristi Gautam (X – 79.4%), and Priyansh Yadav (X – 75%)."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Board Toppers
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Student Results &amp; Achievements
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Celebrating our Board Examination Toppers guided by Mrs. Sangeeta Yadav at R. Career
            Classes.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Class Filter */}
          <div className="bg-white rounded-2xl border border-[#EBD8C5] p-4 sm:p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-heading font-bold text-sm text-[#650B0B]">
              <Filter className="w-4 h-4 text-[#990B15]" />
              <span>Filter by Class:</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {classesList.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClassFilter(c)}
                  className={`font-heading font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full border transition-all ${
                    classFilter === c
                      ? 'bg-crimson-gradient text-white border-[#650B0B]'
                      : 'bg-[#FFF8EE] text-[#650B0B] border-[#EBD8C5] hover:border-[#FFC107]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Board Toppers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border-2 border-[#EBD8C5] p-6 shadow-sm hover:border-[#FFC107] transition-all flex flex-col items-center text-center"
              >
                <div className="w-28 h-28 rounded-full border-4 border-[#FFC107] overflow-hidden shadow-md mb-4 bg-[#650B0B]">
                  <img
                    src={item.photo}
                    alt={`${item.studentName} – ${item.studentClass} (${item.score})`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <span className="bg-[#FFF3DF] text-[#990B15] border border-[#F5C451] text-xs font-bold px-3 py-0.5 rounded-full">
                  {item.studentClass}
                </span>

                <h2 className="font-heading font-extrabold text-xl text-[#211414] mt-2.5">
                  {item.studentName}
                </h2>

                <div className="mt-3 w-full bg-[#FFF8EE] rounded-xl p-3 border border-[#EBD8C5]">
                  <span className="inline-flex items-center gap-1.5 font-heading font-black text-xl text-[#990B15]">
                    <Award className="w-5 h-5 text-[#FFC107]" />
                    {item.score}
                  </span>
                  <p className="text-xs text-[#6B5C5C] mt-0.5">{item.subjectHighlight}</p>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-[#4A3B3B] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </>
  );
}
