import React from 'react';
import { Package, Truck, Calendar, CheckCircle2, ShoppingBag } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Envíos Mercado Flex",
      description: "Entregas en el día para tus ventas de Mercado Libre. Cumplimos con los estándares de la plataforma.",
      icon: <ShoppingBag className="w-8 h-8 text-orange-500" />
    },
    {
      title: "Envíos Particulares",
      description: "Logística dedicada para tu e-commerce o PyME fuera de plataformas. Tarifas competitivas.",
      icon: <Truck className="w-8 h-8 text-orange-500" />
    },
    {
      title: "Lunes a Sábado",
      description: "Operamos 6 días a la semana para garantizar que tus ventas no se detengan.",
      icon: <Calendar className="w-8 h-8 text-orange-500" />
    },
    {
      title: "Sin Mínimo de Paquetes",
      description: "Ya sea que envíes 1 o 100 paquetes, te brindamos la misma calidad de atención.",
      icon: <Package className="w-8 h-8 text-orange-500" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">¿Qué hacemos?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Nos adaptamos a las necesidades de tu negocio con soluciones flexibles y directas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100">
              <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-900 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
             <h3 className="text-2xl md:text-3xl font-bold mb-4">Cobertura ampliada</h3>
             <p className="text-blue-100 text-lg mb-6">Llegamos a todos los cordones de GBA y CABA.</p>
             <div className="flex justify-center items-center gap-2 text-orange-400 font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Servicio garantizado</span>
             </div>
          </div>
          {/* Abstract pattern */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-800 rounded-full opacity-50 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-orange-600 rounded-full opacity-20 blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Services;