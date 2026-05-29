import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa6';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "I ordered flowers very last minute and they still came through perfectly. They were so fast, super professional and just got everything right. My friend loved her roses.",
      name: "Sarah K.",
      rating: 5
    },
    {
      id: 2,
      text: "El Floral absolutely came through for me! They had the bouquet ready before my suggested pickup time. Everything from the flowers to the add-ons like balloons and the note card was done to perfection. 10/10 would recommend! 🌸✨",
      name: "James T.",
      rating: 5
    },
    {
      id: 3,
      text: "Excellent service and professionalism. The bouquet was perfectly done, and the flowers smelled really great. I don't regret using their services at all. Recommend 100%.",
      name: "Aisha M.",
      rating: 5
    },
    {
      id: 4,
      text: "Very amazing establishment — flowers and arrangements come just as advertised and even better than what you see. El Floral has never disappointed. Flowers also last a long time if you take care of them.",
      name: "David L.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="bg-secondary py-24">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">Reviews</p>
          <h2 className="font-playfair text-4xl font-bold text-dark sm:text-5xl">
            What Our Customers Are Saying
          </h2>
          <p className="mt-5 text-lg text-gray-700">
            Rated 4.9/5 by 484+ customers on Google
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial={{ y: 26, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: testimonial.id * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl bg-white p-7 shadow-xl shadow-primary/5"
            >
              <FaQuoteLeft className="mb-5 text-2xl text-primary/40" />
              <p className="text-lg leading-8 text-gray-700">"{testimonial.text}"</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-1 text-accent">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} className="h-4 w-4" />
                  ))}
                </div>
                <span className="font-bold text-dark">{testimonial.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
