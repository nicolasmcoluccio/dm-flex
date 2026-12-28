import React from 'react';
import { CheckCircle2, LineChart, MapPin, Truck, Users } from 'lucide-react';

const areas = [
  {
    title: 'Core Logístico',
    subtitle: 'La calle, resuelta',
    description:
      'Gente con experiencia real en gestión de repartos, que conoce cada ruta y cada desafío de la calle para que tus paquetes lleguen a tiempo.',
    points: ['Gestión de flota', 'Resolución en el momento'],
    icon: Truck,
    iconBg: 'bg-orange-600',
    accent: 'text-orange-400',
  },
  {
    title: 'E-commerce y Estrategia',
    subtitle: 'Visión de negocio',
    description:
      'Profesionales en administración y comercio electrónico que entienden cómo vendés y optimizan los procesos para acompañar tu crecimiento.',
    points: ['Optimización digital', 'Procesos más simples'],
    icon: LineChart,
    iconBg: 'bg-blue-600',
    accent: 'text-blue-400',
  },
  {
    title: 'Experiencia del Cliente',
    subtitle: 'Cada entrega cuenta',
    description:
      'Especialistas en diseño de experiencia que cuidan cada detalle, para que quien te compra reciba un servicio impecable.',
    points: ['Seguimiento cercano', 'Atención personalizada'],
    icon: Users,
    iconBg: 'bg-orange-600',
    accent: 'text-orange-400',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-orange-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">Nuestra esencia</span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            ¿Quiénes somos?
          </h2>
          <div className="w-16 h-1.5 bg-orange-500 rounded-full mb-8"></div>
          <p className="text-xl md:text-3xl text-slate-500 font-light leading-snug max-w-4xl">
            Un equipo de profesionales capacitados que une la <span className="text-slate-900 font-bold">logística real</span> de la calle con la <span className="text-orange-600 font-bold">visión digital</span> del e-commerce.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {areas.map(({ title, subtitle, description, points, icon: Icon, iconBg, accent }) => (
            <div
              key={title}
              className="flex flex-col bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-3xl border border-slate-700/50 shadow-xl transition-transform duration-300 hover:-translate-y-1"
            >
              <div className={`${iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <Icon className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold mb-1 tracking-tight">{title}</h3>
              <p className={`${accent} font-bold tracking-widest uppercase text-xs mb-5`}>{subtitle}</p>
              <p className="text-slate-300 leading-relaxed">{description}</p>
              <ul className="mt-auto pt-6 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-slate-300 text-sm">
                    <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${accent}`} aria-hidden="true" /> {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-6 bg-slate-50 p-8 rounded-2xl border border-slate-100">
          <div className="w-12 h-12 flex-shrink-0 rounded-full bg-orange-500 flex items-center justify-center text-white">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-lg text-slate-700 font-medium text-center md:text-left">
            Nacimos en <span className="text-orange-600 font-bold">Zona Sur</span>. Entendemos tu negocio porque lo vivimos desde adentro.
          </p>
        </div>
      </div>
    </section>
  );
}
