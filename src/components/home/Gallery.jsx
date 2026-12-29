import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera, ChevronLeft, ChevronRight, X, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import { galleryItems } from '../../data/gallery';

function GalleryCardVisual({ item }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed && item.image) {
    return (
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-44 sm:h-48 object-cover ${
          item.objectPosition || 'object-center'
        } group-hover:scale-105 transition-transform duration-300`}
      />
    );
  }

  return (
    <div className="w-full h-44 sm:h-48 bg-gradient-to-br from-[#78080F] via-[#990B15] to-[#5D070B] flex flex-col items-center justify-center p-4 text-center text-white">
      <div className="w-11 h-11 rounded-full bg-[#FFC107] text-[#4A0608] flex items-center justify-center mb-2 shadow">
        <Camera className="w-5 h-5" />
      </div>
      <p className="font-heading font-bold text-xs sm:text-sm leading-snug">{item.category}</p>
    </div>
  );
}

export default function Gallery() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const swiperRef = useRef(null);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <Camera className="w-6 h-6 text-[#990B15]" />
            <div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B]">
                A Glimpse of Our Classes
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5C5C]">
                Inside R. Career Classes, Jabalpur (click any photo to enlarge)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/gallery"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-heading font-bold text-[#990B15] hover:underline mr-2"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-9 h-9 rounded-full bg-gold-gradient text-[#4A0608] flex items-center justify-center shadow hover:brightness-105"
              aria-label="Previous gallery slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              className="w-9 h-9 rounded-full bg-gold-gradient text-[#4A0608] flex items-center justify-center shadow hover:brightness-105"
              aria-label="Next gallery slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={16}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {galleryItems.map((item) => (
            <SwiperSlide key={item.id}>
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group w-full text-left rounded-2xl overflow-hidden border-2 border-[#F5C451]/70 ring-1 ring-[#990B15]/10 hover:border-[#FFC107] hover:shadow-trust bg-white shadow-card transition-all p-1.5"
              >
                <div className="relative overflow-hidden rounded-xl border border-[#EBD8C5]">
                  <GalleryCardVisual item={item} />
                  <span className="absolute bottom-2 left-2 bg-[#650B0B]/85 text-[#FFC107] text-[10px] font-heading font-bold px-2.5 py-0.5 rounded-full border border-[#F5C451]/50">
                    {item.category}
                  </span>
                </div>
                <div className="px-2 py-2.5">
                  <p className="font-heading font-bold text-xs sm:text-sm text-[#650B0B] truncate">
                    {item.title}
                  </p>
                </div>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden border-2 border-[#FFC107] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#990B15]"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-contain bg-[#1a0505]"
            />

            <div className="p-4 bg-[#FFF8EE] border-t border-[#EBD8C5]">
              <span className="inline-block text-[11px] font-heading font-bold text-[#990B15] bg-[#FFF3DF] border border-[#F5C451] px-2.5 py-0.5 rounded-full mb-1">
                {lightboxItem.category}
              </span>
              <h3 className="font-heading font-bold text-base text-[#650B0B]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#6B5C5C] mt-0.5">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
