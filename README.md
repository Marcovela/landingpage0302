# 🛠️ Guía de Gestión: Grupo Arce Sur E.I.R.L

Este proyecto ha sido diseñado para ser gestionado directamente desde el código fuente, garantizando **máxima seguridad** y **rendimiento**. No requiere base de datos externa ni paneles de administración vulnerables.

## 📦 Cómo Agregar un Producto Nuevo

Para agregar un producto al catálogo, sigue estos pasos:

1.  Abre el archivo `constants.ts`.
2.  Busca el arreglo (array) llamado `PRODUCTS`.
3.  Copia y pega un bloque de producto existente y actualiza sus campos:

```typescript
{
  id: 'identificador-unico', // Usa minúsculas y guiones (ej: 'malla-nueva')
  name: 'Nombre del Producto',
  description: 'Descripción detallada para el cliente.',
  category: 'Malla Rachel', // DEBE coincidir con una categoría existente para el filtro
  price: 'S/ 00.00',
  priceInfo: 'Venta por metro', // O 'Venta por unidad'
  image: 'URL_DE_LA_IMAGEN', // Usa enlaces de Unsplash o sube imágenes a un hosting
  icon: 'fa-box' // Icono de FontAwesome (ej: fa-hammer, fa-ruler)
}
```

### 💡 Nota sobre Categorías
Para que el **filtro de búsqueda** funcione correctamente, asegúrate de que el campo `category` sea exactamente igual a los nombres que deseas mostrar (ej: `Arpilleras`, `Lonas`, `Linóleo (Pisos)`).

---

## 🔧 Cómo Agregar un Servicio Nuevo

Para agregar un servicio de instalación o soldadura:

1.  Abre el archivo `constants.ts`.
2.  Busca el arreglo llamado `SERVICES`.
3.  Agrega un nuevo objeto siguiendo este formato:

```typescript
{
  id: 'nombre-servicio',
  name: 'Título del Servicio',
  description: 'Breve explicación de lo que incluye el servicio técnico.',
  image: 'URL_DE_LA_IMAGEN'
}
```

---

## 🖼️ Recomendaciones de Imágenes
Para mantener la estética profesional del sitio:
- **Productos:** Se recomiendan imágenes cuadradas o relación 4:3.
- **Servicios:** Se recomiendan imágenes en alta resolución (mínimo 1080px de ancho).
- **Hosting:** Puedes usar servicios como `ImgBB`, `Cloudinary` o simplemente enlaces de `Unsplash` para fotos de stock.

## 📞 Número de WhatsApp
Si necesitas cambiar el número de destino para los pedidos, solo actualiza la constante `WHATSAPP_NUMBER` al inicio del archivo `constants.ts` (usa el formato internacional sin el signo +, ej: `51968547857`).
