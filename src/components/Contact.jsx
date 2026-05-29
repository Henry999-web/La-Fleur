import { motion } from 'framer-motion';
import { FaClock, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="bg-cream py-24">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 className="font-playfair text-4xl font-bold leading-tight text-dark sm:text-5xl">
            Ready to Order? Let's Create Something Beautiful
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ x: -24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl bg-white p-6 shadow-xl shadow-primary/5 sm:p-8"
          >
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold text-dark">Full Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  className="w-full rounded-xl border border-primary/10 bg-cream px-4 py-3 text-dark outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-bold text-dark">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  required
                  className="w-full rounded-xl border border-primary/10 bg-cream px-4 py-3 text-dark outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div>
                <label htmlFor="occasion" className="mb-2 block text-sm font-bold text-dark">Occasion</label>
                <select
                  id="occasion"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-primary/10 bg-cream px-4 py-3 text-dark outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
                >
                  <option value="" disabled>Select Occasion</option>
                  <option value="wedding">Wedding</option>
                  <option value="birthday">Birthday</option>
                  <option value="baby_shower">Baby Shower</option>
                  <option value="romance">Romance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-bold text-dark">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  required
                  className="w-full resize-none rounded-xl border border-primary/10 bg-cream px-4 py-3 text-dark outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-6 py-4 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Send My Order Request
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ x: 24, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-2xl bg-dark p-8 text-white shadow-xl shadow-primary/10">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="mt-1 h-5 w-5 text-accent" />
                  <div>
                    <p className="font-bold">18 Westland Blvd</p>
                    <p className="mt-1 text-white/70">Accra, Ghana</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaPhone className="mt-1 h-5 w-5 text-accent" />
                  <div>
                    <p className="font-bold">+233 54 249 6318</p>
                    <p className="mt-1 text-white/70">Call us anytime</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaClock className="mt-1 h-5 w-5 text-accent" />
                  <div>
                    <p className="font-bold">Open: Mon-Sat, 8am-7pm</p>
                    <p className="mt-1 text-white/70">Same-day orders available</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-xl shadow-primary/10">
              <iframe
                title="La Fleur Floral Boutique location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.881634124136!2d-0.20463682468850783!3d5.603716895533513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf2551b1c6b3a9b%3A0x6d1d4f5b8b5a1c34!2s18%20Westland%20Blvd%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1620000000000"
                className="h-[320px] w-full border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
