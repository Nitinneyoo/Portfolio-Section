import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Get In Touch</h2>
          <p className="text-gray-400">Let's build something amazing together.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.a
            href="mailto:nitinsinghji12@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center p-6 rounded-xl bg-surface border border-white/10 hover:border-primary/50 hover:bg-white/5 hover:shadow-xl hover:shadow-primary/10 transition-all group"
          >
            <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
              <Mail size={24} />
            </div>
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-sm text-gray-400">nitinsinghji12@gmail.com</p>
          </motion.a>

          <motion.a
            href="tel:+917000080870"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center p-6 rounded-xl bg-surface border border-white/10 hover:border-primary/50 hover:bg-white/5 hover:shadow-xl hover:shadow-primary/10 transition-all group"
          >
            <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
              <Phone size={24} />
            </div>
            <h3 className="font-semibold mb-1">Phone</h3>
            <p className="text-sm text-gray-400">+91 7000080870</p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center p-6 rounded-xl bg-surface border border-white/10 hover:border-primary/50 hover:bg-white/5 hover:shadow-xl hover:shadow-primary/10 transition-all group"
          >
            <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <h3 className="font-semibold mb-1">Location</h3>
            <p className="text-sm text-gray-400">Bengaluru, India</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
