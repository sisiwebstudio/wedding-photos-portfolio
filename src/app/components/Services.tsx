import { motion } from "motion/react";
import { Camera, Heart, Image, Sparkles } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Full Day Coverage",
    description: "From getting ready to the last dance, I'll be there to capture every precious moment of your wedding day.",
    price: "Starting at $4,500"
  },
  {
    icon: Camera,
    title: "Engagement Sessions",
    description: "A relaxed photo session to celebrate your engagement and get comfortable in front of the camera.",
    price: "Starting at $750"
  },
  {
    icon: Image,
    title: "Albums & Prints",
    description: "Heirloom quality albums and fine art prints to treasure your memories for generations to come.",
    price: "Custom pricing"
  },
  {
    icon: Sparkles,
    title: "Destination Weddings",
    description: "I love to travel! Let me join you for your destination wedding anywhere in the world.",
    price: "Custom packages"
  }
];

export function Services() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Services
          </h2>
          <div className="w-20 h-px bg-gray-300 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Tailored packages designed to perfectly capture your unique love story
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 hover:shadow-lg transition-shadow duration-300 border border-gray-100"
            >
              <div className="inline-block p-4 bg-neutral-50 rounded-full mb-6">
                <service.icon className="w-8 h-8 text-gray-700" />
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                {service.description}
              </p>
              <p className="text-sm uppercase tracking-wider text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {service.price}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
