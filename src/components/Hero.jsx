import { motion } from 'framer-motion';
import { FaStar, FaTruckFast, FaUsers } from 'react-icons/fa6';

const Hero = () => {
  const trustItems = [
    { icon: FaStar, text: '4.9 Stars' },
    { icon: FaUsers, text: '484+ Happy Customers' },
    { icon: FaTruckFast, text: 'Same-Day Orders' },
  ];

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1487530811015-780c8b37f6dd?w=1600"
          alt="Floral background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/55 via-primary/35 to-dark/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(248,232,238,0.22),transparent_55%)]" />
      </div>

      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pt-20 text-center text-white sm:px-8"
      >
        <p className="mb-5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-secondary backdrop-blur-md">
          Luxury flowers in Accra
        </p>
        <h1 className="max-w-4xl font-playfair text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
          Turning Flowers Into Unforgettable Memories
        </h1>
        <p className="mt-6 max-w-2xl text-base font-light leading-8 text-white/90 sm:text-xl">
          Premium floral designs for life's most meaningful moments - delivered with passion, speed, and perfection.
        </p>
        <div className="mt-9 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-xl shadow-primary/30 transition-all hover:-translate-y-1 hover:bg-primary/90"
          >
            Order Your Bouquet
          </a>
          <a
            href="#services"
            className="rounded-full border border-white/70 px-8 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-white/15"
          >
            See Our Work
          </a>
        </div>

        <div className="mt-10 flex flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md sm:flex-row">
          {trustItems.map((item, index) => (
            <div
              key={item.text}
              className={`flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold ${
                index !== trustItems.length - 1 ? 'border-b border-white/15 sm:border-b-0 sm:border-r' : ''
              }`}
            >
              <item.icon className="text-accent" />
              {item.text}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
