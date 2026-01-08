import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div id="home" className="relative bg-slate-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="lg:w-2/3">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold tracking-wide uppercase mb-6">
            Soluciones logísticas eficientes
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Hacemos llegar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              tu venta
            </span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 max-w-2xl leading-relaxed">
            Especialistas en envíos Mercado Flex y particulares para PyMEs y e-commerce. 
            Operamos en Zona Sur, CABA y más.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-orange-600 hover:bg-orange-700 md:text-lg transition-transform hover:-translate-y-1 shadow-lg shadow-orange-600/30 cursor-pointer"
            >
              Cotizar Envío
              <ChevronRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="#services"
              onClick={(e) => handleScroll(e, '#services')}
              className="inline-flex items-center justify-center px-8 py-4 border border-slate-600 text-base font-medium rounded-lg text-slate-200 hover:bg-slate-800 md:text-lg transition-colors cursor-pointer"
            >
              Nuestros Servicios
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;