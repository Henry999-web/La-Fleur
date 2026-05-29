import { motion } from 'framer-motion';
import { FaBaby, FaBirthdayCake, FaBoxOpen, FaGem, FaGift, FaHeart } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: FaGem,
      title: "Wedding Floral Design",
      description: "Bridal bouquets, centerpieces and altar arrangements crafted for your perfect day."
    },
    {
      icon: FaBirthdayCake,
      title: "Birthday Bouquets",
      description: "Custom arrangements to make that special person feel truly celebrated."
    },
    {
      icon: FaBaby,
      title: "Baby Shower Arrangements",
      description: "Soft, beautiful floral setups to welcome precious new arrivals."
    },
    {
      icon: FaHeart,
      title: "Romantic Gestures",
      description: "Roses, surprise bouquets and anniversary flowers to express what words cannot."
    },
    {
      icon: FaGift,
      title: "Gift Add-ons",
      description: "Balloons, note cards and gift packaging to complete your perfect gift."
    },
    {
      icon: FaBoxOpen,
      title: "Same-Day Orders",
      description: "Last-minute? No problem. Fast delivery with zero compromise on quality."
    }
  ];

  return (
    <section id="services" className="bg-white py-24">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">Signature Services</p>
          <h2 className="font-playfair text-4xl font-bold text-dark sm:text-5xl">
            What We Create For You
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ y: 26, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group rounded-2xl border border-primary/10 bg-cream p-7 shadow-lg shadow-primary/5 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <service.icon className="text-2xl" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-dark">{service.title}</h3>
              <p className="mt-4 leading-7 text-gray-700">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
