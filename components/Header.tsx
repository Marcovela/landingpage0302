
import React, { useState } from 'react';
import { BUSINESS_NAME, GOOGLE_FORM_URL } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Productos', href: '#productos' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleFormRedirect = () => {
    window.open(GOOGLE_FORM_URL, '_blank');
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex-shrink-0 flex items-center">
            <div className="bg-orange-600 p-2 rounded-lg mr-2">
              <i className="fas fa-hammer text-white text-xl"></i>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">
              {BUSINESS_NAME.split(' ')[0]} <span className="text-orange-600">{BUSINESS_NAME.split(' ').slice(1).join(' ')}</span>
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-slate-600 hover:text-orange-600 font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
            <button 
              onClick={handleFormRedirect}
              className="px-5 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 shadow-sm bg-slate-900 text-white hover:bg-orange-600"
            >
              <i className="fas fa-envelope"></i>
              Correo / Formulario
            </button>
          </nav>

          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={handleFormRedirect}
              className="p-2 rounded-lg transition-all bg-orange-600 text-white"
            >
              <i className="fas fa-envelope"></i>
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-orange-600"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-slate-600 hover:text-orange-600 font-medium text-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
