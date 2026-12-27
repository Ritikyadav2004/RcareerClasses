import { useState } from 'react';
import { Star, Quote, User } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { testimonials } from '../data/testimonials';

const categories = ['All', 'Student', 'Parent'];

export default function ReviewsPage() {
  const [filter, setFilter] = useState('All');

  const filtered = testimonials.filter((item) => {
    if (filter === 'All') return true;
    return item.role === filter;
  });

  return (
    <>
      <PageMeta
        title="Student & Parent Reviews | R. Career Classes Jabalpur"
        description="Read student and parent feedback for R. Career Classes in Jabalpur."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Feedback &amp; Experiences
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Student &amp; Parent Reviews
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Sample review layout below — verified student and parent testimonials will be published
            once confirmed by the institute.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`font-heading font-bold text-xs sm:text-sm px-4 py-2 rounded-full border transition-all ${
                  filter === cat
                    ? 'bg-crimson-gradient text-white border-[#650B0B]'
                    : 'bg-white text-[#650B0B] border-[#EBD8C5] hover:border-[#FFC107]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-[#EBD8C5] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#FFF3DF] border border-[#F5C451] flex items-center justify-center shrink-0">
                        <User className="w-6 h-6 text-[#990B15]" />
                      </div>
                      <div>
                        <h2 className="font-heading font-bold text-base text-[#211414]">
                          {item.name}
                        </h2>
                        <p className="text-xs text-[#6B5C5C]">{item.classInfo}</p>
                        <div className="flex items-center gap-0.5 mt-1">
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-3.5 h-3.5 fill-[#FFC107] text-[#FFC107]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase bg-[#FFF8EE] text-[#990B15] border border-[#EBD8C5] px-2.5 py-1 rounded-full">
                      Sample
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2.5">
                    <Quote className="w-5 h-5 text-[#990B15]/40 shrink-0 mt-0.5" />
                    <p className="text-sm text-[#4A3B3B] leading-relaxed">{item.quote}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </>
  );
}
