
import React from 'react';
import { Users, Map, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import matiImg from '../mati.png';
import desireeImg from '../desiree.png';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Matched to image reference */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-orange-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">NUESTRA ESENCIA</span>
          <h2 className="text-5xl md:text-6xl font-extrabold text-[#0f172a] mb-6 tracking-tight italic">
            ¿Quiénes somos?
          </h2>
          <div className="w-16 h-1.5 bg-orange-500 rounded-full mb-10"></div>
          <p className="text-lg md:text-3xl text-slate-400 font-light leading-snug max-w-none">
            "Unimos la <span className="text-slate-900 font-bold">logística real</span> de la calle con la <span className="text-orange-600 font-bold">visión digital</span> del e-commerce."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mt-12">
          {/* Mati Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl transform group-hover:rotate-1 transition-transform duration-300 shadow-xl"></div>
            <div className="relative p-8 md:p-12 text-white h-full flex flex-col items-center text-center border border-slate-700/50 rounded-3xl backdrop-blur-sm">
              <div className="relative mb-8">
                <div className="w-40 h-40 rounded-2xl bg-slate-800 overflow-hidden border-2 border-orange-500/30 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl">
                   <img 
                     src={matiImg} 
                     alt="Mati - Logística Real" 
                     className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                   />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-orange-600 p-3 rounded-xl shadow-lg">
                  <Map className="w-6 h-6" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold mb-1 tracking-tighter">MATI</h3>
              <p className="text-orange-400 font-bold tracking-widest uppercase text-xs mb-6">Core Logístico</p>
              <p className="text-slate-300 leading-relaxed text-lg italic font-light">
                "Conozco cada ruta y cada desafío de la calle. Mi experiencia gestionando repartos garantiza que tus paquetes lleguen siempre a tiempo."
              </p>
              
              <div className="mt-8 pt-8 border-t border-slate-700/50 w-full grid grid-cols-2 gap-4">
                 <div className="flex items-center gap-2 text-slate-400 text-sm">
                   <Zap className="w-4 h-4 text-orange-500" /> Resolución Real
                 </div>
                 <div className="flex items-center gap-2 text-slate-400 text-sm">
                   <CheckCircle2 className="w-4 h-4 text-orange-500" /> Gestión de Flota
                 </div>
              </div>
            </div>
          </div>

          {/* Desiree Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl transform group-hover:-rotate-1 transition-transform duration-300 shadow-xl"></div>
            <div className="relative p-8 md:p-12 text-white h-full flex flex-col items-center text-center border border-slate-700/50 rounded-3xl backdrop-blur-sm">
              <div className="relative mb-8">
                <div className="w-40 h-40 rounded-2xl bg-slate-800 overflow-hidden border-2 border-blue-500/30 transform rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl">
                   <img 
                     src={desireeImg} 
                     alt="Desiree - E-commerce & UX" 
                     className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                   />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-blue-600 p-3 rounded-xl shadow-lg">
                  <Users className="w-6 h-6" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold mb-1 tracking-tighter">DESIREE</h3>
              <p className="text-blue-400 font-bold tracking-widest uppercase text-xs mb-6">E-Commerce & Estrategia</p>
              <p className="text-slate-300 leading-relaxed text-lg italic font-light">
                "Lic. en Adm. de Empresas y Diseñadora UX. Mi enfoque está en optimizar procesos para que la experiencia de tu cliente sea impecable."
              </p>

              <div className="mt-8 pt-8 border-t border-slate-700/50 w-full grid grid-cols-2 gap-4">
                 <div className="flex items-center gap-2 text-slate-400 text-sm">
                   <ShieldCheck className="w-4 h-4 text-blue-500" /> Calidad UX
                 </div>
                 <div className="flex items-center gap-2 text-slate-400 text-sm">
                   <Zap className="w-4 h-4 text-blue-500" /> Optimización Digital
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing trust bar */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6 bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-inner">
          <div className="flex -space-x-4">
             <div className="w-12 h-12 rounded-full border-2 border-white bg-orange-500 flex items-center justify-center text-white font-bold">DM</div>
             <div className="w-12 h-12 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-white">
                <ShieldCheck className="w-6 h-6" />
             </div>
          </div>
          <p className="text-lg text-slate-700 font-medium text-center md:text-left">
            Nacimos en <span className="text-orange-600 font-bold">Zona Sur</span>. Entendemos tu negocio porque lo vivimos desde adentro.
          </p>
        </div>
      </div>
    </section>
  );
}
