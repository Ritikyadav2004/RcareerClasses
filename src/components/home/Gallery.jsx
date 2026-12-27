import { useState, useRef } from 'react';
import { Camera, ChevronLeft, ChevronRight, X, BookOpen, Users, Award, PenTool } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import { galleryItems } from '../../data/gallery';

const fallbackIcons = {
  teaching: BookOpen,
  students: Users,
  practice: PenTool,
  classroom: BookOpen,
  achievements: Award,
};

function GalleryCardVisual({ item }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = fallbackIcons[item.fallbackType] || Camera;

  if (!imgFailed && item.image === '/images/gallery-classroom.jpg') {
    return (
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-40 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-300"
      />
    );
  }

  return (
    <div className="w-full h-40 sm:h-44 bg-gradient-to-br from-[#78080F] via-[#990B15] to-[#5D070B] flex flex-col items-center justify-center p-4 text-center text-white">
      <div className="w-11 h-11 rounded-full bg-[#FFC107] text-[#4A0608] flex items-center justify-center mb-2 shadow">
        <Icon className="w-5 h-5" />
      </div>
      <p className="font-heading font-bold text-xs sm:text-sm leading-snug">{item.category}</p>
      <span className="mt-1 text-[10px] text-[#F5C451] bg-black/25 px-2 py-0.5 rounded-full">
        Sample Photo Placeholder
      </span>
    </div>
  );
}

export default function Gallery() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const swiperRef = useRef(null);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <Camera className="w-6 h-6 text-[#990B15]" />
            <div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#650B0B]">
                A Glimpse of Our Classes
              </h2>
              <p className="text-xs text-[#6B5C5C]">
                Sample gallery preview (click any card to enlarge)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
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
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.3 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {galleryItems.map((item) => (
            <SwiperSlide key={item.id}>
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group w-full text-left rounded-xl overflow-hidden border-2 border-[#EBD8C5] hover:border-[#FFC107] bg-white shadow-sm transition-all"
              >
                <div className="relative overflow-hidden">
                  <GalleryCardVisual item={item} />
                  <span className="absolute top-2 left-2 bg-black/65 text-[#FFC107] text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Sample
                  </span>
                </div>
                <div className="p-3">
                  <p className="font-heading font-bold text-xs sm:text-sm text-[#211414] truncate">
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

            {lightboxItem.image === '/images/gallery-classroom.jpg' ? (
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[70vh] object-contain bg-black"
              />
            ) : (
              <div className="h-64 bg-crimson-gradient flex flex-col items-center justify-center text-white p-6 text-center">
                <Camera className="w-12 h-12 text-[#FFC107] mb-3" />
                <p className="font-heading font-bold text-lg">{lightboxItem.title}</p>
                <p className="text-sm text-white/80 mt-1">
                  Sample gallery placeholder — actual coaching photograph to be added.
                </p>
              </div>
            )}

            <div className="p-4 bg-[#FFF8EE]">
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
