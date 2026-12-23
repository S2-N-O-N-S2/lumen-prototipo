# Lumen - Prototipo Web

**Papelería y diseño en Coacalco**

Prototipo interactivo del sistema de gestión para Lumen, una papelería especializada en productos de diseño y artículos personalizados.

## 🎨 Características

- **Sitio público** con catálogo de productos, modelos y sistema de pedidos
- **Sistema de administración** para personal (Administradora y Empleado)
- **Panel de cliente** con gestión de pedidos, carrito y personalización
- **Base de datos MySQL** con esquema completo y datos de ejemplo
- **Diseño responsive** con modo claro/oscuro
- **Accesibilidad** cumpliendo estándares WCAG AA

## 📂 Estructura del Proyecto

```
lumen-prototipo/
├── index.html              # Página de inicio
├── paginas/
│   ├── publicas/           # Páginas públicas (productos, modelos, etc.)
│   ├── acceso/             # Login, registro, recuperación
│   ├── sistema/            # Panel del personal
│   └── cliente/            # Panel del cliente
├── css/
│   └── estilos.css         # Estilos globales
├── js/
│   └── app.js              # Lógica del sitio
├── imagenes/               # Ilustraciones SVG y recursos
├── base-de-datos/
│   └── lumen_mysql.sql     # Esquema y datos de ejemplo
└── docs/
    └── API.md              # Documentación de endpoints REST
```

## 🚀 Cómo usar

1. **Descargar o clonar el repositorio**
   ```bash
   git clone https://github.com/S2-N-O-N-S2/lumen-prototipo.git
   ```

2. **Abrir el sitio**
   - Abre `index.html` en tu navegador (Chrome, Edge o Firefox)
   - No requiere instalación ni servidor
   - Las fuentes necesitan conexión a internet

3. **Explorar el sistema**
   - Desde el inicio, haz clic en "Ver productos" o "Entrar al sistema"
   - En el acceso, selecciona un rol para ver las credenciales de prueba

## 👥 Cuentas de Demostración

| Rol | Email | Contraseña | Acceso |
|-----|-------|------------|--------|
| **Administradora** | ana.reyes@lumen.mx | lumen2026 | 10 módulos completos |
| **Empleado** | empleado@lumen.mx | empleado2026 | 7 módulos de operación |
| **Cliente** | mariana.lopez@ejemplo.com | cliente2026 | Panel de cliente |

## 📊 Datos de Ejemplo

- **5 categorías:** Agendas, Stickers, Sets, Temporada, Escritura
- **15 productos** con variantes y descripciones
- **3 proveedores**
- **2 clientes** registrados
- **4 pedidos** (3 entregados, 1 en producción)
- **Ventas entregadas:** $987 MXN / 13 unidades

## 🗄️ Base de Datos

El archivo `base-de-datos/lumen_mysql.sql` contiene:
- Esquema completo (10 tablas)
- Datos de ejemplo
- Consultas de verificación

**Para importar:**
1. Abre MySQL Workbench
2. Archivo → Ejecutar script SQL…
3. Selecciona `lumen_mysql.sql`

## 🎯 Funcionalidades Principales

### Para Clientes
- Catálogo de productos con buscador y filtros
- Carrito de compras
- Gestión de pedidos y seguimiento
- Personalización de productos
- Favoritos y preferencias

### Para Personal
- Panel de control con KPIs
- Gestión de catálogo e inventario
- Administración de clientes y pedidos
- Reportes de ventas
- Calendario de entregas
- Gestión de proveedores (solo Administradora)
- Gestión de usuarios (solo Administradora)

## 🎨 Características de Diseño

- **Animación de mar** en hero del inicio
- **Ilustraciones SVG originales** para cada categoría
- **Tema claro/oscuro** con preferencias guardadas
- **Control de tamaño de texto** (A− A A+)
- **Responsive design** para móvil, tablet y escritorio
- **Animaciones suaves** (respeta prefers-reduced-motion)

## 📱 Compatibilidad

- Chrome, Edge, Firefox (versiones recientes)
- Responsive desde 390px hasta pantallas grandes
- Modo claro y oscuro
- Soporte para lectores de pantalla

## ⚠️ Limitaciones del Prototipo

Este es un **prototipo funcional** sin backend real:
- Los datos se guardan en `sessionStorage` (se pierden al cerrar la pestaña)
- No envía correos ni mensajes reales
- Los pagos son simulados
- No conecta con la base de datos MySQL (el SQL es para implementación futura)

## 📄 Documentación Adicional

- `LEEME.txt` - Documentación completa del prototipo
- `docs/API.md` - Especificación de endpoints REST para implementación

## 🔗 Demo en Vivo

**[Ver demo en vivo →](https://s2-n-o-n-s2.github.io/lumen-prototipo/)**

Abre `index.html` y explora:
- Catálogo de productos públicos
- Sistema de administración (usa las credenciales de prueba)
- Panel de cliente

## 🔗 Enlaces

- **Repositorio:** https://github.com/S2-N-O-N-S2/lumen-prototipo
- **Demo en vivo:** https://s2-n-o-n-s2.github.io/lumen-prototipo/

## 👨‍💻 Desarrollo

Este prototipo fue desarrollado como demo funcional del sistema de gestión de Lumen, incluyendo:
- HTML5 semántico
- CSS moderno con variables y Grid/Flexbox
- JavaScript vanilla (sin frameworks)
- MySQL 8.0+ para la base de datos

## 📞 Contacto

**Nota:** Los datos de contacto en el prototipo son provisionales para demostración.

---

**Prototipo desarrollado en diciembre de 2026**
