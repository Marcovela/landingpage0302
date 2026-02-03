
import React from 'react';
import { BUSINESS_NAME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative py-16 lg:py-32 bg-slate-900 overflow-hidden text-center">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-600 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-6 inline-block border-b-2 border-orange-500 pb-1">
          {BUSINESS_NAME}
        </h2>
        <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-8 text-white">
          Estructuras y <span className="text-orange-600">Malla Rachel</span> <br />
          en todo el Sur del Perú
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Expertos en carpintería metálica, tensionado profesional y materiales industriales por metro. Seguridad y calidad garantizada.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href="#productos"
            className="px-12 py-5 rounded-2xl font-black text-xl transition-all transform shadow-2xl shadow-orange-900/20 bg-orange-600 hover:bg-orange-700 text-white hover:scale-105 flex items-center justify-center"
          >
            <i className="fas fa-th-list mr-3"></i>
            VER CATÁLOGO
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
