import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Mail, Youtube, Instagram, Facebook } from 'lucide-react';
import Logo from './Logo';
import { institute } from '../../data/institute';
import { courses } from '../../data/courses';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const socialIcons = {
  youtube: Youtube,
  instagram: Instagram,
  facebook: Facebook,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = institute.socialLinks.filter((s) => Boolean(s.url));

  return (
    <footer className="bg-gradient-to-b from-[#650B0B] to-[#420508] text-white border-t-4 border-[#FFC107]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Intro */}
          <div>
            <Logo />
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Concept-focused coaching for Classes 6th to 12th in Jabalpur. Guided by{' '}
              <strong className="text-[#F5C451]">{institute.mentor.name}</strong> (B.Ed. Gold
              Medalist) with 20+ years of teaching experience.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium bg-white/10 text-[#F5C451] px-3 py-1.5 rounded-full">
              <span>CBSE &amp; MP Board</span>
              <span>•</span>
              <span>Hindi &amp; English Medium</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-base text-[#FFC107] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/" className="hover:text-[#FFC107] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFC107] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-[#FFC107] transition-colors">
                  Student Results
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#FFC107] transition-colors">
                  Student &amp; Parent Reviews
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#FFC107] transition-colors">
                  Coaching Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFC107] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-heading font-bold text-base text-[#FFC107] mb-4">Our Programs</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/courses" className="hover:text-[#FFC107] transition-colors">
                  All Courses
                </Link>
              </li>
              {courses.map((c) => (
                <li key={c.id}>
                  <Link to={c.path} className="hover:text-[#FFC107] transition-colors">
                    {c.classes} – {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/admission" className="text-[#F5C451] font-medium hover:underline">
                  Admission Enquiry →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-base text-[#FFC107] mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                <span>{institute.locationFull}</span>
              </li>
              <li>
                <a
                  href={institute.phoneHref}
                  className="flex items-center gap-2.5 hover:text-[#FFC107] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FFC107] shrink-0" />
                  <span>{institute.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#FFC107] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              {institute.email && (
                <li>
                  <a
                    href={`mailto:${institute.email}`}
                    className="flex items-center gap-2.5 hover:text-[#FFC107] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FFC107] shrink-0" />
                    <span>{institute.email}</span>
                  </a>
                </li>
              )}
            </ul>

            {activeSocials.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/15">
                <span className="block text-xs text-white/70 mb-2">Follow Us</span>
                <div className="flex items-center gap-3">
                  {activeSocials.map((item) => {
                    const Icon = socialIcons[item.key];
                    return (
                      <a
                        key={item.key}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFC107] hover:text-[#4A0608] transition-colors"
                      >
                        {Icon && <Icon className="w-4 h-4" />}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-xs text-white/75 pb-20 md:pb-6 md:pr-52">
          <p className="text-center sm:text-left">
            © {currentYear} {institute.name}, Jabalpur. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-[#FFC107] transition-colors">
              Privacy &amp; Fee Policy
            </Link>
            <span>•</span>
            <Link to="/admission" className="hover:text-[#FFC107] transition-colors">
              Admissions (3–8 PM)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
