import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/233542496318"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-50"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 180 }}
      aria-label="Chat with us on WhatsApp"
    >
      <motion.button
        type="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ boxShadow: ['0 0 0 0 rgba(34,197,94,0.45)', '0 0 0 18px rgba(34,197,94,0)'] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/30 transition-all duration-300"
      >
        <FaWhatsapp className="text-2xl" />
        <span
          className="pointer-events-none absolute bottom-full right-0 mb-3 whitespace-nowrap rounded-full bg-dark px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
        >
          Chat with us on WhatsApp
        </span>
      </motion.button>
    </motion.a>
  );
};

export default WhatsAppButton;
