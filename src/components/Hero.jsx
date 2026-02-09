import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
      return (
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white pt-20">
                  {/* Background Gradients */}
                  <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-purple/30 rounded-full blur-[120px] animate-pulse" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-orange/20 rounded-full blur-[120px] animate-pulse delay-1000" />
                  </div>

                  <div className="container mx-auto px-6 relative z-10 text-center">
                        <motion.div
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.8 }}
                        >
                              <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium tracking-wider mb-6">
                                    BEM-VINDO À IGREJA NOVA
                              </span>

                              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-display tracking-tight leading-tight mb-6">
                                    <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                                          VIVENDO O
                                    </span>
                                    <br />
                                    <span className="bg-gradient-to-r from-brand-orange to-brand-purple bg-clip-text text-transparent">
                                          EXTRAORDINÁRIO
                                    </span>
                              </h1>

                              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                                    Uma comunidade apaixonada por Jesus, comprometida com o Reino e pronta para transformar o mundo. Junte-se a nós nesta jornada de fé.
                              </p>

                              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                                    <button className="group bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-brand-orange/20 flex items-center gap-2">
                                          Junte-se Agora
                                          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </button>

                                    <button className="group bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3 backdrop-blur-sm">
                                          <PlayCircle className="text-brand-purple" />
                                          Assistir Culto
                                    </button>
                              </div>
                        </motion.div>

                        {/* Floating Cards / Elements */}
                        <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 1, duration: 1 }}
                              className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto opacity-80"
                        >
                              {[
                                    { label: "Membros", value: "1.5K+" },
                                    { label: "Igrejas", value: "12" },
                                    { label: "Células", value: "150+" },
                                    { label: "Conversões", value: "500+" }
                              ].map((stat, index) => (
                                    <div key={index} className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
                                          <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                                          <div className="text-xs text-gray-400 uppercase tracking-widest">{stat.label}</div>
                                    </div>
                              ))}
                        </motion.div>
                  </div>
            </section>
      );
};

export default Hero;
