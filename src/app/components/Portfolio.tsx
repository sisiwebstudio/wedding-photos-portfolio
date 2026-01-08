import { motion } from "motion/react";

const portfolioImages = [
  {
    url: "https://images.unsplash.com/photo-1677768061409-3d4fbd0250d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwZmxvd2Vyc3xlbnwxfHx8fDE3Njc4MDcwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Reception Details"
  },
  {
    url: "https://images.unsplash.com/photo-1522142033000-098287950f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGJvdXF1ZXR8ZW58MXx8fHwxNzY3ODcxMjAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Bridal Bouquet"
  },
  {
    url: "https://images.unsplash.com/photo-1599081753523-a20f731f42c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZGV0YWlscyUyMHJpbmdzfGVufDF8fHx8MTc2Nzg3MTIwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "The Rings"
  },
  {
    url: "https://images.unsplash.com/photo-1612883809638-9314edb33efb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwb3V0ZG9vciUyMG5hdHVyZXxlbnwxfHx8fDE3Njc4NzEyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Outdoor Ceremony"
  },
  {
    url: "https://images.unsplash.com/photo-1765614766650-43c8625ae745?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBlbGVnYW50fGVufDF8fHx8MTc2Nzc4NDk2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Sacred Moments"
  },
  {
    url: "https://images.unsplash.com/photo-1730476513367-16fe58a8a653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY3ODcxMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Love Portrait"
  }
];

export function Portfolio() {
  return (
    <section className="py-24 px-4 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Portfolio
          </h2>
          <div className="w-20 h-px bg-gray-300 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            A collection of cherished moments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden aspect-[4/5] cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                <p 
                  className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {image.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
