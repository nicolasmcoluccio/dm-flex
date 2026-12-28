import React from 'react';
import { Truck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-600 pt-10 pb-24 md:pb-10 border-t-4 border-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="bg-orange-500 p-1.5 rounded-lg">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-900">DM <span className="text-orange-500">FLEX</span></span>
          </div>
          
          <div className="text-sm text-center md:text-right md:pr-16 2xl:pr-0">
            <p>&copy; {new Date().getFullYear()} DM FLEX Argentina. Todos los derechos reservados.</p>
            <p className="mt-1">Soluciones Logísticas Eficientes.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;