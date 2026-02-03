
import React, { useState } from 'react';
import { Service } from '../types';
import { GOOGLE_FORM_URL } from '../constants';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const [currentMedia, setCurrentMedia] = useState(0);

  const handleServiceClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.carousel-control')) return;
    window.open(GOOGLE_FORM_URL, '_blank');
  };

  const nextMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentMedia((prev) => (prev + 1) % service.media.length);
  };

  const prevMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentMedia((prev) => (prev - 1 + service.media.length) % service.media.length);
  };

  return (
    <div 
      onClick={handleServiceClick}
      className="relative group overflow-hidden rounded-3xl h-[450px] cursor-pointer shadow-lg border border-gray-100"
    >
      {/* Carrusel Multimedia */}
      {service.media.map((item, idx) => {
        const isActive = idx === currentMedia;
        if (item.type === 'video') {
          return (
            <video 
              key={idx}
              src={item.url}
              autoPlay
              muted
              loop
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out transform
                ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}
            />
          );
        }
        return (
          <img 
            key={idx}
            src={item.url} 
            alt={`${service.name} ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out transform
              ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}
          />
        );
      })}

      {/* Gradiente Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
      
      {/* Controles del Carrusel */}
      {service.media.length > 1 && (
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button 
            onClick={prevMedia}
            className="carousel-control w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button 
            onClick={nextMedia}
            className="carousel-control w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}

      {/* Indicadores */}
      <div className="absolute top-6 right-6 flex gap-1.5 z-20">
        {service.media.map((_, idx) => (
          <div 
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentMedia ? 'w-6 bg-orange-500' : 'w-2 bg-white/40'}`}
          />
        ))}
      </div>
      
      {/* Contenido */}
      <div className="absolute bottom-0 left-0 p-8 text-white z-10">
        <div className="inline-block px-3 py-1 bg-orange-600 text-[10px] font-black uppercase tracking-[0.2em] rounded-md mb-4">
          Servicio Especializado
        </div>
        <h3 className="text-2xl font-bold mb-3 group-hover:text-orange-500 transition-colors">{service.name}</h3>
        <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-2">
          {service.description}
        </p>
        <div className="inline-flex items-center font-bold text-orange-500 text-sm">
          CONSULTAR SERVICIO
          <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform"></i>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
