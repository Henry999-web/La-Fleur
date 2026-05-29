import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const links = ['Home', 'Services', 'About', 'Reviews', 'Contact'];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 shadow-lg shadow-primary/5 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <a href="#home" className="font-playfair text-3xl font-bold text-primary">
            La Fleur
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => {
              const sectionId = link === 'Reviews' ? 'testimonials' : link.toLowerCase();

              return (
                <a
                  key={link}
                  href={`#${sectionId}`}
                  className={`text-sm font-semibold transition-colors ${
                    isScrolled ? 'text-dark hover:text-primary' : 'text-white hover:text-secondary'
                  }`}
                >
                  {link}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:inline-flex"
            >
              Order Now
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors md:hidden ${
                isScrolled ? 'bg-secondary text-dark' : 'bg-white/15 text-white backdrop-blur-md'
              }`}
              aria-label={isMobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            >
              {isMobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-primary/10 bg-white/95 px-4 py-5 shadow-xl shadow-primary/10 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => {
              const sectionId = link === 'Reviews' ? 'testimonials' : link.toLowerCase();

              return (
                <a
                  key={link}
                  href={`#${sectionId}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-dark transition-colors hover:bg-secondary hover:text-primary"
                >
                  {link}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-primary/25"
            >
              Order Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
