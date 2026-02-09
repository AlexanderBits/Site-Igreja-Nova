import { MapPin } from 'lucide-react';

const Map = () => {
      return (
            <section className="py-20 bg-black relative">
                  <div className="container mx-auto px-6 mb-12 text-center">
                        <h2 className="text-4xl font-bold font-display mb-4">
                              NOSSA <span className="text-brand-purple">LOCALIZAÇÃO</span>
                        </h2>
                        <p className="text-gray-400">Venha nos visitar e participar de um de nossos cultos.</p>
                  </div>

                  <div className="w-full h-[500px] relative filter grayscale invert contrast-125">
                        <iframe
                              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197586021297!2d-46.65219358502206!3d-23.561348384682855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1sen!2sbr!4v1620000000000!5m2!1sen!2sbr"
                              width="100%"
                              height="100%"
                              border="0"
                              allowFullScreen=""
                              loading="lazy"
                              className="outline-none"
                        ></iframe>

                        {/* Overlay Card */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-md p-8 rounded-2xl border border-white/10 text-center filter-none">
                              <MapPin size={48} className="text-brand-orange mx-auto mb-4" />
                              <h3 className="text-2xl font-bold text-white mb-2">Sede Global</h3>
                              <p className="text-gray-400">Av. Paulista, 1000 - São Paulo</p>
                              <button className="mt-6 bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors">
                                    Como Chegar
                              </button>
                        </div>
                  </div>
            </section>
      );
};

export default Map;
