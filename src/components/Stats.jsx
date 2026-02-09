import { motion } from 'framer-motion';
import { MapPin, Users, Globe, Building } from 'lucide-react';

const Stats = () => {
      const stats = [
            { icon: <Building size={32} />, value: "1.600+", label: "Igrejas Plantadas" },
            { icon: <Users size={32} />, value: "500K+", label: "Membros Ativos" },
            { icon: <Globe size={32} />, value: "24", label: "Países Alcançados" },
            { icon: <MapPin size={32} />, value: "150", label: "Cidades Impactadas" },
      ];

      return (
            <section className="py-20 bg-gradient-to-b from-black to-brand-dark relative overflow-hidden">
                  {/* Background Map Placeholder (SVG) */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                        <svg width="800" height="400" viewBox="0 0 800 400" fill="white" xmlns="http://www.w3.org/2000/svg">
                              <path d="M100,200 Q200,100 400,200 T700,200" stroke="white" strokeWidth="2" fill="none" />
                              {/* Abstract shapes representing continents */}
                              <circle cx="200" cy="150" r="50" fill="currentColor" />
                              <circle cx="500" cy="200" r="70" fill="currentColor" />
                              <circle cx="650" cy="100" r="40" fill="currentColor" />
                        </svg>
                  </div>

                  <div className="container mx-auto px-6 relative z-10">
                        <motion.div
                              initial={{ opacity: 0, y: 50 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8 }}
                              className="text-center mb-16"
                        >
                              <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                                    SOMOS MAIS DE <span className="text-brand-orange">1600 IGREJAS</span>
                              </h2>
                              <p className="text-gray-400 max-w-2xl mx-auto">
                                    Levando a mensagem do Evangelho a todos os cantos do mundo. Uma família global unida pelo mesmo propósito.
                              </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                              {stats.map((stat, index) => (
                                    <motion.div
                                          key={index}
                                          initial={{ opacity: 0, scale: 0.8 }}
                                          whileInView={{ opacity: 1, scale: 1 }}
                                          viewport={{ once: true }}
                                          transition={{ delay: index * 0.1, duration: 0.5 }}
                                          className="bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 transition-colors backdrop-blur-sm group"
                                    >
                                          <div className="text-brand-purple mb-4 flex justify-center group-hover:scale-110 transition-transform">{stat.icon}</div>
                                          <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                                          <div className="text-sm text-gray-400 uppercase tracking-widest">{stat.label}</div>
                                    </motion.div>
                              ))}
                        </div>

                        {/* World Map CTA */}
                        <div className="mt-20 text-center">
                              <button className="bg-brand-purple hover:bg-brand-purple/80 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-brand-purple/20">
                                    VER NO MAPA
                              </button>
                        </div>
                  </div>
            </section>
      );
};

export default Stats;
