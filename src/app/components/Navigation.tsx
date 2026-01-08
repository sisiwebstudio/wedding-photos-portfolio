import { useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
              Olivia Rose
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex gap-8"
          >
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contact
            </button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-[72px] left-0 right-0 bg-white shadow-lg z-40 md:hidden"
        >
          <div className="flex flex-col p-6 gap-4">
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors text-left"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors text-left"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors text-left"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors text-left"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm uppercase tracking-wider hover:text-gray-600 transition-colors text-left"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contact
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}
