import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight, User } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B]">
            What Our Students &amp; Parents Say
          </h2>
          <p className="text-xs text-[#6B5C5C] mt-0.5">
            Sample review cards below — verified testimonials will be published upon confirmation.
          </p>
        </div>
        <Link
          to="/reviews"
          className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-[#990B15] hover:underline"
        >
          <span>View All Reviews</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1280: { slidesPerView: 2 },
        }}
        pagination={{ clickable: true }}
        className="pb-10"
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id} className="h-auto">
            <div className="h-full bg-white rounded-2xl border border-[#EBD8C5] p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#FFF3DF] border border-[#F5C451] flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-[#990B15]" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-[#211414]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#6B5C5C]">{item.classInfo}</p>
                      <div
                        className="flex items-center gap-0.5 mt-1"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#FFC107] text-[#FFC107]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFF8EE] text-[#990B15] border border-[#EBD8C5] px-2 py-0.5 rounded-full">
                    Sample
                  </span>
                </div>

                <div className="mt-4 flex gap-2">
                  <Quote className="w-5 h-5 text-[#990B15]/40 shrink-0 mt-0.5" />
                  <p className="text-sm text-[#4A3B3B] leading-relaxed">{item.quote}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
