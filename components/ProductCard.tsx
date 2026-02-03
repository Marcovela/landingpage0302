
import React, { useState } from 'react';
import { Product } from '../types';
import { GOOGLE_FORM_URL } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const handleFormRedirect = (e: React.MouseEvent) => {
    // Evitar redirección si se hace clic en controles del carrusel
    if ((e.target as HTMLElement).closest('.carousel-control')) return;
    window.open(GOOGLE_FORM_URL, '_blank');
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div 
      onClick={handleFormRedirect}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100 cursor-pointer"
    >
      <div className="relative h-56 overflow-hidden">
        {/* Carrusel */}
        {product.images.map((img, idx) => (
          <img 
            key={idx}
            src={img} 
            alt={`${product.name} ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 transform
              ${idx === currentImage ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}
          />
        ))}

        {/* Controles del Carrusel (Solo si hay más de 1 imagen) */}
        {product.images.length > 1 && (
          <>
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
              <button 
                onClick={prevImage}
                className="carousel-control w-8 h-8 rounded-full bg-white/40 backdrop-blur-sm text-slate-900 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors"
              >
                <i className="fas fa-chevron-left text-xs"></i>
              </button>
              <button 
                onClick={nextImage}
                className="carousel-control w-8 h-8 rounded-full bg-white/40 backdrop-blur-sm text-slate-900 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors"
              >
                <i className="fas fa-chevron-right text-xs"></i>
              </button>
            </div>
            {/* Indicadores */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1 z-20">
              {product.images.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${idx === currentImage ? 'w-4 bg-orange-500' : 'w-1 bg-white/50'}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-4 right-4 bg-orange-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg z-20">
          {product.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
              <i className={`fas ${product.icon} text-orange-600`}></i>
            </div>
            <h3 className="text-xl font-bold text-slate-800 leading-tight">{product.name}</h3>
          </div>
        </div>

        <p className="text-slate-600 text-sm mb-6 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="bg-slate-50 rounded-2xl p-4 mb-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-tighter mb-1">Precio Estimado</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">{product.price}</span>
              <span className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">/ {product.priceInfo.split(' ').pop()}</span>
            </div>
          </div>
        </div>

        <button 
          className="w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 bg-slate-900 hover:bg-orange-600 text-white group-hover:shadow-lg group-hover:shadow-orange-200"
        >
          Cotizar por WhatsApp
          <i className="fab fa-whatsapp text-green-400 text-xl ml-1"></i>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
