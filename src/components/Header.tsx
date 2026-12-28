import {useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ArrowUpRight, ChevronDown, Menu, X} from 'lucide-react';
import {
  BRAND_ASSETS,
  IMAGE_DIMENSIONS,
  UK_SERVICES,
} from '../data/academyData';
import {MagneticLink} from './Magnetic';

const PRIMARY_LEFT_LINKS = [
  {label: 'Home', path: '/'},
  {label: 'About', path: '/about-us'},
];

const COURSES_TRAINING_MENU = [
  {label: 'ACCA Tuition', to: '/courses', section: 'acca-tuition'},
  {
    label: 'Accounting & Bookkeeping Software Training',
    to: '/courses',
    section: 'software-training',
  },
  {
    label: 'UK Accounting & Bookkeeping – Live Practical Training',
    to: '/courses',
    section: 'uk-live-practical-training',
  },
];

const PRIMARY_RIGHT_LINKS = [{label: 'Contact Us', path: '/contact-us'}];

export function Header() {
  const location = useLocation();
  const routeState = location.state as {section?: unknown} | null;
  const activeSection = typeof routeState?.section === 'string' ? routeState.section : '';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [ukMenuOpen, setUkMenuOpen] = useState(false);
  const [mobileUkOpen, setMobileUkOpen] = useState(false);

  const coursesRef = useRef<HTMLDivElement>(null);
  const ukRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCoursesMenuOpen(false);
    setMobileCoursesOpen(false);
    setUkMenuOpen(false);
    setMobileUkOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!mobileOpen && !coursesMenuOpen && !ukMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setCoursesMenuOpen(false);
        setUkMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (coursesRef.current && !coursesRef.current.contains(target)) {
        setCoursesMenuOpen(false);
      }
      if (ukRef.current && !ukRef.current.contains(target)) {
        setUkMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileOpen, coursesMenuOpen, ukMenuOpen]);

  const isCoursesActive =
    location.pathname === '/courses' ||
    location.pathname.startsWith('/courses/');
  const isUkActive =
    location.pathname === '/uk-accounting' ||
    location.pathname.startsWith('/uk-accounting/');

  const renderDesktopLink = (item: {label: string; path: string}) => {
    const isActive =
      item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);

    return (
      <Link
        key={item.path}
        to={item.path}
        aria-current={isActive ? 'page' : undefined}
        className={`group relative inline-flex items-center py-1.5 text-[15.25px] xl:text-[16px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
          isActive ? 'text-brand-navy font-semibold' : 'text-brand-slate hover:text-brand-navy'
        }`}
      >
        <span>{item.label}</span>
        <span
          aria-hidden="true"
          className={`absolute left-0 -bottom-0.5 h-[2px] transition-all duration-300 ${
            isActive ? 'w-full bg-brand-teal' : 'w-0 group-hover:w-full bg-brand-teal'
          }`}
        />
      </Link>
    );
  };

  const renderMobileLink = (item: {label: string; path: string}) => {
    const isActive =
      item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);

    return (
      <Link
        key={item.path}
        to={item.path}
        tabIndex={mobileOpen ? 0 : -1}
        onClick={() => setMobileOpen(false)}
        aria-current={isActive ? 'page' : undefined}
        className={`py-3.5 border-b border-brand-light-grey/45 text-base font-medium transition-colors cursor-pointer ${
          isActive ? 'text-brand-navy font-semibold' : 'text-brand-slate hover:text-brand-navy'
        }`}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 w-full z-50 py-3.5 transition-[background-color,border-color,box-shadow] duration-200 ${
        mobileOpen
          ? 'bg-brand-white border-b border-brand-light-grey/60 shadow-sm'
          : scrolled
            ? 'bg-brand-white/95 backdrop-blur-md border-b border-brand-light-grey/60 shadow-sm'
            : 'bg-brand-white/95 backdrop-blur-sm border-b border-brand-light-grey/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-4 xl:px-8 flex items-center justify-between gap-4 lg:gap-3 xl:gap-4">
        <Link
          to="/"
          aria-label="Elite Academy Home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center shrink-0 cursor-pointer"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="Elite Academy – Nurturing Aspirants"
            width={IMAGE_DIMENSIONS.logo.width}
            height={IMAGE_DIMENSIONS.logo.height}
            decoding="sync"
            className="block h-9 sm:h-10 lg:h-10 xl:h-11 w-auto max-w-none object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex lg:flex-1 min-w-0 items-center justify-center lg:gap-[clamp(0.5rem,1vw,0.875rem)] xl:gap-[clamp(0.875rem,1.6vw,1.375rem)]"
        >
          {PRIMARY_LEFT_LINKS.map(renderDesktopLink)}

          {/* Courses & Training Dropdown */}
          <div
            ref={coursesRef}
            className="relative shrink-0"
            onMouseEnter={() => {
              setUkMenuOpen(false);
              setCoursesMenuOpen(true);
            }}
            onMouseLeave={() => setCoursesMenuOpen(false)}
          >
            <div className="flex items-center gap-1 whitespace-nowrap">
              <Link
                to="/courses"
                aria-current={isCoursesActive ? 'page' : undefined}
                onClick={() => setCoursesMenuOpen(false)}
                className={`group relative inline-flex items-center py-1.5 text-[15.25px] xl:text-[16px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isCoursesActive
                    ? 'text-brand-navy font-semibold'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                <span>Courses &amp; Training</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -bottom-0.5 h-[2px] transition-all duration-300 ${
                    isCoursesActive ? 'w-full bg-brand-teal' : 'w-0 group-hover:w-full bg-brand-teal'
                  }`}
                />
              </Link>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={coursesMenuOpen}
                aria-label="Toggle Courses & Training menu"
                onClick={() => {
                  setUkMenuOpen(false);
                  setCoursesMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center justify-center shrink-0 p-1 rounded transition-colors cursor-pointer ${
                  isCoursesActive || coursesMenuOpen
                    ? 'text-brand-teal'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    coursesMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div
              role="menu"
              aria-label="Courses & Training"
              className={`absolute left-0 top-full z-50 pt-2.5 min-w-[360px] transition-[opacity,transform] duration-150 ease-out ${
                coursesMenuOpen
                  ? 'opacity-100 translate-y-0 visible'
                  : 'opacity-0 -translate-y-1 invisible pointer-events-none'
              }`}
            >
              <div className="bg-brand-white border border-brand-light-grey/70 rounded-lg shadow-xl py-2 overflow-hidden">
                {COURSES_TRAINING_MENU.map((item) => {
                  const isItemActive = isCoursesActive && activeSection === item.section;
                  return (
                    <Link
                      key={item.section}
                      role="menuitem"
                      to={item.to}
                      state={{section: item.section}}
                      onClick={() => setCoursesMenuOpen(false)}
                      className={`block px-4 py-2.5 text-sm leading-snug transition-colors cursor-pointer ${
                        isItemActive
                          ? 'text-brand-navy bg-brand-teal-tint font-semibold'
                          : 'text-brand-slate hover:text-brand-navy hover:bg-brand-surface'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* UK Accounting Dropdown */}
          <div
            ref={ukRef}
            className="relative shrink-0"
            onMouseEnter={() => {
              setCoursesMenuOpen(false);
              setUkMenuOpen(true);
            }}
            onMouseLeave={() => setUkMenuOpen(false)}
          >
            <div className="flex items-center gap-1 whitespace-nowrap">
              <Link
                to="/uk-accounting"
                aria-current={isUkActive ? 'page' : undefined}
                onClick={() => setUkMenuOpen(false)}
                className={`group relative inline-flex items-center py-1.5 text-[15.25px] xl:text-[16px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isUkActive
                    ? 'text-brand-navy font-semibold'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                <span>UK Accounting &amp; Bookkeeping</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -bottom-0.5 h-[2px] transition-all duration-300 ${
                    isUkActive ? 'w-full bg-brand-teal' : 'w-0 group-hover:w-full bg-brand-teal'
                  }`}
                />
              </Link>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={ukMenuOpen}
                aria-label="Toggle UK Accounting services menu"
                onClick={() => {
                  setCoursesMenuOpen(false);
                  setUkMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center justify-center shrink-0 p-1 rounded transition-colors cursor-pointer ${
                  isUkActive || ukMenuOpen
                    ? 'text-brand-teal'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    ukMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div
              role="menu"
              aria-label="UK Accounting Services"
              className={`absolute left-0 top-full z-50 pt-2.5 min-w-[295px] transition-[opacity,transform] duration-150 ease-out ${
                ukMenuOpen
                  ? 'opacity-100 translate-y-0 visible'
                  : 'opacity-0 -translate-y-1 invisible pointer-events-none'
              }`}
            >
              <div className="bg-brand-white border border-brand-light-grey/70 rounded-lg shadow-xl py-2 overflow-hidden">
                {UK_SERVICES.map((service) => {
                  const isItemActive = isUkActive && activeSection === service.id;
                  return (
                    <Link
                      key={service.id}
                      role="menuitem"
                      to="/uk-accounting"
                      state={{section: service.id}}
                      onClick={() => setUkMenuOpen(false)}
                      className={`block px-4 py-2.5 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                        isItemActive
                          ? 'text-brand-navy bg-brand-teal-tint font-semibold'
                          : 'text-brand-slate hover:text-brand-navy hover:bg-brand-surface'
                      }`}
                    >
                      {service.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {PRIMARY_RIGHT_LINKS.map(renderDesktopLink)}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <MagneticLink
            to="/contact-us"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </MagneticLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dropdown"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-brand-navy hover:bg-brand-surface transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        id="mobile-nav-dropdown"
        aria-hidden={!mobileOpen}
        className={`lg:hidden absolute top-full inset-x-0 bg-brand-white text-brand-navy border-b border-brand-light-grey/70 shadow-lg grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 visible'
            : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-5 sm:px-8 pt-2 pb-6 flex flex-col"
          >
            {PRIMARY_LEFT_LINKS.map(renderMobileLink)}

            {/* Mobile Courses & Training expandable */}
            <div className="border-b border-brand-light-grey/45">
              <div className="flex items-center justify-between gap-2">
                <Link
                  to="/courses"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isCoursesActive ? 'page' : undefined}
                  className={`flex-1 py-3.5 text-base font-medium transition-colors cursor-pointer ${
                    isCoursesActive
                      ? 'text-brand-navy font-semibold'
                      : 'text-brand-slate hover:text-brand-navy'
                  }`}
                >
                  Courses &amp; Training
                </Link>
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileCoursesOpen((prev) => !prev)}
                  aria-expanded={mobileCoursesOpen}
                  aria-label="Toggle Courses & Training"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-brand-slate hover:text-brand-navy hover:bg-brand-surface transition-colors cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileCoursesOpen ? 'rotate-180 text-brand-teal' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  mobileCoursesOpen
                    ? 'grid-rows-[1fr] opacity-100 pb-2'
                    : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                }`}
              >
                <div className="overflow-hidden pl-4 border-l border-brand-light-grey/70 flex flex-col">
                  {COURSES_TRAINING_MENU.map((item) => {
                    const isItemActive = isCoursesActive && activeSection === item.section;
                    return (
                      <Link
                        key={item.section}
                        to={item.to}
                        state={{section: item.section}}
                        tabIndex={mobileOpen && mobileCoursesOpen ? 0 : -1}
                        onClick={() => {
                          setMobileCoursesOpen(false);
                          setMobileOpen(false);
                        }}
                        className={`py-2 text-sm leading-snug transition-colors cursor-pointer ${
                          isItemActive
                            ? 'text-brand-navy font-semibold'
                            : 'text-brand-slate hover:text-brand-navy'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile UK Accounting expandable */}
            <div className="border-b border-brand-light-grey/45">
              <div className="flex items-center justify-between gap-2">
                <Link
                  to="/uk-accounting"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isUkActive ? 'page' : undefined}
                  className={`flex-1 py-3.5 text-base font-medium transition-colors cursor-pointer ${
                    isUkActive
                      ? 'text-brand-navy font-semibold'
                      : 'text-brand-slate hover:text-brand-navy'
                  }`}
                >
                  UK Accounting &amp; Bookkeeping
                </Link>
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileUkOpen((prev) => !prev)}
                  aria-expanded={mobileUkOpen}
                  aria-label="Toggle UK Accounting services"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md text-brand-slate hover:text-brand-navy hover:bg-brand-surface transition-colors cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileUkOpen ? 'rotate-180 text-brand-teal' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  mobileUkOpen
                    ? 'grid-rows-[1fr] opacity-100 pb-2'
                    : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                }`}
              >
                <div className="overflow-hidden pl-4 border-l border-brand-light-grey/70 flex flex-col">
                  {UK_SERVICES.map((service) => {
                    const isItemActive = isUkActive && activeSection === service.id;
                    return (
                      <Link
                        key={service.id}
                        to="/uk-accounting"
                        state={{section: service.id}}
                        tabIndex={mobileOpen && mobileUkOpen ? 0 : -1}
                        onClick={() => {
                          setMobileUkOpen(false);
                          setMobileOpen(false);
                        }}
                        className={`py-2 text-sm transition-colors cursor-pointer ${
                          isItemActive
                            ? 'text-brand-navy font-semibold'
                            : 'text-brand-slate hover:text-brand-navy'
                        }`}
                      >
                        {service.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {PRIMARY_RIGHT_LINKS.map(renderMobileLink)}

            <div className="pt-4">
              <Link
                to="/contact-us"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
