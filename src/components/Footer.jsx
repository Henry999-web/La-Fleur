import { FaClock, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Footer = () => {
  const links = ['Home', 'Services', 'About', 'Reviews', 'Contact'];

  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="font-playfair text-3xl font-bold text-primary">La Fleur</a>
            <p className="mt-4 max-w-sm leading-7 text-white/70">
              Luxury floral designs for life's most meaningful moments.
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-bold text-white">Quick Links</h3>
            <nav className="grid gap-3">
              {links.map((link) => {
                const sectionId = link === 'Reviews' ? 'testimonials' : link.toLowerCase();

                return (
                  <a key={link} href={`#${sectionId}`} className="text-white/70 transition-colors hover:text-primary">
                    {link}
                  </a>
                );
              })}
            </nav>
          </div>

          <div>
            <h3 className="mb-5 font-bold text-white">Contact Details</h3>
            <div className="space-y-4 text-white/70">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-accent" />
                <span>18 Westland Blvd, Accra, Ghana</span>
              </div>
              <div className="flex items-start gap-3">
                <FaPhone className="mt-1 text-accent" />
                <span>+233 54 249 6318</span>
              </div>
              <div className="flex items-start gap-3">
                <FaClock className="mt-1 text-accent" />
                <span>Mon-Sat, 8am-7pm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          © 2025 La Fleur Floral Boutique. All rights reserved. | Designed with 🌸
        </div>
      </div>
    </footer>
  );
};

export default Footer;
