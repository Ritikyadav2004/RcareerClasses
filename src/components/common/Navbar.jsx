import { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { MapPin, ChevronDown, GraduationCap, Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import { institute } from '../../data/institute';
import { courses } from '../../data/courses';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [isDarkHeader, setIsDarkHeader] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setCoursesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function updateHeaderTheme() {
      if (location.pathname === '/') {
        const heroEl = document.getElementById('hero-section');
        if (heroEl) {
          // Switch to deep red header right where the white/cream background begins
          setIsDarkHeader(heroEl.getBoundingClientRect().bottom <= 84);
          return;
        }
      }
      setIsDarkHeader(window.scrollY > 240);
    }

    updateHeaderTheme();
    window.addEventListener('scroll', updateHeaderTheme, { passive: true });
    window.addEventListener('resize', updateHeaderTheme);
    return () => {
      window.removeEventListener('scroll', updateHeaderTheme);
      window.removeEventListener('resize', updateHeaderTheme);
    };
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCoursesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
      isDarkHeader
        ? isActive
          ? 'text-[#FFC107] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#FFC107] after:rounded-full'
          : 'text-white/90 hover:text-[#FFC107]'
        : isActive
        ? 'text-[#D97706] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#F59E0B] after:rounded-full'
        : 'text-[#6B1116] hover:text-[#991B1B]'
    }`;

  const isCoursesActive = location.pathname.startsWith('/courses');

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isDarkHeader
          ? 'bg-gradient-to-r from-[#78080F] via-[#990B15] to-[#78080F] border-b-2 border-[#F5C451]/70 shadow-lg'
          : 'bg-[#FFFDF9]/95 backdrop-blur-sm border-b border-[#E5E7EB] shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4">
          {/* Left: Logo + Location Indicator */}
          <div className="flex items-center gap-4">
            <Logo variant={isDarkHeader ? 'dark' : 'light'} />
            <div
              className={`hidden xl:flex items-center gap-1.5 pl-4 border-l text-xs leading-tight transition-colors ${
                isDarkHeader ? 'border-white/20 text-white/90' : 'border-[#E5E7EB]'
              }`}
            >
              <MapPin
                className={`w-4 h-4 shrink-0 ${
                  isDarkHeader ? 'text-[#FFC107]' : 'text-[#F59E0B]'
                }`}
              />
              <div>
                <span
                  className={`block font-semibold ${
                    isDarkHeader ? 'text-white' : 'text-[#6B1116]'
                  }`}
                >
                  Jabalpur&apos;s Trusted
                </span>
                <span
                  className={`block ${
                    isDarkHeader ? 'text-[#F5C451]' : 'text-[#6B5C5C]'
                  }`}
                >
                  Coaching Institute
                </span>
              </div>
            </div>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Courses Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCoursesOpen((prev) => !prev)}
                className={`relative flex items-center gap-1 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isDarkHeader
                    ? isCoursesActive
                      ? 'text-[#FFC107] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#FFC107] after:rounded-full'
                      : 'text-white/90 hover:text-[#FFC107]'
                    : isCoursesActive
                    ? 'text-[#D97706] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#F59E0B] after:rounded-full'
                    : 'text-[#6B1116] hover:text-[#991B1B]'
                }`}
                aria-expanded={coursesOpen}
              >
                Courses
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    coursesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {coursesOpen && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="bg-white rounded-xl shadow-trust border border-[#EBD8C5] py-2 overflow-hidden">
                    <Link
                      to="/courses"
                      className="block px-4 py-2.5 text-sm font-semibold text-[#650B0B] hover:bg-[#FFF8EE] border-b border-[#EBD8C5]"
                    >
                      All Courses Overview
                    </Link>
                    {courses.map((course) => (
                      <Link
                        key={course.id}
                        to={course.path}
                        className="block px-4 py-2.5 hover:bg-[#FFF8EE] transition-colors"
                      >
                        <span className="block text-sm font-semibold text-[#211414]">
                          {course.classes}
                        </span>
                        <span className="block text-xs text-[#990B15] font-medium">
                          {course.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/results" className={navLinkClass}>
              Results
            </NavLink>
            <NavLink to="/reviews" className={navLinkClass}>
              Reviews
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right: Enquire Now CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/admission"
              className={`hidden sm:inline-flex items-center gap-2 font-heading font-bold text-sm px-4 py-2.5 rounded-full active:scale-[0.98] transition-all whitespace-nowrap ${
                isDarkHeader
                  ? 'bg-gold-gradient text-[#4A0608] shadow-gold hover:brightness-105'
                  : 'bg-[#991B1B] hover:bg-[#7F1D1D] text-white shadow-md'
              }`}
            >
              <GraduationCap
                className={`w-4 h-4 ${isDarkHeader ? 'text-[#4A0608]' : 'text-[#FFC107]'}`}
              />
              <span>Enquire Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isDarkHeader
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#6B1116] hover:bg-[#FFF3DF]'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E7EB] px-4 py-4 space-y-1 shadow-lg">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#FFF3DF] text-[#D97706] font-semibold' : 'text-[#6B1116] hover:bg-[#FFF8EE]'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#FFF3DF] text-[#D97706] font-semibold' : 'text-[#6B1116] hover:bg-[#FFF8EE]'
              }`
            }
          >
            About Us
          </NavLink>

          <div>
            <button
              type="button"
              onClick={() => setMobileCoursesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#6B1116] hover:bg-[#FFF8EE]"
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileCoursesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileCoursesOpen && (
              <div className="pl-4 mt-1 space-y-1 border-l-2 border-[#F59E0B]/50 ml-3">
                <Link
                  to="/courses"
                  className="block px-3 py-2 text-sm text-[#991B1B] font-semibold"
                >
                  All Courses
                </Link>
                {courses.map((course) => (
                  <Link
                    key={course.id}
                    to={course.path}
                    className="block px-3 py-2 text-sm text-[#6B1116] hover:text-[#D97706]"
                  >
                    {course.classes} – {course.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/results"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#FFF3DF] text-[#D97706] font-semibold' : 'text-[#6B1116] hover:bg-[#FFF8EE]'
              }`
            }
          >
            Results
          </NavLink>
          <NavLink
            to="/reviews"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#FFF3DF] text-[#D97706] font-semibold' : 'text-[#6B1116] hover:bg-[#FFF8EE]'
              }`
            }
          >
            Reviews
          </NavLink>
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#FFF3DF] text-[#D97706] font-semibold' : 'text-[#6B1116] hover:bg-[#FFF8EE]'
              }`
            }
          >
            Gallery
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#FFF3DF] text-[#D97706] font-semibold' : 'text-[#6B1116] hover:bg-[#FFF8EE]'
              }`
            }
          >
            Contact
          </NavLink>

          <div className="pt-3 mt-2 border-t border-[#E5E7EB] flex flex-col gap-2">
            <Link
              to="/admission"
              className="flex items-center justify-center gap-2 bg-[#991B1B] text-white font-heading font-bold text-sm px-4 py-2.5 rounded-full shadow-sm"
            >
              <GraduationCap className="w-4 h-4 text-[#FFC107]" />
              Enquire for Admission
            </Link>
            <a
              href={institute.phoneHref}
              className="flex items-center justify-center gap-2 border border-[#6B1116]/30 text-[#6B1116] font-semibold text-sm px-4 py-2 rounded-full"
            >
              <Phone className="w-4 h-4 text-[#991B1B]" />
              Call {institute.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
