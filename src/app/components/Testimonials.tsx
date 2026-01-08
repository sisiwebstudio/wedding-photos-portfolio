import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "Olivia captured our wedding day with such grace and artistry. Every photo tells a story and brings back all the emotions we felt. We couldn't be happier!",
    name: "Sarah & Michael",
    wedding: "Napa Valley, 2025"
  },
  {
    text: "From our engagement shoot to our wedding day, Olivia made us feel so comfortable. The photos are absolutely stunning - true works of art that we'll treasure forever.",
    name: "Jessica & David",
    wedding: "Big Sur, 2024"
  },
  {
    text: "We flew Olivia to Italy for our destination wedding and it was the best decision we made. Her eye for detail and ability to capture candid moments is unmatched.",
    name: "Emma & James",
    wedding: "Tuscany, 2024"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 px-4 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Kind Words
          </h2>
          <div className="w-20 h-px bg-gray-300 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 shadow-md"
            >
              <Quote className="w-10 h-10 text-gray-300 mb-6" />
              <p className="text-lg text-gray-700 mb-8 italic leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-200 pt-6">
                <p className="font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                  {testimonial.wedding}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
