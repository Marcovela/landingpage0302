
import { Product, Service } from './types';

export const WHATSAPP_NUMBER = '51968547857';
export const BUSINESS_NAME = 'Grupo Arce Sur E.I.R.L';
export const RUC = '20614357518';
export const GOOGLE_FORM_URL = 'https://forms.gle/B4NLjcD8c6TSSWmS6'; 
export const GOOGLE_FORM_COMPLAINTS_URL = 'https://forms.gle/2ZLy1AiLpd1uoMg99';
export const BRAND_VIDEO_ID = 'n5dOLUBYcho';

export const PRODUCTS: Product[] = [
  {
    id: 'malla-rachel',
    name: 'Malla Rachel 80% - 95%',
    description: 'Ideal para cocheras, patios y agricultura. Alta durabilidad y protección UV en diversos colores.',
    category: 'Malla Rachel',
    price: 'S/ 12.50',
    priceInfo: 'Venta por metro',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/mallarachel-95%25-nacional1.jpeg',
      
    ],
    icon: 'fa-border-all'
  },
  {
    id: 'lonas',
    name: 'Lonas de Alta Resistencia',
    description: 'Lonas impermeables para camiones, eventos o protección de materiales a la intemperie.',
    category: 'Lonas',
    price: 'S/ 25.00',
    priceInfo: 'Venta por metro',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/lona1.jpeg',
    ],
    icon: 'fa-sheet-plastic'
  },
  {
    id: 'linoleo',
    name: 'Linóleo para Pisos (Tráfico Pesado)',
    description: 'Pisos vinílicos resistentes y fáciles de limpiar. Gran variedad de diseños tipo madera.',
    category: 'Linóleo (Pisos)',
    price: 'S/ 18.00',
    priceInfo: 'Venta por metro',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/linoleo.jpeg',
      
    ],
    icon: 'fa-rug'
  },
  {
    id: 'hules',
    name: 'Hules para Mesas Estampados',
    description: 'Manteles de hule impermeables. Protege tus muebles con estilo y facilidad de limpieza.',
    category: 'Hules (Mesas)',
    price: 'S/ 15.00',
    priceInfo: 'Venta por metro',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/hules.jpg'
    ],
    icon: 'fa-table'
  },
  {
    id: 'arpilleras',
    name: 'Arpilleras de Yute y Sintéticas',
    description: 'Telas de saco de alta calidad para construcción, embalaje y decoración rústica.',
    category: 'Arpilleras',
    price: 'S/ 8.50',
    priceInfo: 'Venta por metro',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/arpillera.jpg'
    ],
    icon: 'fa-box'
  },
  {
    id: 'plastico-impermeable',
    name: 'Plástico Impermeable Azul/Negro',
    description: 'Rollos de plástico resistente para techos, obras y protección contra lluvias.',
    category: 'Plásticos Impermeables',
    price: 'S/ 10.00',
    priceInfo: 'Venta por metro',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/plastico.jpg'
    ],
    icon: 'fa-cloud-rain'
  },
  {
    id: 'red-cancha',
    name: 'Red Perimetral para Canchas',
    description: 'Redes de nylon de alta resistencia para lozas deportivas y canchas de fútbol.',
    category: 'Red Perimetral',
    price: 'S/ 45.00',
    priceInfo: 'Venta por metro lineal',
    images: [
      'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/instalacion-redperimetral.jpeg'
    ],
    icon: 'fa-volleyball'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'inst-malla',
    name: 'Instalación de Malla Rachel',
    description: 'Expertos en diseño, estructuras y tensado profesional de mallas para cocheras y patios.',
    media: [
      { url: 'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/instalacion-malla+rachel.jpeg', type: 'image' } 
    ]
  },
  {
    id: 'inst-red',
    name: 'Instalación de Red Perimetral',
    description: 'Montaje profesional en complejos deportivos con postes y cables de acero de alta resistencia.',
    media: [
      { url: 'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/costura-redperimetral.jpeg', type: 'image' },
      { url: 'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/instalacion-redperimetral.jpeg', type: 'image' }
    ]
  },
  {
    id: 'soldadura',
    name: 'Soldadura y Trabajos Estructurales',
    description: 'Fabricación de estructuras de gran envergadura, tensionado y carpintería metálica profesional.',
    media: [
      { url: 'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/soporte.jpeg', type: 'image' },
      { url: 'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/polipasto-video.mp4', type: 'video' },
      { url: 'https://tienda-imagenes-arce.s3.us-east-2.amazonaws.com/imagenes/cargadordesplazable.jpeg', type: 'image' }
    ]
  }
];
