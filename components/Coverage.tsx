import React from 'react';
import { MapPin, Clock, Truck, Sun } from 'lucide-react';

const Coverage: React.FC = () => {
  const zones = [
    "CABA (Capital Federal)",
    "Zona Sur",
    "Zona Oeste",
    "Zona Norte",
    "Zárate",
    "La Plata"
  ];

  return (
    <section id="coverage" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left: Coverage List */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Dónde Operamos</h2>
            <p className="text-lg text-slate-600 mb-8">
              Ofrecemos una <span className="font-bold text-orange-600">cobertura completa</span> para asegurar que tus productos lleguen a donde están tus clientes.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {zones.map((zone, index) => (
                <div key={index} className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <MapPin className="text-orange-500 w-5 h-5 mr-3" />
                  <span className="font-medium text-slate-800">{zone}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-4 border-l-4 border-orange-500 bg-orange-50">
              <p className="italic text-slate-700">
                "Entregas coordinadas y eficientes para potenciar tu reputación."
              </p>
            </div>
          </div>

          {/* Right: Advice Card (The "Tape" Card from PDF) */}
          <div className="lg:w-1/2">
            <div className="relative bg-white border border-slate-200 shadow-2xl rounded-sm p-8 transform rotate-1 hover:rotate-0 transition-transform duration-300 max-w-md mx-auto">
              {/* Tape effect */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-slate-200/80 rotate-1 shadow-sm backdrop-blur-sm"></div>
              
              <h3 className="text-2xl font-bold text-orange-600 mb-6 border-b pb-2">Consejo Logístico</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full mr-4 mt-1">
                    <Clock className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Corte de ventas: 11:00 hs</span>
                    <span className="text-sm text-slate-500">Para despachar en el día.</span>
                  </div>
                </li>
                
                <li className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-4 mt-1">
                    <Truck className="w-5 h-5 text-blue-900" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Retiros luego del mediodía</span>
                    <span className="text-sm text-slate-500">Pasamos por tu domicilio/depósito.</span>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="bg-orange-100 p-2 rounded-full mr-4 mt-1">
                    <Sun className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Entregas durante el día</span>
                    <span className="text-sm text-slate-500">Tus clientes reciben su compra hoy.</span>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="bg-slate-100 p-2 rounded-full mr-4 mt-1">
                    <Clock className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Post-Corte</span>
                    <span className="text-sm text-slate-500">Ventas luego de las 11:00hs se entregan al día siguiente.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;