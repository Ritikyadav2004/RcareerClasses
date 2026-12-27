import { useState } from 'react';
import { Camera, X, BookOpen, Users, Award, PenTool } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { galleryCategories, galleryItems } from '../data/gallery';

const fallbackIcons = {
  teaching: BookOpen,
  students: Users,
  practice: PenTool,
  classroom: BookOpen,
  achievements: Award,
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageMeta
        title="Coaching Gallery | R. Career Classes Jabalpur"
        description="Explore sample classroom and teaching activity photos from R. Career Classes, Jabalpur."
      />

      <section className="bg-crimson-gradient text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#FFC107]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#FFC107] text-[#4A0608] font-heading font-bold text-xs px-3.5 py-1 rounded-full mb-3">
            Campus &amp; Classrooms
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl">
            Coaching Gallery
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Sample gallery preview — actual classroom and student achievement photographs will be
            updated by the institute.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`font-heading font-bold text-xs sm:text-sm px-4 py-2 rounded-full border transition-all ${
                  selectedCategory === cat
                    ? 'bg-crimson-gradient text-white border-[#650B0B]'
                    : 'bg-white text-[#650B0B] border-[#EBD8C5] hover:border-[#FFC107]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const Icon = fallbackIcons[item.fallbackType] || Camera;
              const hasRealFile = item.image === '/images/gallery-classroom.jpg';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group text-left bg-white rounded-2xl border-2 border-[#EBD8C5] hover:border-[#FFC107] overflow-hidden shadow-sm transition-all"
                >
                  <div className="relative h-52 overflow-hidden">
                    {hasRealFile ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#78080F] to-[#4A0608] flex flex-col items-center justify-center text-white p-4 text-center">
                        <div className="w-12 h-12 rounded-full bg-[#FFC107] text-[#4A0608] flex items-center justify-center mb-2">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-heading font-bold text-sm">{item.category}</span>
                        <span className="text-[11px] text-[#F5C451] mt-1">
                          Sample Photo Placeholder
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 bg-black/70 text-[#FFC107] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      Sample
                    </span>
                  </div>
                  <div className="p-4">
                    <h2 className="font-heading font-bold text-base text-[#650B0B]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#6B5C5C] mt-1">{item.caption}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden border-2 border-[#FFC107] relative"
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
                  Sample gallery placeholder — actual photograph to be added.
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

      <AdmissionBanner />
    </>
  );
}
