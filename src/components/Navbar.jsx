import { useState, useEffect } from 'react';
import { Menu, X, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
      const [isScrolled, setIsScrolled] = useState(false);
      const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

      useEffect(() => {
            const handleScroll = () => {
                  setIsScrolled(window.scrollY > 50);
            };
            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      return (
            <nav
                  className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
                        }`}
            >
                  <div className="container mx-auto px-6 flex justify-between items-center">
                        {/* Logo */}
                        <div className="text-2xl font-bold font-display bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                              IGREJA NOVA
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
                              <a href="#" className="hover:text-white transition-colors">INÍCIO</a>
                              <a href="#" className="hover:text-white transition-colors">SOBRE</a>
                              <a href="#" className="hover:text-white transition-colors">EVENTOS</a>
                              <a href="#" className="hover:text-white transition-colors">MINISTÉRIOS</a>
                              <a href="#" className="hover:text-white transition-colors">CONTATO</a>
                        </div>

                        {/* CTA Button */}
                        <div className="hidden md:block">
                              <button className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20">
                                    <Play size={16} fill="currentColor" />
                                    AO VIVO
                              </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                              className="md:hidden text-white"
                              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                  </div>

                  {/* Mobile Menu Overlay */}
                  <AnimatePresence>
                        {isMobileMenuOpen && (
                              <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-t border-white/10 p-6 md:hidden flex flex-col gap-4 items-center"
                              >
                                    <a href="#" className="text-lg font-medium hover:text-orange-500">INÍCIO</a>
                                    <a href="#" className="text-lg font-medium hover:text-orange-500">SOBRE</a>
                                    <a href="#" className="text-lg font-medium hover:text-orange-500">EVENTOS</a>
                                    <a href="#" className="text-lg font-medium hover:text-orange-500">MINISTÉRIOS</a>
                                    <a href="#" className="text-lg font-medium hover:text-orange-500">CONTATO</a>
                                    <button className="mt-4 flex items-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-8 py-3 rounded-full font-bold">
                                          AO VIVO
                                    </button>
                              </motion.div>
                        )}
                  </AnimatePresence>
            </nav>
      );
};

export default Navbar;
