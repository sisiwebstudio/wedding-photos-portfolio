import { motion } from "motion/react";

export function About() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1730476513367-16fe58a8a653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY3ODcxMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Wedding couple"
            className="w-full h-[600px] object-cover shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-5xl md:text-6xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            About Me
          </h2>
          <div className="w-20 h-px bg-gray-300"></div>
          
          <p className="text-lg leading-relaxed text-gray-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Hello, I'm Olivia. For over a decade, I've had the privilege of documenting 
            love stories across the world. My approach combines the artistry of fine art 
            photography with the authenticity of photojournalism.
          </p>
          
          <p className="text-lg leading-relaxed text-gray-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            I believe that every wedding tells a unique story, and my passion lies in 
            capturing the intimate, fleeting moments that make your day truly yours. 
            From the quiet tears during vows to the joyous laughter on the dance floor, 
            I'm there to preserve it all with elegance and emotion.
          </p>

          <p className="text-lg leading-relaxed text-gray-700" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Based in California but available worldwide, I would be honored to be part 
            of your special day.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
