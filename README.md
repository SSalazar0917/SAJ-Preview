# 🏢 S.A.J. - Sitio Web Corporativo

Página web corporativa moderna y responsive para **S.A.J.** - Distribución y Comercialización de Productos Industriales.

## 🎨 Características

### Diseño Premium
- **Paleta de colores**: Negro (#1a1a1a), Blanco, Gris Oscuro (#2d2d2d), Rojo Carmesí (#c41e3a)
- **Diseño responsive**: Optimizado para desktop, tablet y móvil
- **Estilo moderno y elegante**: Interfaz limpia y profesional
- **Glassmorphism ligero**: Efectos de transparencia y desenfoque
- **Animaciones suaves**: Transiciones fluidas en toda la página

### Características Interactivas
✅ **Navbar transparente** que cambia al hacer scroll  
✅ **Hero section fullscreen** con slideshow de fondo  
✅ **Botón flotante de WhatsApp** con pulso animado  
✅ **Tarjetas animadas** para servicios y productos  
✅ **Galería tipo grid** con lightbox interactivo  
✅ **Slider de logos** de clientes  
✅ **Formulario de contacto** moderno e integrado con WhatsApp  
✅ **Mapa embebido** de Google Maps  
✅ **Footer corporativo** elegante  
✅ **Animaciones al scroll** (AOS-like)  
✅ **Scroll fluido** en toda la página  
✅ **Efectos hover** en elementos interactivos  

## 📑 Secciones

1. **Inicio** - Hero section con contenido destacado
2. **Nosotros** - Información sobre la empresa con estadísticas
3. **Servicios** - Tarjetas animadas de 6 servicios principales
4. **Productos** - Grid de productos con badges y carrito
5. **Galería** - Galería de proyectos con lightbox
6. **Clientes** - Slider de logos de empresas clientes
7. **Contacto** - Formulario y información de contacto
8. **Ubicación** - Mapa integrado de Google Maps

## 🚀 Cómo Usar

### 1. Abrir el Sitio
Simplemente abre el archivo `index.html` en tu navegador web:
```
inicio/index.html
```

### 2. Estructura de Archivos
```
inicio/
├── index.html          # Archivo principal HTML
├── styles.css          # Estilos CSS completos
├── script.js           # JavaScript para interactividad
└── README.md          # Este archivo
```

### 3. Personalización

#### Cambiar Números de Contacto
En `index.html`, busca y reemplaza:
- `+573001234567` - Número de WhatsApp
- Teléfono: `+57 (3) 001 234 567`
- Email: `info@saj.com.co`

#### Cambiar Ubicación del Mapa
En `index.html`, busca la sección "Map Section" y modifica el `src` del iframe con las coordenadas deseadas.

#### Personalizar Colores
En `styles.css`, modifica las variables de color en `:root`:
```css
:root {
    --primary-dark: #1a1a1a;
    --secondary-dark: #2d2d2d;
    --accent-red: #c41e3a;
    /* ... */
}
```

#### Añadir Imágenes Reales
Reemplaza los placeholders (`.product-placeholder`, `.gallery-placeholder`) con etiquetas `<img>`:
```html
<img src="ruta/imagen.jpg" alt="Descripción">
```

## 🎯 Funcionalidades JavaScript

### 1. **Navbar Inteligente**
- Cambia de transparente a sólido al hacer scroll
- Menú hamburguesa responsivo en móvil

### 2. **Lightbox**
- Click en imágenes para abrir galería
- Navegación con botones o flechas del teclado
- Cerrar con ESC o click en fondo

### 3. **Formulario de Contacto**
- Se integra con WhatsApp Web
- Envía automáticamente el mensaje por WhatsApp

### 4. **Animaciones al Scroll**
- Elementos se animan al entrar en viewport
- Efectos de fade-up, fade-left, zoom-in

### 5. **Botón Scroll to Top**
- Aparece después de hacer scroll
- Vuelve al inicio de forma suave

### 6. **Efectos Interactivos**
- Hover en tarjetas de servicios y productos
- Párallax en el cubo flotante del hero
- Seguimiento del mouse para efectos 3D

## 📱 Responsividad

La página está optimizada para:
- **Desktop** (> 1024px): Diseño completo con todas las características
- **Tablet** (768px - 1024px): Ajustes de grid y espaciado
- **Móvil** (< 768px): Menú hamburguesa, single column layout
- **Smartphone** (< 480px): Tamaños de fuente y botones optimizados

## 🎨 Paleta de Colores

| Color | Código | Uso |
|-------|--------|-----|
| Rojo Carmesí | #c41e3a | Botones, acentos, hover |
| Rojo Claro | #dc2f45 | Hover states |
| Negro Principal | #1a1a1a | Fondo principal, texto |
| Gris Oscuro | #2d2d2d | Fondos secundarios |
| Gris Claro | #f5f5f5 | Fondos de secciones |
| Blanco | #ffffff | Fondo, texto claro |

## 🔧 Navegadores Compatibles

✅ Chrome/Edge (últimas versiones)  
✅ Firefox (últimas versiones)  
✅ Safari (últimas versiones)  
✅ Opera  
✅ Navegadores móviles

## 📊 Performance

- Animaciones optimizadas con CSS transforms
- Uso eficiente de JavaScript sin dependencias externas
- Carga rápida sin frameworks pesados
- Font Awesome CDN para iconos

## 🔐 Información de Contacto

**S.A.J. - Distribución Industrial**
- **Ubicación**: Popayán, Cauca, Colombia
- **Teléfono**: +57 (3) 001 234 567
- **Email**: info@saj.com.co
- **WhatsApp**: +57 300 1234567

## 📄 Licencia

Este sitio web es propiedad de S.A.J. Todos los derechos reservados © 2024

## ✨ Características Especiales

### Glassmorphism
Efectos de cristal translúcido en tarjetas y componentes para un look moderno.

### Smooth Scrolling
Scroll suave en toda la página con comportamiento natural.

### Micro-interacciones
Pequeñas animaciones en hover y focus que mejoran la experiencia del usuario.

### SEO-Friendly
Estructura semántica HTML5 optimizada para buscadores.

### Accesibilidad
- Navegación por teclado
- Contraste suficiente de colores
- Alt text en imágenes
- Estructura de encabezados correcta

## 🚀 Próximas Mejoras (Opcional)

- [ ] Integración de base de datos para productos
- [ ] Sistema de carrito de compras
- [ ] Área de cliente/login
- [ ] Blog o noticias
- [ ] Testimonios de clientes con carrusel
- [ ] Chatbot de soporte
- [ ] Certificaciones SSL
- [ ] Analytics mejorado

## 💡 Tips de Uso

1. Usa un servidor local para mejor rendimiento
2. Abre devtools (F12) para probar en modo responsivo
3. Prueba en diferentes navegadores
4. Personaliza todos los datos de contacto
5. Reemplaza las imágenes placeholder con fotos reales

## 🤝 Soporte

Para soporte o personalizaciones adicionales, contacta a través de:
- WhatsApp: Botón flotante en la página
- Email: contacto@saj.com.co
- Teléfono: +57 (3) 001 234 567

---

**¡Gracias por usar el sitio web corporativo de S.A.J.!** ✨
