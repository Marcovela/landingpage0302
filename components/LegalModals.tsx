
import React from 'react';
import { LegalPage } from '../types';
import { BUSINESS_NAME, RUC } from '../constants';

interface LegalModalsProps {
  activePage: LegalPage;
  onClose: () => void;
}

const LegalModals: React.FC<LegalModalsProps> = ({ activePage, onClose }) => {
  if (!activePage || activePage === 'complaints') return null;

  const renderContent = () => {
    switch (activePage) {
      case 'privacy':
        return (
          <div className="space-y-4 text-slate-700">
            <h2 className="text-3xl font-black text-slate-900 mb-6 uppercase tracking-tight border-b-4 border-orange-600 inline-block">Política de Privacidad</h2>
            <p className="font-medium">En {BUSINESS_NAME} con RUC {RUC}, valoramos la confianza de nuestros clientes y nos comprometemos a la protección estricta de sus datos según la Ley N° 29733.</p>
            
            <h3 className="font-bold text-lg text-slate-900 mt-6 flex items-center gap-2">
              <i className="fas fa-database text-orange-600"></i> 1. Consentimiento de Datos
            </h3>
            <p>Al completar nuestros formularios de Google o contactarnos vía WhatsApp, usted autoriza libremente el tratamiento de sus datos personales (Nombre, Teléfono, Correo, Ubicación de Obra) para fines de prospección comercial.</p>
            
            <h3 className="font-bold text-lg text-slate-900 mt-6 flex items-center gap-2">
              <i className="fas fa-shield-alt text-orange-600"></i> 2. Finalidad y Seguridad
            </h3>
            <p>Sus datos se utilizan exclusivamente para: (a) Elaborar presupuestos personalizados, (b) Programar visitas técnicas, (c) Coordinar entregas de materiales. No compartimos sus datos con terceros sin consentimiento explícito.</p>
            
            <h3 className="font-bold text-lg text-slate-900 mt-6 flex items-center gap-2">
              <i className="fas fa-user-check text-orange-600"></i> 3. Derechos ARCO
            </h3>
            <p>Usted puede ejercer sus derechos de Acceso, Rectificación, Cancelación y Oposición contactándonos directamente a través de nuestros canales oficiales.</p>
            
            <p className="text-[10px] text-gray-400 mt-8 font-bold uppercase tracking-widest italic">Documento actualizado a Mayo 2024 - Válido para todo el territorio peruano.</p>
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-4 text-slate-700">
            <h2 className="text-3xl font-black text-slate-900 mb-6 uppercase tracking-tight border-b-4 border-orange-600 inline-block">Términos y Condiciones</h2>
            <p>Las presentes condiciones regulan el uso de los servicios de cotización y venta de {BUSINESS_NAME}.</p>
            
            <h3 className="font-bold text-lg text-slate-900 mt-6 flex items-center gap-2">
              <i className="fas fa-tag text-orange-600"></i> 1. Precios y Cotizaciones
            </h3>
            <p>Los precios publicados en este sitio web son **referenciales** para venta por metro lineal o cuadrado. La cotización final se entregará vía documento formal (PDF) tras validar metrajes exactos y condiciones de envío.</p>
            
            <h3 className="font-bold text-lg text-slate-900 mt-6 flex items-center gap-2">
              <i className="fas fa-hard-hat text-orange-600"></i> 2. Servicios de Instalación
            </h3>
            <p>Toda instalación de malla o estructuras requiere una base estructural mínima que será evaluada por nuestro personal técnico. No nos hacemos responsables por fallas en estructuras previas no fabricadas por nuestra empresa.</p>
            
            <h3 className="font-bold text-lg text-slate-900 mt-6 flex items-center gap-2">
              <i className="fas fa-truck-loading text-orange-600"></i> 3. Envíos y Logística
            </h3>
            <p>Realizamos envíos a todo el sur del Perú. El costo del flete es asumido por el cliente o pactado según el volumen de compra. El tiempo estimado de entrega se confirmará al momento del pago.</p>
            
            <p className="bg-orange-50 p-4 rounded-xl border-l-4 border-orange-600 text-sm italic">
              "Al solicitar una cotización por cualquiera de nuestros medios digitales, el cliente declara conocer y aceptar íntegramente estos términos."
            </p>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[2rem] p-10 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-all flex items-center justify-center"
        >
          <i className="fas fa-times text-xl"></i>
        </button>
        {renderContent()}
      </div>
    </div>
  );
};

export default LegalModals;
