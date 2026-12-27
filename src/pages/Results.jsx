import { useState } from 'react';
import { Award, GraduationCap, Filter } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { results } from '../data/results';

export default function ResultsPage() {
  const [classFilter, setClassFilter] = useState('All');
  const [boardFilter, setBoardFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');

  const classesList = ['All', ...new Set(results.map((r) => r.studentClass))];
  const boardsList = ['All', ...new Set(results.map((r) => r.board))];
  const yearsList = ['All', ...new Set(results.map((r) => r.academicYear))];

  const filtered = results.filter((item) => {
    const matchClass = classFilter === 'All' || item.studentClass === classFilter;
    const matchBoard = boardFilter === 'All' || item.board === boardFilter;
    const matchYear = yearFilter === 'All' || item.academicYear === yearFilter;
    return matchClass && matchBoard && matchYear;
  });

  return (
    <>
      <PageMeta
        title="Student Results | R. Career Classes Jabalpur"
        description="Student results and academic achievement showcase for R. Career Classes, Jabalpur."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Academic Showcase
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Student Results &amp; Achievements
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Sample placeholder result cards are shown below until verified student scorecards and
            photographs are provided by the institute.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Filters */}
          <div className="bg-white rounded-2xl border border-[#EBD8C5] p-4 sm:p-5 mb-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 font-heading font-bold text-sm text-[#650B0B]">
              <Filter className="w-4 h-4 text-[#990B15]" />
              <span>Filter Results:</span>
            </div>

            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              aria-label="Filter by class"
              className="rounded-lg border border-[#EBD8C5] bg-[#FFF8EE] px-3 py-2 text-sm text-[#211414]"
            >
              {classesList.map((c) => (
                <option key={c} value={c}>
                  Class: {c}
                </option>
              ))}
            </select>

            <select
              value={boardFilter}
              onChange={(e) => setBoardFilter(e.target.value)}
              aria-label="Filter by board"
              className="rounded-lg border border-[#EBD8C5] bg-[#FFF8EE] px-3 py-2 text-sm text-[#211414]"
            >
              {boardsList.map((b) => (
                <option key={b} value={b}>
                  Board: {b}
                </option>
              ))}
            </select>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter by academic year"
              className="rounded-lg border border-[#EBD8C5] bg-[#FFF8EE] px-3 py-2 text-sm text-[#211414]"
            >
              {yearsList.map((y) => (
                <option key={y} value={y}>
                  Year: {y}
                </option>
              ))}
            </select>
          </div>

          {/* Results Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#EBD8C5]">
              <p className="font-heading font-bold text-[#650B0B]">
                No matching result entries found for the selected filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border-2 border-[#EBD8C5] p-5 shadow-sm hover:border-[#FFC107] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="bg-[#FFF3DF] text-[#990B15] border border-[#F5C451] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        {item.isSample ? 'Sample Placeholder' : item.academicYear}
                      </span>
                      <span className="text-xs font-bold text-[#650B0B]">{item.board}</span>
                    </div>

                    <div className="w-16 h-16 mx-auto rounded-full bg-crimson-gradient border-2 border-[#FFC107] flex items-center justify-center mb-3">
                      <GraduationCap className="w-8 h-8 text-[#FFC107]" />
                    </div>

                    <h2 className="font-heading font-extrabold text-base text-[#211414] text-center">
                      {item.studentName}
                    </h2>
                    <p className="text-xs text-[#6B5C5C] text-center mt-0.5">
                      {item.studentClass}
                    </p>

                    <div className="mt-3 bg-[#FFF8EE] rounded-xl p-2.5 text-center border border-[#EBD8C5]">
                      <span className="inline-flex items-center gap-1 font-heading font-extrabold text-sm text-[#990B15]">
                        <Award className="w-4 h-4 text-[#FFC107]" />
                        {item.score}
                      </span>
                      <p className="text-xs text-[#6B5C5C] mt-0.5">{item.subjectHighlight}</p>
                    </div>

                    <p className="mt-3 text-xs text-[#4A3B3B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <AdmissionBanner />
    </>
  );
}
