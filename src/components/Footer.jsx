import { Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
      return (
            <footer className="bg-black text-gray-400 pt-20 pb-10 border-t border-white/10">
                  <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                              {/* Brand */}
                              <div>
                                    <div className="text-2xl font-bold font-display text-white mb-6">IGREJA NOVA</div>
                                    <p className="mb-6">
                                          Uma igreja relevante, vibrante e apaixonada por pessoas. Junte-se a nós e faça parte desta família.
                                    </p>
                                    <div className="flex gap-4">
                                          <a href="#" className="hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
                                          <a href="#" className="hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
                                          <a href="#" className="hover:text-brand-orange transition-colors"><Youtube size={20} /></a>
                                          <a href="#" className="hover:text-brand-orange transition-colors"><Twitter size={20} /></a>
                                    </div>
                              </div>

                              {/* Links */}
                              <div>
                                    <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
                                    <ul className="space-y-4">
                                          <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                                          <li><a href="#" className="hover:text-white transition-colors">Ministérios</a></li>
                                          <li><a href="#" className="hover:text-white transition-colors">Eventos</a></li>
                                          <li><a href="#" className="hover:text-white transition-colors">Células</a></li>
                                          <li><a href="#" className="hover:text-white transition-colors">Contribua</a></li>
                                    </ul>
                              </div>

                              {/* Contact */}
                              <div>
                                    <h4 className="text-white font-bold mb-6">Contato</h4>
                                    <ul className="space-y-4">
                                          <li className="flex items-start gap-3">
                                                <MapPin size={20} className="text-brand-orange shrink-0" />
                                                <span>Rua da Fé, 123 - Centro<br />São Paulo - SP</span>
                                          </li>
                                          <li className="flex items-center gap-3">
                                                <Phone size={20} className="text-brand-orange shrink-0" />
                                                <span>(11) 99999-9999</span>
                                          </li>
                                          <li className="flex items-center gap-3">
                                                <Mail size={20} className="text-brand-orange shrink-0" />
                                                <span>contato@igrejanova.com</span>
                                          </li>
                                    </ul>
                              </div>

                              {/* Newsletter */}
                              <div>
                                    <h4 className="text-white font-bold mb-6">Inscreva-se</h4>
                                    <p className="mb-4">Receba novidades e devocionais no seu e-mail.</p>
                                    <form className="flex flex-col gap-3">
                                          <input
                                                type="email"
                                                placeholder="Seu melhor e-mail"
                                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors text-white"
                                          />
                                          <button className="bg-gradient-to-r from-brand-orange to-brand-purple text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
                                                INSCREVER
                                          </button>
                                    </form>
                              </div>
                        </div>

                        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                              <p>&copy; 2024 Igreja Nova. Todos os direitos reservados.</p>
                              <div className="flex gap-6 mt-4 md:mt-0">
                                    <a href="#" className="hover:text-white">Privacidade</a>
                                    <a href="#" className="hover:text-white">Termos</a>
                              </div>
                        </div>
                  </div>
            </footer>
      );
};

export default Footer;
