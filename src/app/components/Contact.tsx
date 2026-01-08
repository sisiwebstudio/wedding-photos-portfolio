import { motion } from "motion/react";
import { Mail, Instagram, Facebook } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Let's Connect
          </h2>
          <div className="w-20 h-px bg-gray-300 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            I would love to hear about your wedding plans and how I can be part of your special day.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-neutral-50 p-12 shadow-lg"
        >
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-wider mb-2 text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="Jane Doe"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider mb-2 text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Partner's Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="John Smith"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm uppercase tracking-wider mb-2 text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="hello@example.com"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-wider mb-2 text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Wedding Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider mb-2 text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Location
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="Napa Valley, CA"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm uppercase tracking-wider mb-2 text-gray-700" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Tell Me About Your Vision
              </label>
              <textarea
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors resize-none"
                placeholder="Share your story, vision, and what drew you to my work..."
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-4 px-8 uppercase tracking-widest hover:bg-gray-700 transition-colors"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}
            >
              Send Inquiry
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Or reach out directly
          </p>
          <div className="flex justify-center items-center gap-8">
            <a href="mailto:hello@oliviarose.com" className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
              <Mail className="w-5 h-5" />
              <span style={{ fontFamily: 'Montserrat, sans-serif' }}>hello@oliviarose.com</span>
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
