import { Home } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page Not Found | R. Career Classes"
        description="The page you are looking for could not be found."
      />
      <section className="py-20 px-4 text-center">
        <div className="max-w-lg mx-auto bg-white rounded-2xl border-2 border-[#EBD8C5] p-8 shadow-card">
          <p className="font-heading font-black text-6xl text-[#990B15]">404</p>
          <h1 className="font-heading font-extrabold text-2xl text-[#650B0B] mt-3">
            Page Not Found
          </h1>
          <p className="text-sm text-[#6B5C5C] mt-2 mb-6">
            Sorry, the page you are looking for does not exist or may have been moved.
          </p>
          <Button to="/" variant="gold">
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Button>
        </div>
      </section>
    </>
  );
}
