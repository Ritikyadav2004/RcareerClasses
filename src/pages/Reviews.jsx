import { useState } from 'react';
import { Star, Quote, Play, X, User } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { testimonials } from '../data/testimonials';

const categories = ['All', 'Student', 'Parent', 'Video Reviews'];

export default function ReviewsPage() {
  const [filter, setFilter] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = testimonials.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Video Reviews') return item.hasVideo;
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

                {item.hasVideo && (
                  <div className="mt-4 pt-3 border-t border-[#EBD8C5]">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(item)}
                      className="inline-flex items-center gap-2 text-xs font-heading font-bold text-[#990B15]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#FFC107] text-[#4A0608] flex items-center justify-center">
                        <Play className="w-3 h-3 fill-current ml-0.5" />
                      </span>
                      <span>Watch Video Reaction (Sample)</span>
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border-2 border-[#FFC107] relative">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-[#650B0B]/10 text-[#650B0B]"
              aria-label="Close video modal"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-heading font-bold text-lg text-[#650B0B]">
              {activeVideo.videoTitle || activeVideo.name}
            </h3>
            <div className="mt-4 rounded-xl bg-[#FFF8EE] border border-[#EBD8C5] p-6 text-center">
              <Play className="w-10 h-10 text-[#990B15] mx-auto mb-2" />
              <p className="text-sm font-medium text-[#211414]">
                Student video review placeholder.
              </p>
              <p className="text-xs text-[#6B5C5C] mt-1">
                Video playback will appear here once an official video is uploaded.
              </p>
            </div>
          </div>
        </div>
      )}

      <AdmissionBanner />
    </>
  );
}
