import { useState } from 'react';
import { X } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import AdmissionBanner from '../components/home/AdmissionBanner';
import { galleryCategories, galleryItems } from '../data/gallery';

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
        description="Explore classroom, teaching sessions, and student activity photos from R. Career Classes, Jabalpur."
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
            A glimpse into our interactive teaching sessions, focused batches, and classroom
            activities at R. Career Classes, Jabalpur.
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
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-white rounded-2xl border-2 border-[#F5C451]/70 ring-1 ring-[#990B15]/10 hover:border-[#FFC107] hover:shadow-trust overflow-hidden shadow-card transition-all p-2"
              >
                <div className="relative h-56 overflow-hidden rounded-xl border border-[#EBD8C5]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      item.objectPosition || 'object-center'
                    } group-hover:scale-105 transition-transform duration-300`}
                  />
                  <span className="absolute bottom-2.5 left-2.5 bg-[#650B0B]/85 text-[#FFC107] text-[11px] font-heading font-bold px-2.5 py-0.5 rounded-full border border-[#F5C451]/50">
                    {item.category}
                  </span>
                </div>
                <div className="px-2 py-3">
                  <h2 className="font-heading font-bold text-base text-[#650B0B]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#6B5C5C] mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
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

      <AdmissionBanner />
    </>
  );
}
