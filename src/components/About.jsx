import { motion } from 'framer-motion';
import { FaRocket, FaSeedling, FaStar } from 'react-icons/fa6';

const About = () => {
  const stats = [
    { icon: FaSeedling, value: '500+ Orders', label: 'Delivered' },
    { icon: FaStar, value: '4.9 Rating', label: 'Customer Satisfaction' },
    { icon: FaRocket, value: 'Same-Day Delivery', label: 'Available' },
  ];

  return (
    <section id="about" className="bg-cream py-24">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"
      >
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-accent/40" />
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
            alt="Florist at work"
            className="relative h-[480px] w-full rounded-[2rem] object-cover shadow-2xl shadow-primary/10"
          />
          <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-primary shadow-lg shadow-primary/10">
            Est. in Accra, Ghana 🌸
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">Our Story</p>
          <h2 className="font-playfair text-4xl font-bold leading-tight text-dark sm:text-5xl">
            We Design With Heart
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-700">
            At La Fleur Floral Boutique, we believe every flower tells a story. From intimate birthday surprises
            to grand wedding arrangements, we craft each bouquet with love, creativity, and attention to every detail.
            Based in Accra, Ghana, we have built a reputation for fast delivery, flawless execution, and arrangements
            that go beyond what you imagined.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="rounded-2xl border border-primary/10 bg-white p-5 shadow-lg shadow-primary/5">
                <stat.icon className="mb-4 text-2xl text-primary" />
                <p className="font-bold text-dark">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
            </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
