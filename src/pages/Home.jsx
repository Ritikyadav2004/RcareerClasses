import PageMeta from '../components/common/PageMeta';
import Hero from '../components/home/Hero';
import TrustBar from '../components/home/TrustBar';
import Courses from '../components/home/Courses';
import Mentor from '../components/home/Mentor';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TeachingMethodology from '../components/home/TeachingMethodology';
import Achievements from '../components/home/Achievements';
import Testimonials from '../components/home/Testimonials';
import Comparison from '../components/home/Comparison';
import Gallery from '../components/home/Gallery';
import FAQ from '../components/home/FAQ';
import AdmissionBanner from '../components/home/AdmissionBanner';

export default function Home() {
  return (
    <>
      <PageMeta
        title="R. Career Classes | Coaching for Classes 6th to 12th in Jabalpur"
        description="Build Concepts, Score Higher! Comprehensive coaching for Classes 6th to 12th (CBSE & MP Board, Hindi & English Medium, Science PCM) in Jabalpur led by Mrs. Sangeeta Yadav."
      />

      {/* Section 2: Hero Banner */}
      <Hero />

      {/* Section 3: Floating Trust & Achievement Bar */}
      <TrustBar />

      {/* Section 4: Our Courses */}
      <Courses />

      {/* Section 5 & 6: Meet Your Mentor + Why Choose R. Career Classes? */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6">
            <Mentor />
          </div>
          <div className="lg:col-span-6">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      {/* Section 7: Our Teaching Methodology */}
      <TeachingMethodology />

      {/* Section 8: Student Results & Achievements */}
      <Achievements />

      {/* Section 9 & 10: Testimonials + Core Commitment Comparison */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <Testimonials />
          </div>
          <div className="lg:col-span-5">
            <Comparison />
          </div>
        </div>
      </section>

      {/* Section 11: Coaching Gallery */}
      <Gallery />

      {/* Section 12: Frequently Asked Questions */}
      <FAQ />

      {/* Section 13 & 14: Admissions Open Banner + Enquiry Form */}
      <AdmissionBanner />
    </>
  );
}
