
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ServiceCard from './components/ServiceCard';
import Footer from './components/Footer';
import LegalModals from './components/LegalModals';
import { PRODUCTS, SERVICES, GOOGLE_FORM_URL, BRAND_VIDEO_ID } from './constants';
import { LegalPage } from './types';

const App: React.FC = () => {
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPage>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const categories = useMemo(() => {
    const cats = ['Todas', ...new Set(PRODUCTS.map(p => p.category))];
    return cats;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleFormRedirect = () => {
    window.open(GOOGLE_FORM_URL, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col scroll-smooth bg-gray-50">
      <Header />
      
      <main className="flex-grow">
        <Hero />

        {/* Feature Highlights */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-orange-50">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white shrink-0">
                <i className="fas fa-ruler-combined"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Venta por Metro</h4>
                <p className="text-sm text-slate-600">Compra solo lo que necesitas para tu proyecto.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-blue-50 border-x border-gray-100">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
                <i className="fas fa-truck"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Envíos a Todo el Sur</h4>
                <p className="text-sm text-slate-600">Llegamos a todas las provincias del sur con rapidez.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50">
              <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white shrink-0">
                <i className="fas fa-shield-alt"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Servicio Garantizado</h4>
                <p className="text-sm text-slate-600">Instalaciones profesionales con acabados A1.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand & Projects Video Section */}
        <section className="py-20 bg-slate-50 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm">Nuestra Marca</h2>
                <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                  Calidad que se ve en <span className="text-orange-600">cada detalle</span>
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Mira cómo transformamos espacios con nuestras estructuras de malla rachel y trabajos de soldadura. Este video muestra nuestra dedicación a la durabilidad y estética en cada proyecto entregado.
                </p>
                <ul className="space-y-4">
                  {[
                    'Acabados industriales de alta resistencia',
                    'Tensionado profesional garantizado',
                    'Uso de materiales certificados',
                    'Personal técnico especializado'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-[10px]">
                        <i className="fas fa-check"></i>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-orange-600/10 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative aspect-video w-full overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white">
                  <iframe 
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${BRAND_VIDEO_ID}?autoplay=0&mute=0&controls=1`}
                    title="Nuestra Marca y Proyectos - Grupo Arce Sur"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="productos" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-2">Nuestro Catálogo</h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Malla Rachel y más por Metro</h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Explora nuestra amplia variedad de materiales industriales listos para entrega inmediata. Ahora con carrusel de fotos por producto.
              </p>

              <div className="max-w-4xl mx-auto space-y-6">
                <div className="relative group">
                  <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-600 transition-colors"></i>
                  <input 
                    type="text"
                    placeholder="¿Qué estás buscando? (Ej: Malla Rachel, Piso, Red...)"
                    className="w-full bg-white border-2 border-transparent focus:border-orange-500 rounded-2xl py-4 pl-14 pr-6 shadow-sm focus:shadow-xl transition-all outline-none text-slate-700"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap justify-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all whitespace-nowrap shadow-sm
                        ${selectedCategory === cat 
                          ? 'bg-orange-600 text-white shadow-orange-200 ring-4 ring-orange-100' 
                          : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-in fade-in duration-500">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-[3rem] shadow-inner border-2 border-dashed border-gray-200">
                <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-search-minus text-3xl text-gray-400"></i>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">No encontramos resultados</h4>
                <p className="text-gray-500 mb-6">Intenta con otros términos o cambia la categoría.</p>
                <button 
                  onClick={() => {setSearchTerm(''); setSelectedCategory('Todas');}}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors"
                >
                  Ver todos los productos
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
              <div className="max-w-2xl">
                <h2 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-2">Expertos en Obra</h2>
                <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Servicios Estructurales y Tensionado</h3>
                <p className="text-gray-600">
                  Especialistas en la fabricación de estructuras metálicas, instalación de malla rachel con tensionado profesional y redes deportivas. Explora nuestro carrusel de fotos y videos.
                </p>
              </div>
              <button 
                onClick={handleFormRedirect}
                className="px-8 py-4 rounded-xl font-bold transition-all whitespace-nowrap bg-orange-600 text-white hover:bg-orange-700 shadow-xl shadow-orange-100"
              >
                Solicitar Visita Técnica
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* Lead Form CTA */}
        <section id="contacto" className="py-20 bg-slate-900 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent"></div>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-orange-600 text-white text-3xl mb-8 shadow-2xl shadow-orange-900/40">
              <i className="fas fa-paper-plane"></i>
            </div>
            <h2 className="text-4xl font-extrabold text-white mb-6 uppercase tracking-tight">¿Tienes un proyecto especial?</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Cuéntanos tus requerimientos y medidas. Te enviaremos un presupuesto personalizado a tu WhatsApp o correo electrónico.
            </p>
            <button 
              onClick={handleFormRedirect}
              className="px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl bg-white text-slate-900 hover:bg-orange-600 hover:text-white transform hover:-translate-y-2"
            >
              <i className="fas fa-clipboard-list mr-3"></i>
              Llenar Formulario de Datos
            </button>
          </div>
        </section>
      </main>

      <Footer onLegalClick={(page) => setActiveLegalPage(page)} />
      
      {activeLegalPage && (
        <LegalModals activePage={activeLegalPage} onClose={() => setActiveLegalPage(null)} />
      )}
    </div>
  );
};

export default App;
