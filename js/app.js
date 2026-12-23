/* ==================== Datos de ejemplo del documento del proyecto ====================
         Los 8 del documento (2 clientes, 4 pedidos) más 7 de ejemplo para
         completar 3 modelos por categoría en Modelos: 15 productos. */
      var CATEGORIES = ["Agendas", "Stickers", "Sets", "Temporada", "Escritura"];
      /* Variantes por producto (punto 4): cada variante tiene su propio stock
         y su propio stock mínimo; la alerta RF04 se evalúa POR VARIANTE.
         El stock del producto es la suma de sus variantes (syncStock).
         La Agenda 2026 Floral tiene dos variantes (Rosa 6/3 y Azul 4/2);
         los demás productos, una ("Única"). La Pluma gel pastel es de
         Escritura, no de Agendas (punto 7). supplierId = id del proveedor.
         Los 7 productos nuevos (AG-003, ST-003, SET-003, WT-002, WT-003,
         PL-002, PL-003) tienen una sola variante "Única", como los demás
         de su categoría, con su stock y su mínimo; su imagen es la
         ilustración SVG de su categoría (imagenes/cat-*.svg). */
      var products = [
        { id: 1, sku: "AG-001", w: 806, h: 1080, name: "Agenda 2026 Floral", cat: "Agendas", price: 189, stock: 10, min: 5, personalizable: true, supplierId: 1, desc: "Agenda anual con portada floral y separadores por mes, para organizar todo el año. Se puede personalizar con tu nombre o tu foto en la portada.", img: "imagenes/ag-001.jpg", alt: "Agenda 2026 con portada floral y separadores por mes", variants: [ { vid: 1, label: "Rosa", stock: 6, min: 3 }, { vid: 9, label: "Azul", stock: 4, min: 2 } ] },
        { id: 2, sku: "AG-002", w: 768, h: 768, name: "Agenda 2026 Minimal", cat: "Agendas", price: 169, stock: 8, min: 5, personalizable: false, supplierId: 1, desc: "Agenda anual de diseño limpio, con espacio para planear el día a día sin distracciones.", img: "imagenes/ag-002.jpg", alt: "Agenda 2026 minimalista en tono beige con el año en dorado", variants: [ { vid: 2, label: "Única", stock: 8, min: 5 } ] },
        { id: 3, sku: "ST-001", w: 600, h: 600, name: "Stickers Kawaii x12", cat: "Stickers", price: 45, stock: 17, min: 10, personalizable: false, supplierId: 2, desc: "Planilla con 12 stickers kawaii para decorar agendas, libretas y laptops.", img: "imagenes/st-001.jpg", alt: "Planilla de 12 stickers kawaii: gatitos, conejito, nube, bubble tea y fresa", variants: [ { vid: 3, label: "Única", stock: 17, min: 10 } ] },
        { id: 4, sku: "ST-002", w: 1200, h: 1200, name: "Stickers Frases x12", cat: "Stickers", price: 45, stock: 13, min: 10, personalizable: false, supplierId: 2, desc: "Planilla con 12 stickers de frases motivadoras para acompañar tu día.", img: "imagenes/st-002.jpg", alt: "Stickers de frases motivadoras con lettering de colores, paquete de 12", variants: [ { vid: 4, label: "Única", stock: 13, min: 10 } ] },
        { id: 5, sku: "SET-001", w: 1164, h: 1200, name: "Set Papelería Rosa", cat: "Sets", price: 249, stock: 5, min: 3, personalizable: true, supplierId: 3, desc: "Set completo en tonos rosas con libreta, lapicera, plumas y notas adhesivas. Se puede personalizar.", img: "imagenes/set-001.jpg", alt: "Set de papelería en tonos rosas: libreta, lapicera, plumas, tijeras y notas adhesivas", variants: [ { vid: 5, label: "Única", stock: 5, min: 3 } ] },
        { id: 6, sku: "SET-002", w: 1200, h: 1200, name: "Set Papelería Azul", cat: "Sets", price: 249, stock: 4, min: 3, personalizable: false, supplierId: 3, desc: "Set completo en tonos azules con libreta, lapicera, plumas y notas adhesivas.", img: "imagenes/set-002.jpg", alt: "Set de papelería en tonos azules: libreta, lapicera, plumas y notas adhesivas", variants: [ { vid: 6, label: "Única", stock: 4, min: 3 } ] },
        { id: 7, sku: "PL-001", w: 551, h: 551, name: "Pluma gel pastel", cat: "Escritura", price: 25, stock: 26, min: 10, personalizable: false, supplierId: 1, desc: "Pluma de gel de tinta suave en tonos pastel, ideal para escribir y decorar tus apuntes.", img: "imagenes/pl-001.jpg", alt: "Plumas de gel en tonos pastel", variants: [ { vid: 7, label: "Única", stock: 26, min: 10 } ] },
        { id: 8, sku: "WT-001", w: 800, h: 800, name: "Washi tape flores", cat: "Temporada", price: 35, stock: 2, min: 5, personalizable: false, supplierId: 3, desc: "Rollo de washi tape con diseños florales para decorar agendas, libretas y regalos.", img: "imagenes/wt-001.jpg", alt: "Rollos de washi tape con diseños florales", variants: [ { vid: 8, label: "Única", stock: 2, min: 5 } ] },
        { id: 9, sku: "AG-003", w: 600, h: 400, name: "Agenda 2026 Pastel", cat: "Agendas", price: 179, stock: 10, min: 5, personalizable: true, supplierId: 1, desc: "Agenda anual en tonos pastel para organizar todo el año. Se puede personalizar con tu nombre o tu foto en la portada.", img: "imagenes/cat-agendas.svg", alt: "Ilustración de una agenda con portada floral", variants: [ { vid: 10, label: "Única", stock: 10, min: 5 } ] },
        { id: 10, sku: "ST-003", w: 600, h: 400, name: "Stickers Flores x12", cat: "Stickers", price: 45, stock: 18, min: 10, personalizable: false, supplierId: 2, desc: "Planilla con 12 stickers de flores para decorar agendas, libretas y laptops.", img: "imagenes/cat-stickers.svg", alt: "Ilustración de una hoja de stickers", variants: [ { vid: 11, label: "Única", stock: 18, min: 10 } ] },
        { id: 11, sku: "SET-003", w: 600, h: 400, name: "Set Papelería Verde", cat: "Sets", price: 249, stock: 5, min: 3, personalizable: true, supplierId: 3, desc: "Set completo en tonos verdes con libreta, lapicera, plumas y notas adhesivas. Se puede personalizar.", img: "imagenes/cat-sets.svg", alt: "Ilustración de un set de papelería", variants: [ { vid: 12, label: "Única", stock: 5, min: 3 } ] },
        { id: 12, sku: "WT-002", w: 600, h: 400, name: "Washi tape pastel", cat: "Temporada", price: 35, stock: 8, min: 5, personalizable: false, supplierId: 3, desc: "Cinta decorativa en tonos pastel para decorar agendas, libretas y tarjetas.", img: "imagenes/cat-temporada.svg", alt: "Ilustración de rollos de washi tape con flores", variants: [ { vid: 13, label: "Única", stock: 8, min: 5 } ] },
        { id: 13, sku: "WT-003", w: 600, h: 400, name: "Washi tape estrellas", cat: "Temporada", price: 35, stock: 6, min: 5, personalizable: false, supplierId: 3, desc: "Cinta decorativa con estrellas para decorar agendas, libretas y tarjetas.", img: "imagenes/cat-temporada.svg", alt: "Ilustración de rollos de washi tape con flores", variants: [ { vid: 14, label: "Única", stock: 6, min: 5 } ] },
        { id: 14, sku: "PL-002", w: 600, h: 400, name: "Pluma gel negra", cat: "Escritura", price: 25, stock: 25, min: 10, personalizable: false, supplierId: 1, desc: "Pluma de gel de tinta negra con trazo suave para escribir todos los días.", img: "imagenes/cat-escritura.svg", alt: "Ilustración de plumas de gel en tonos pastel", variants: [ { vid: 15, label: "Única", stock: 25, min: 10 } ] },
        { id: 15, sku: "PL-003", w: 600, h: 400, name: "Pluma gel azul", cat: "Escritura", price: 25, stock: 25, min: 10, personalizable: false, supplierId: 1, desc: "Pluma de gel de tinta azul con trazo suave para escribir todos los días.", img: "imagenes/cat-escritura.svg", alt: "Ilustración de plumas de gel en tonos pastel", variants: [ { vid: 16, label: "Única", stock: 25, min: 10 } ] }
      ];

      /* Proveedores de ejemplo (punto 4; datos de ejemplo, como el resto).
         Los correos usan el dominio .example porque son de ejemplo. */
      var suppliers = [
        { id: 1, name: "Papelería Mayorista del Centro", phone: "55 1234 5678", email: "ventas@mayoristacentro.example" },
        { id: 2, name: "Distribuidora Kawaii MX", phone: "55 8765 4321", email: "contacto@kawaii.example" },
        { id: 3, name: "Papelería y Diseño del Valle", phone: "55 2468 1357", email: "hola@valle.example" }
      ];
      function supplierById(id) { for (var i = 0; i < suppliers.length; i++) if (suppliers[i].id === id) return suppliers[i]; return null; }
      function supplierName(id) { var s = supplierById(id); return s ? s.name : "Sin proveedor"; }

      var clients = [
        { id: 1, name: "Mariana López", phone: "5512345678", social: "Instagram · @mariana.lopez" },
        { id: 2, name: "Sofía Ramírez", phone: "5598765432", social: "WhatsApp" }
      ];

      /* Pedidos del documento. Los artículos de los pedidos entregados (#1 a #3)
         son los que suman los totales y las 13 unidades de los reportes:
         #1 = 2×$189 + 3×$45 = $513 · #2 = $249 + 4×$25 = $349 · #3 = $35 + 2×$45 = $125.
         #4 (en producción) = $169 + 2×$45 = $259. */
      /* Etapas del pedido (línea de tiempo): el índice marca en qué etapa va cada pedido.
         #1 a #3 ya recorrieron todas (entregados); #4 va en «En producción». */
      var ORDER_STAGES = ["Recibido", "En diseño", "Aprobado", "En producción", "Listo", "Entregado"];
      /* stockDeducted: true si el pedido ya descontó su stock (solo al
         entregarse, RF11). Los pedidos #1 a #3 sí lo descontaron; el #4
         no. Al cancelar un pedido que sí descontó, el stock se devuelve
         y se registra el movimiento; si no descontó (lo normal antes de
         "Listo"), no se registra ningún movimiento y el stock no cambia. */
      var sales = [
        { folio: "#1", clientId: 1, type: "Personalizado", status: "Entregado", etapa: 5, anticipo: 100, entrega: "", fecha: "2026-11-20", pagado: true, stockDeducted: true, personalizacion: "Personalización en la agenda, según la solicitud de la clienta.", items: [ { pid: 1, vid: 1, qty: 2, name: "Agenda 2026 Floral", sku: "AG-001", cat: "Agendas", price: 189 }, { pid: 3, vid: 3, qty: 3, name: "Stickers Kawaii x12", sku: "ST-001", cat: "Stickers", price: 45 } ] },
        { folio: "#2", clientId: 2, type: "Normal", status: "Entregado", etapa: 5, anticipo: 0, entrega: "", fecha: "2026-11-21", pagado: true, stockDeducted: true, personalizacion: "", items: [ { pid: 5, vid: 5, qty: 1, name: "Set Papelería Rosa", sku: "SET-001", cat: "Sets", price: 249 }, { pid: 7, vid: 7, qty: 4, name: "Pluma gel pastel", sku: "PL-001", cat: "Escritura", price: 25 } ] },
        { folio: "#3", clientId: 1, type: "Normal", status: "Entregado", etapa: 5, anticipo: 0, entrega: "", fecha: "2026-11-22", pagado: true, stockDeducted: true, personalizacion: "", items: [ { pid: 8, vid: 8, qty: 1, name: "Washi tape flores", sku: "WT-001", cat: "Temporada", price: 35 }, { pid: 4, vid: 4, qty: 2, name: "Stickers Frases x12", sku: "ST-002", cat: "Stickers", price: 45 } ] },
        { folio: "#4", clientId: 2, type: "Personalizado", status: "En producción", etapa: 3, anticipo: 120, entrega: "10/12/2026", fecha: "2026-11-23", pagado: false, stockDeducted: false, personalizacion: "Personalización solicitada por la clienta, con su imagen de referencia.", items: [ { pid: 2, vid: 2, qty: 1, name: "Agenda 2026 Minimal", sku: "AG-002", cat: "Agendas", price: 169 }, { pid: 3, vid: 3, qty: 2, name: "Stickers Kawaii x12", sku: "ST-001", cat: "Stickers", price: 45 } ] }
      ];

      /* Usuarios del sistema (RF19, RF20): solo la administradora crea usuarios. */
      var users = [
        { name: "Ana Patricia Reyes Molina", email: "ana.reyes@lumen.mx", rol: "Administradora", estado: "Activo", clientId: null },
        { name: "Mariana López", email: "mariana.lopez@ejemplo.com", rol: "Cliente", estado: "Activo", clientId: 1 },
        { name: "Empleado", email: "empleado@lumen.mx", rol: "Empleado", estado: "Activo", clientId: null }
      ];

      /* Registro de aceptación de términos (punto 23): quién aceptó y cuándo.
         Se llena al crear un usuario con la casilla de aceptación marcada. */
      var termAcceptances = [];

      /* ==================== CONFIG_CONTACTO (punto 8) ====================
         ÚNICO lugar donde se cambia el contacto de la tienda. Todo el
         sitio (botón flotante de WhatsApp, pie, Nosotros, tarjeta de
         contacto y vista de cliente) lee de aquí; no hay números ni
         enlaces de contacto escritos en ningún otro archivo.
         - whatsapp: número de WhatsApp en formato internacional (52 +
           1 + 55 + número). PROVISIONAL, POR CONFIRMAR: el número real
           de la tienda NO está en los datos del proyecto. NO es un
           número real: 52 (México) + 1 (móvil) + 55 + 00000000.
         - telefono: el mismo número, para el enlace tel:. También
           provisional, por confirmar.
         - instagram: enlace de Instagram de la tienda. El proyecto no
           trae el usuario real de Instagram de la tienda, así que
           mientras no lo haya se enlaza a la página genérica de
           Instagram (https://www.instagram.com/) sin inventar una
           cuenta. Cuando Javier dé el usuario real, se pone aquí su
           enlace (https://www.instagram.com/<usuario>/).
         - direccion: dirección de la tienda (para el mapa y el pie). */
      var CONFIG_CONTACTO = {
        whatsapp: "5215500000000",
        telefono: "+5215500000000",
        instagram: "https://www.instagram.com/",
        direccion: "Av. José López Portillo 338, Parque Residencial Coacalco, Coacalco, Estado de México",
        whatsappNota: ""
      };
      var WA_NUMBER = CONFIG_CONTACTO.whatsapp;
      var WA_LINK = "https://wa.me/" + CONFIG_CONTACTO.whatsapp + "?text=" + encodeURIComponent("Hola Lumen, quiero pedir un producto.");
      var TEL_LINK = "tel:" + CONFIG_CONTACTO.telefono;
      var IG_LINK = CONFIG_CONTACTO.instagram;
      var MAPS_Q = CONFIG_CONTACTO.direccion;
      var MAPS_EMBED = "https://www.google.com/maps?q=" + encodeURIComponent(MAPS_Q) + "&output=embed";
      var MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(MAPS_Q);
      /* PROFECO (punto 11): página oficial y estable para los derechos
         del consumidor; se enlaza desde Términos y Privacidad. */
      var PROFECO_LINK = "https://www.gob.mx/profeco";
      /* Prefijo a la raíz del sitio según la profundidad de la página
         actual (punto 1): las páginas en paginas/ usan "../../"; la
         raíz (index.html) usa "". Todas las rutas de navegación y de
         imágenes pasan por sitePath(), así ningún enlace queda roto. */
      var SITE_ROOT = (function () {
        try {
          var p = (window.location.pathname || "").replace(/\\/g, "/");
          return p.indexOf("/paginas/") >= 0 ? "../../" : "";
        } catch (e) { return ""; }
      })();
      function sitePath(rel) { return SITE_ROOT + rel; }
      /* Un color de acento por categoría (punto 12), usado igual en las
         etiquetas de producto, los bordes y las gráficas de reportes. */
      var CAT_COLORS = { "Agendas": "var(--cat-1)", "Stickers": "var(--cat-2)", "Sets": "var(--cat-3)", "Temporada": "var(--cat-4)", "Escritura": "var(--cat-5)" };
      function catColor(cat) { return CAT_COLORS[cat] || "var(--cat-1)"; }
      /* Etiqueta <img> de un producto, con ruta relativa a la raíz, alt,
         dimensiones (evitan saltos de layout) y carga diferida. */
      function prodImgTag(p, cls) {
        var dims = (p.w && p.h) ? ' width="' + p.w + '" height="' + p.h + '"' : "";
        return '<img src="' + sitePath(p.img) + '" alt="' + esc(p.alt || p.name) + '"' + dims + ' loading="lazy"' + (cls ? ' class="' + cls + '"' : "") + " />";
      }
      /* La ilustración SVG de categoría y las fotos de Stickers se ven
         completas (contain): con cover se recortarían por los lados.
         Las demás fotos siguen con cover. */
      function imgContain(p) { return p.cat === "Stickers" || (p.img && p.img.indexOf(".svg") >= 0); }

      /* ==================== SOLO DEMO (prototipo) ====================
         Estas cuentas y contraseñas existen SOLO para probar el prototipo
         sin servidor. En el sistema real NO van aquí: las cuentas viven
         en la tabla usuario de la base de datos y la contraseña se guarda
         solo como hash bcrypt (ver API.md y lumen_mysql.sql, marcador
         'CAMBIAR_POR_HASH_BCRYPT'). Al construir el backend, borrar este
         bloque y usar el endpoint POST /api/auth/login.
         La contraseña de una cuenta demo se puede cambiar en "Recuperar
         contraseña": el cambio queda en passOverrides (sesión) y no toca
         la demo. Las cuentas registradas viven en registeredAccounts y se
         guardan en sessionStorage con el resto del estado. */
      /* ==================== FIN SOLO DEMO ==================== */
      var DEMO_ACCOUNTS = [
        { email: "ana.reyes@lumen.mx", pass: "lumen2026", rol: "admin", name: "Ana Patricia Reyes Molina", clientId: null, fecha: "—" },
        { email: "empleado@lumen.mx", pass: "empleado2026", rol: "empleado", name: "Empleado", clientId: null, fecha: "—" },
        { email: "mariana.lopez@ejemplo.com", pass: "cliente2026", rol: "cliente", name: "Mariana López", clientId: 1, fecha: "Cuenta demo" }
      ];
      var accounts = DEMO_ACCOUNTS.slice();
      var registeredAccounts = [];
      var passOverrides = {};

      var movements = [
        { date: "Pedido #1", pid: 1, vid: 1, kind: "Salida", qty: 2, reason: "Pedido #1 entregado", user: "Ana Patricia Reyes Molina" },
        { date: "Pedido #1", pid: 3, vid: 3, kind: "Salida", qty: 3, reason: "Pedido #1 entregado", user: "Ana Patricia Reyes Molina" },
        { date: "Pedido #2", pid: 5, vid: 5, kind: "Salida", qty: 1, reason: "Pedido #2 entregado", user: "Ana Patricia Reyes Molina" },
        { date: "Pedido #2", pid: 7, vid: 7, kind: "Salida", qty: 4, reason: "Pedido #2 entregado", user: "Ana Patricia Reyes Molina" },
        { date: "Pedido #3", pid: 8, vid: 8, kind: "Salida", qty: 1, reason: "Pedido #3 entregado", user: "Ana Patricia Reyes Molina" },
        { date: "Pedido #3", pid: 4, vid: 4, kind: "Salida", qty: 2, reason: "Pedido #3 entregado", user: "Ana Patricia Reyes Molina" }
      ];

      function topProductsData() {
        var map = {}, order = [];
        deliveredSales().forEach(function (s) { s.items.forEach(function (it) { if (!map[it.pid]) { map[it.pid] = { pid: it.pid, name: itemName(it), sku: itemSku(it), units: 0, amount: 0 }; order.push(map[it.pid]); } map[it.pid].units += it.qty; map[it.pid].amount += it.qty * itemPrice(it); }); });
        return order.sort(function (a, b) { return b.units - a.units || b.amount - a.amount || a.pid - b.pid; });
      }

      var state = {
        view: "panel",
        catQuery: "",
        invQuery: "", cliQuery: "", saleFilter: "Todas",
        cart: [], clientCart: [], nextOrder: 5, nextClient: 3, nextProduct: 16, nextVariant: 17, nextSupplier: 4,
        detailPid: 1, detailCid: 1, detailFolio: "#4",
        movPid: 1, pedStep: 1, cookies: null, role: "admin", loggedIn: false, dbTable: "producto",
        pedDraft: { clientId: 1, type: "Personalizado", anticipo: 0, entrega: "", personalizacion: "", imgRef: "", imgRefData: "", imgRefPending: false },
        clientId: null, calYear: 2026, calMonth: 11, calDay: null,
        calMonthCliente: null, calYearCliente: null,
        persPid: 1, persVid: 1, persText: "", persPos: "centro", persImg: null, persImgName: "", persImgData: "", persImgPending: false, persQty: 1,
        homeQuery: "", realRole: "admin", preview: false
      };

      /* ==================== Utilidades ==================== */
      function $(id) { return document.getElementById(id); }
      function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
      function fmt(n) { return n.toLocaleString("es-MX", { style: "currency", currency: "MXN" }); }
      function prod(id) { for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i]; return null; }
      function activeProducts() { return products.filter(function (p) { return !p.deleted; }); }
      function itemPrice(it) { var p = prod(it.pid); return (it.price != null ? it.price : (p ? p.price : 0)); }
      function itemName(it) { var p = prod(it.pid); return it.name || (p ? p.name : "—"); }
      function itemSku(it) { var p = prod(it.pid); return it.sku || (p ? p.sku : ""); }
      function itemCat(it) { var p = prod(it.pid); return it.cat || (p ? p.cat : "—"); }
      function snapshotItem(it) { var p = prod(it.pid); if (!p) return it; return { pid: it.pid, vid: it.vid, qty: it.qty, name: p.name, sku: p.sku, cat: p.cat, price: p.price }; }
      function clientName(id) { for (var i = 0; i < clients.length; i++) if (clients[i].id === id) return clients[i].deleted ? "Cliente eliminado" : clients[i].name; return "—"; }
      function deliveredSales() { return sales.filter(function (s) { return s.status === "Entregado"; }); }
      function deliveredTotal() { var t = 0; deliveredSales().forEach(function (s) { t += saleTotal(s); }); return t; }
      function deliveredUnits() { var u = 0; deliveredSales().forEach(function (s) { s.items.forEach(function (it) { u += it.qty; }); }); return u; }
      function clientOrders(id) { return sales.filter(function (s) { return s.clientId === id; }).length; }
      function saleTotal(s) { var t = 0; s.items.forEach(function (it) { t += itemPrice(it) * it.qty; }); return t; }
      /* Stock POR VARIANTE (punto 4): el stock del producto es la suma de
         sus variantes; la alerta RF04 salta cuando ALGUNA variante está
         por debajo de su mínimo. syncStock recalcula stock/min del
         producto cada vez que cambia una variante. */
      function prodStock(p) { var t = 0; (p.variants || []).forEach(function (v) { t += v.stock; }); return t; }
      function prodMin(p) { var t = 0; (p.variants || []).forEach(function (v) { t += v.min; }); return t; }
      function syncStock(p) { p.stock = prodStock(p); p.min = prodMin(p); }
      function findVariant(p, vid) { var vs = p.variants || []; for (var i = 0; i < vs.length; i++) if (vs[i].vid === vid) return vs[i]; return vs[0] || null; }
      function variantLabel(p, vid) { var v = findVariant(p, vid); return v ? v.label : "Única"; }
      function lowVariants(p) { return (p.variants || []).filter(function (v) { return v.stock < v.min; }); }
      function lowVariantList() { var out = []; activeProducts().forEach(function (p) { lowVariants(p).forEach(function (v) { out.push({ p: p, v: v }); }); }); return out; }
      function isLow(p) { return lowVariants(p).length > 0; }
      function lowProducts() { return activeProducts().filter(isLow); }
      function stockPill(p) {
        if (prodStock(p) <= 0) return '<span class="pill bad">Agotado</span>';
        if (isLow(p)) { var lv = lowVariants(p)[0]; return '<span class="pill bad">Stock bajo · ' + prodStock(p) + ' pzas (' + esc(lv.label) + ': ' + lv.stock + '/' + lv.min + ')</span>'; }
        return '<span class="pill ok">' + prodStock(p) + ' pzas</span>';
      }
      function statusPill(st) {
        if (st === "Entregado") return '<span class="pill ok">Entregado</span>';
        if (st === "Cancelado") return '<span class="pill bad">Cancelado</span>';
        if (st === "En producción" || st === "En diseño" || st === "Listo") return '<span class="pill warn">' + esc(st) + "</span>";
        return '<span class="pill flat">' + esc(st) + "</span>";
      }
      function clientById(id) { for (var i = 0; i < clients.length; i++) if (clients[i].id === id) return clients[i]; return null; }
      function clientTotal(id) { var t = 0; sales.forEach(function (s) { if (s.clientId === id && s.status !== "Cancelado") t += saleTotal(s); }); return t; }
      function todayInput() { return "2026-12-07"; }
      function fmtFecha(iso) {
        if (!iso) return "";
        var p = iso.split("-");
        return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
      }
      function initials(name) { return name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase(); }

      /* ==================== Fechas ==================== */
      function parseDMY(s) { /* "DD/MM/YYYY" -> Date o null */
        if (!s) return null;
        var p = String(s).split("/");
        if (p.length !== 3) return null;
        var d = new Date(parseInt(p[2], 10), parseInt(p[1], 10) - 1, parseInt(p[0], 10));
        return isNaN(d.getTime()) ? null : d;
      }
      function parseISODate(s) { /* "YYYY-MM-DD" -> Date o null */
        if (!s) return null;
        var p = String(s).split("-");
        if (p.length !== 3) return null;
        var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
        return isNaN(d.getTime()) ? null : d;
      }
      function fmtDMY(d) {
        if (!d) return "";
        var dd = ("0" + d.getDate()).slice(-2), mm = ("0" + (d.getMonth() + 1)).slice(-2);
        return dd + "/" + mm + "/" + d.getFullYear();
      }
      function dateKey(d) {
        if (!d) return "";
        var dd = ("0" + d.getDate()).slice(-2), mm = ("0" + (d.getMonth() + 1)).slice(-2);
        return d.getFullYear() + "-" + mm + "-" + dd;
      }
      function addDays(d, n) { var c = new Date(d.getTime()); c.setDate(c.getDate() + n); return c; }
      function todayDate() { return parseISODate(todayInput()) || new Date(); }
      /* Fecha a más tardar de un pedido: su fecha de entrega; si no tiene,
         su fecha de venta (pedidos entregados #1-#3: 20, 21 y 22/11/2026). */
      function saleDueDate(s) {
        if (s.entrega) { var d = parseDMY(s.entrega); if (d) return d; }
        if (s.fecha) { var f = parseISODate(s.fecha); if (f) return f; }
        return null;
      }
      function saleDueKey(s) { var d = saleDueDate(s); return d ? dateKey(d) : ""; }
      /* Tiempo estimado de entrega (aproximado, regla sencilla y etiquetada):
         producto normal 1-2 días, personalizado 3-5 días, desde hoy. */
      function estimateDelivery(personalizado) {
        var t = todayDate();
        var min = personalizado ? 3 : 1, max = personalizado ? 5 : 2;
        return { min: min, max: max, from: addDays(t, min), to: addDays(t, max),
          label: personalizado ? "3 a 5 días (aproximado)" : "1 a 2 días (aproximado)" };
      }

      /* ==================== Cuentas ==================== */
      function findAccount(email) {
        var e = String(email || "").trim().toLowerCase();
        for (var i = 0; i < accounts.length; i++) if (accounts[i].email.toLowerCase() === e) return accounts[i];
        return null;
      }
      function accountPass(a) { return passOverrides[a.email.toLowerCase()] || a.pass; }
      function setAccountPass(email, newPass) {
        var a = findAccount(email); if (!a) return false;
        var isDemo = DEMO_ACCOUNTS.some(function (d) { return d.email.toLowerCase() === a.email.toLowerCase(); });
        if (isDemo) passOverrides[a.email.toLowerCase()] = newPass;
        else a.pass = newPass;
        saveState();
        return true;
      }
      function myClient() { return state.clientId ? clientById(state.clientId) : null; }
      function mySales() { return sales.filter(function (s) { return s.clientId === state.clientId; }); }

      /* ==================== Carrito del cliente (punto 1) ================
         El cliente agrega productos desde Productos y desde Personalizar;
         el carrito vive en sessionStorage (state.clientCart) y se ve con
         el icono de la nav (contador). Al confirmar se crea UN solo pedido
         en "Recibido" con todos los artículos y el anticipo si es
         personalizado. El stock se descuenta SOLO al entregar (RF11): el
         pedido nuevo en Recibido NO descuenta stock hasta entregarse. */
      function cartItems() { return state.clientCart || []; }
      function cartCount() { var n = 0; cartItems().forEach(function (it) { n += it.qty; }); return n; }
      function cartTotal() { var t = 0; cartItems().forEach(function (it) { var p = prod(it.pid); if (p) t += p.price * it.qty; }); return t; }
      function cartHasPersonalized() { return cartItems().some(function (it) { return !!it.pers; }); }
      function cartEstimate() { return estimateDelivery(cartHasPersonalized()); }
      function cartAdd(pid, vid, qty, pers) {
        var p = prod(pid); if (!p || p.deleted) return false;
        var v = findVariant(p, vid) || (p.variants || [])[0];
        if (!v) return false;
        qty = Math.max(1, qty || 1);
        var found = null;
        cartItems().forEach(function (it) { if (!it.pers && it.pid === pid && it.vid === v.vid) found = it; });
        var inCart = found ? found.qty : 0;
        if (inCart + qty > v.stock) { toast("Stock insuficiente de " + p.name + " (" + v.label + "): quedan " + v.stock + " pzas.", true); return false; }
        if (found) found.qty += qty;
        else state.clientCart.push({ pid: pid, vid: v.vid, qty: qty, pers: pers || null });
        saveState(); renderCartBadge();
        toast(p.name + " agregado al carrito.");
        return true;
      }
      function cartSetQty(i, qty) {
        var it = cartItems()[i]; if (!it) return;
        var p = prod(it.pid); var v = findVariant(p, it.vid);
        qty = Math.max(0, parseInt(qty, 10) || 0);
        if (qty === 0) { cartRemove(i); return; }
        if (v && qty > v.stock) { toast("Stock insuficiente de " + p.name + " (" + v.label + "): quedan " + v.stock + " pzas.", true); return; }
        it.qty = qty; saveState(); renderCartBadge();
        if (state.view === "cliente-carrito") { renderView("cliente-carrito"); renderNav(); }
      }
      function cartRemove(i) {
        var it = cartItems()[i];
        state.clientCart.splice(i, 1); saveState(); renderCartBadge();
        if (state.view === "cliente-carrito") { renderView("cliente-carrito"); renderNav(); }
        if (it) { var p = prod(it.pid); toast((p ? p.name : "Producto") + " quitado del carrito."); }
      }
      function cartClear() { state.clientCart = []; saveState(); renderCartBadge(); }
      function homeAddToCart(pid) { cartAdd(pid, null, 1, null); }
      /* Contador del carrito en la nav pública, en la topbar y en el menú
         del cliente: se actualiza al agregar, quitar o confirmar. */
      function renderCartBadge() {
        var n = cartCount();
        ["cartBadge", "sideCartBadge", "homeCartBadge", "navCartCount"].forEach(function (id) {
          var el = $(id); if (el) { el.textContent = n; el.style.display = n ? "" : "none"; }
        });
      }
      /* Confirmar el carrito: crea UN solo pedido en "Recibido" con todos
         los artículos (con anticipo si hay personalizados) y vacía el
         carrito. Si no hay sesión de cliente, pide entrar o registrarse. */
      function confirmClientCart() {
        if (!state.loggedIn || state.role !== "cliente") {
          saveState();
          setPending({ action: "confirmCart" });
          setFlash("Inicia sesión o regístrate para confirmar tu pedido.");
          window.location.href = sitePath("paginas/acceso/acceso.html"); return;
        }
        var items = cartItems();
        if (!items.length) { toast("Tu carrito está vacío.", true); return; }
        var anticipo = 0;
        var antEl = $("cartAnticipo");
        if (antEl) anticipo = Math.max(0, parseFloat(antEl.value) || 0);
        var total = cartTotal();
        if (anticipo > total) { showError("El anticipo no puede ser mayor que el total del pedido (" + fmt(total) + ")."); return; }
        for (var i = 0; i < items.length; i++) {
          var p = prod(items[i].pid); var v = findVariant(p, items[i].vid);
          if (v && items[i].qty > v.stock) { showError("Stock insuficiente de " + p.name + " (" + v.label + "): quedan " + v.stock + " pzas."); return; }
        }
        var personalized = cartHasPersonalized();
        var est = estimateDelivery(personalized);
        var folio = "#" + state.nextOrder++;
        var persTxt = "", imgRef = "", imgRefData = "";
        items.forEach(function (it) { if (it.pers && it.pers.imgRef && !imgRef) { imgRef = it.pers.imgRef; imgRefData = it.pers.imgRefData || ""; } });
        items.forEach(function (it) {
          if (it.pers) {
            var pp = prod(it.pid);
            if (persTxt) persTxt += " | ";
            persTxt += pp.name + ": " + (it.pers.text ? "«" + it.pers.text + "»" : "con foto del cliente") + " · " + it.pers.pos + ".";
          }
        });
        sales.push({ folio: folio, clientId: state.clientId, type: personalized ? "Personalizado" : "Normal", status: "Recibido", etapa: 0, anticipo: anticipo, entrega: fmtDMY(est.to), fecha: dateKey(todayDate()), pagado: false, stockDeducted: false, personalizacion: persTxt, imgRef: imgRef, imgRefData: imgRefData, contacto: getPrefs().contact, items: items.map(function (it) { return snapshotItem(it); }) });
        cartClear();
        saveState();
        setFlash("Pedido " + folio + " registrado con " + items.length + (items.length === 1 ? " producto" : " productos") + ". Llegada aproximada entre " + fmtDMY(est.from) + " y " + fmtDMY(est.to) + ". Recoges en tienda. Te contactamos por " + getPrefs().contact + ".");
        window.location.href = sitePath("paginas/cliente/cliente-pedidos.html");
      }

      function defaultPrefs() { return { favCats: [], font: "A", theme: null, contact: "WhatsApp", favs: [] }; }
      function clientEmail() { var a = myAccount(); return a ? String(a.email || "").toLowerCase() : ""; }
      function getPrefs() {
        var p = defaultPrefs();
        if (!state.loggedIn || state.role !== "cliente") return p;
        var email = clientEmail();
        if (!email) return p;
        try {
          var raw = sessionStorage.getItem("lumen_prefs_" + email);
          if (!raw) return p;
          var saved = JSON.parse(raw);
          if (saved && typeof saved === "object") {
            if (Array.isArray(saved.favCats)) p.favCats = saved.favCats.filter(function (c) { return CATEGORIES.indexOf(c) >= 0; });
            if (saved.font === "A-" || saved.font === "A" || saved.font === "A+") p.font = saved.font;
            if (saved.theme === "light" || saved.theme === "dark") p.theme = saved.theme;
            if (saved.contact === "WhatsApp" || saved.contact === "Instagram") p.contact = saved.contact;
            if (Array.isArray(saved.favs)) p.favs = saved.favs.filter(function (id) { return !!prod(id); });
          }
        } catch (e) {}
        return p;
      }
      function savePrefs(p) {
        if (!state.loggedIn || state.role !== "cliente") return;
        var email = clientEmail();
        if (!email) return;
        try { sessionStorage.setItem("lumen_prefs_" + email, JSON.stringify(p || getPrefs())); } catch (e) {}
      }
      function prefFontScale() { var f = getPrefs().font; return f === "A-" ? 0.9 : (f === "A+" ? 1.1 : 1); }
      function fontLabelFor(scale) { return scale <= 0.95 ? "A-" : (scale >= 1.05 ? "A+" : "A"); }
      function setPrefFavCat(cat, on) {
        var prefs = getPrefs();
        var i = prefs.favCats.indexOf(cat);
        if (on && i < 0) prefs.favCats.push(cat);
        if (!on && i >= 0) prefs.favCats.splice(i, 1);
        savePrefs(prefs);
        refreshAfterPref();
      }
      function setPrefTheme(v) {
        var prefs = getPrefs();
        prefs.theme = (v === "dark") ? "dark" : "light";
        savePrefs(prefs);
        applyTheme();
      }
      function setPrefContact(v) {
        var prefs = getPrefs();
        prefs.contact = (v === "Instagram") ? "Instagram" : "WhatsApp";
        savePrefs(prefs);
        toast("Contacto preferido guardado: " + prefs.contact + ".");
      }
      function refreshAfterPref() {
        applyTheme();
        applyFontScale();
        if ($("homeProductGrid")) paintHomeProducts();
        if ($("homeModelos")) paintHomeModelos();
        if ($("view") && (CLIENT_VIEWS.indexOf(state.view) >= 0 || MODULE_VIEWS.indexOf(state.view) >= 0)) { renderView(state.view); renderNav(); }
        paintFavStates();
      }
      function toggleFav(pid, btn) {
        if (!state.loggedIn || state.role !== "cliente") { toast("Inicia sesión para guardar favoritos"); return; }
        var p = prod(pid); if (!p) return;
        var prefs = getPrefs();
        var i = prefs.favs.indexOf(pid);
        if (i >= 0) {
          prefs.favs.splice(i, 1);
          if (btn) { btn.classList.remove("on"); btn.setAttribute("aria-label", "Guardar en favoritos"); }
          toast(p.name + " quitado de favoritos.");
        } else {
          prefs.favs.push(pid);
          if (btn) { btn.classList.add("on"); btn.setAttribute("aria-label", "Quitar de favoritos"); }
          toast(p.name + " guardado en favoritos.");
        }
        savePrefs(prefs);
        paintFavs();
      }
      function favListHTML() {
        var list = getPrefs().favs.map(function (id) { return prod(id); }).filter(function (p) { return !!p && !p.deleted; });
        if (!list.length) return '<p class="muted">Todavía no tienes favoritos. Toca el corazón de un producto en el catálogo o en Modelos para guardarlo aquí.</p>';
        return '<div class="featured">' + list.map(function (p) { return prodCardHTML(p); }).join("") + "</div>";
      }
      function paintFavs() { var el = $("favList"); if (el) el.innerHTML = favListHTML(); }
      function paintFavStates() {
        var prefs = getPrefs();
        var btns = document.querySelectorAll(".fav-btn");
        for (var i = 0; i < btns.length; i++) {
          var m = (btns[i].getAttribute("onclick") || "").match(/toggleFav\((\d+)/);
          if (!m) continue;
          var on = prefs.favs.indexOf(parseInt(m[1], 10)) >= 0;
          btns[i].classList.toggle("on", on);
          btns[i].setAttribute("aria-label", on ? "Quitar de favoritos" : "Guardar en favoritos");
        }
      }
      function prodCardHTML(p) {
        var fav = getPrefs().favs.indexOf(p.id) >= 0;
        return '<article class="prod-card reveal"><div class="ph">' +
          (p.img ? prodImgTag(p, imgContain(p) ? "contain" : "") : '<div class="tile">' + esc(p.name.charAt(0)) + "</div>") +
          '</div><div class="pb"><div class="cat" style="color:' + catColor(p.cat) + '">' + esc(p.cat || "") + " · " + esc(p.sku) + "</div><h3>" + esc(p.name) + "</h3>" +
          (p.desc ? '<p class="pdesc">' + esc(p.desc) + "</p>" : "") +
          (p.personalizable ? '<div class="variant">Personalizable</div>' : '<div class="variant">Sin personalización</div>') +
          '<div class="foot"><span class="price">' + fmt(p.price) + "</span></div>" +
          '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn small" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '?pid=' + p.id + '">' + (p.personalizable ? "Personalizar" : "Vista previa") + '</a><button class="btn small primary" onclick="homeAddToCart(' + p.id + ')">Agregar al carrito</button><button class="fav-btn' + (fav ? " on" : "") + '" type="button" aria-label="' + (fav ? "Quitar de favoritos" : "Guardar en favoritos") + '" onclick="toggleFav(' + p.id + ', this)">♥</button></div></div></article>';
      }
      function sortByFavCats(list) {
        var favs = getPrefs().favCats;
        if (!favs.length) return list.slice();
        return list.slice().sort(function (a, b) {
          var ra = favs.indexOf(a.cat) >= 0 ? CATEGORIES.indexOf(a.cat) : CATEGORIES.length + CATEGORIES.indexOf(a.cat);
          var rb = favs.indexOf(b.cat) >= 0 ? CATEGORIES.indexOf(b.cat) : CATEGORIES.length + CATEGORIES.indexOf(b.cat);
          return ra - rb;
        });
      }
      function prefSectionHTML() {
        var prefs = getPrefs();
        var chips = CATEGORIES.map(function (c) {
          return '<label><input type="checkbox"' + (prefs.favCats.indexOf(c) >= 0 ? " checked" : "") + ' onchange="setPrefFavCat(\'' + c + '\', this.checked)" /><span class="chip">' + esc(c) + "</span></label>";
        }).join("");
        var theme = prefs.theme || "light";
        return '<div class="pref-section"><h3>Mis preferencias</h3><p class="card-sub">Se guardan en tu cuenta y se aplican al momento.</p>' +
          '<label>Categorías favoritas</label><div class="pref-chips">' + chips + '</div>' +
          '<label style="margin-top:14px">Tamaño del texto</label><div class="font-ctl" role="group" aria-label="Tamaño del texto">' +
          '<button type="button" onclick="setFontScale(-0.1)" aria-label="Texto más pequeño">A−</button>' +
          '<button type="button" onclick="resetFontScale()" aria-label="Tamaño de texto normal">A</button>' +
          '<button type="button" onclick="setFontScale(0.1)" aria-label="Texto más grande">A+</button></div>' +
          '<label style="margin-top:14px" for="prefTheme">Tema</label><select id="prefTheme" onchange="setPrefTheme(this.value)"><option value="light"' + (theme === "light" ? " selected" : "") + '>Claro</option><option value="dark"' + (theme === "dark" ? " selected" : "") + '>Oscuro</option></select>' +
          '<label style="margin-top:14px">Contacto preferido</label><div id="prefContact" role="radiogroup" aria-label="Contacto preferido">' +
          '<label style="display:inline-flex;align-items:center;gap:6px;margin-right:16px"><input type="radio" name="prefContact" value="WhatsApp"' + (prefs.contact === "WhatsApp" ? " checked" : "") + ' onchange="setPrefContact(this.value)" /> WhatsApp</label>' +
          '<label style="display:inline-flex;align-items:center;gap:6px"><input type="radio" name="prefContact" value="Instagram"' + (prefs.contact === "Instagram" ? " checked" : "") + ' onchange="setPrefContact(this.value)" /> Instagram</label></div>' +
          '<p class="card-sub" style="margin:10px 0 0">Te contactamos por ahí sobre tus pedidos.</p></div>';
      }

      /* ============ Persistencia en sessionStorage (multipágina) ======
         El prototipo es estático y no tiene servidor: lo que se crea o
         cambia (pedidos, clientes, productos, cuentas registradas) se
         guarda en sessionStorage para que sobreviva al cambiar de página
         mientras la pestaña siga abierta. Al cerrar la pestaña se borra y
         vuelve a cargar los datos de ejemplo del documento. Las fotos
         subidas como blob: no sobreviven al JSON, así que se guardan sin
         imagen (el pedido conserva su texto de personalización). */
      var STATE_KEY = "lumen_state";
      function saveState() {
        var cleanProducts = products.map(function (p) {
          var c = {}; for (var k in p) c[k] = p[k];
          if (typeof c.img === "string" && c.img.indexOf("blob:") === 0) c.img = null;
          return c;
        });
        function payload(salesData, cartData) {
          return JSON.stringify({ sales: salesData, clients: clients, users: users, termAcceptances: termAcceptances,
            movements: movements, products: cleanProducts, registeredAccounts: registeredAccounts,
            passOverrides: passOverrides, nextOrder: state.nextOrder, nextClient: state.nextClient,
            nextProduct: state.nextProduct, suppliers: suppliers, clientCart: cartData,
            nextVariant: state.nextVariant, nextSupplier: state.nextSupplier });
        }
        try { sessionStorage.setItem(STATE_KEY, payload(sales, state.clientCart)); } catch (e) {
          try { sessionStorage.setItem(STATE_KEY, payload(stripImgRefData(sales), stripImgRefData(state.clientCart))); } catch (e2) {}
        }
      }
      function loadState() {
        var raw = null;
        try { raw = sessionStorage.getItem(STATE_KEY); } catch (e) { return; }
        if (!raw) return;
        try {
          var s = JSON.parse(raw);
          if (s.sales) sales = s.sales;
          if (s.clients) clients = s.clients;
          if (s.users) users = s.users;
          if (s.termAcceptances) termAcceptances = s.termAcceptances;
          if (s.movements) movements = s.movements;
          if (s.products) products = s.products;
          if (s.registeredAccounts) registeredAccounts = s.registeredAccounts;
          if (s.passOverrides) passOverrides = s.passOverrides;
          if (s.nextOrder) state.nextOrder = s.nextOrder;
          if (s.nextClient) state.nextClient = s.nextClient;
          if (s.nextProduct) state.nextProduct = s.nextProduct;
          if (s.suppliers) suppliers = s.suppliers;
          if (s.clientCart) state.clientCart = s.clientCart;
          if (s.nextVariant) state.nextVariant = s.nextVariant;
          if (s.nextSupplier) state.nextSupplier = s.nextSupplier;
          sales.forEach(function (sv) { (sv.items || []).forEach(function (it) { if (it.price == null) { var pp = prod(it.pid); if (pp) { it.name = pp.name; it.sku = pp.sku; it.cat = pp.cat; it.price = pp.price; } } }); });
          accounts = DEMO_ACCOUNTS.slice().concat(registeredAccounts);
        } catch (e) {}
      }

      var ICONS = {
        panel: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="9" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="5.5" rx="1.5"/><rect x="13.5" y="12" width="7.5" height="9" rx="1.5"/><rect x="3" y="15.5" width="7.5" height="5.5" rx="1.5"/></svg>',
        catalogo: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5 6.2 3h11.6L20 7.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z"/><path d="M4 7.5h16M9.5 11a2.5 2.5 0 0 0 5 0"/></svg>',
        inventario: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/></svg>',
        clientes: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 15.4c1.1.8 1.8 2 2 3.6"/></svg>',
        pedidos: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg>',
        reportes: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3M20 16V6"/></svg>',
        usuarios: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.4 3.4-5.2 7-5.2s6.3 1.8 7 5.2"/><path d="M19 4.5v3M17.5 6h3"/></svg>',
        cumplimiento: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8z"/><path d="m9 11.6 2.2 2.2 4-4.2"/></svg>',
        basedatos: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13"/><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8"/></svg>',
        bell: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 13.5 6 9.5"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/></svg>',
        logout: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9"/></svg>',
        search: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
        alert: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 2.8 20h18.4z"/><path d="M12 10v4M12 17.2v.3"/></svg>',
        download: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M4 20h16"/></svg>',
        x: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
        calendario: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
        "cliente-panel": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.4 3.4-5.2 7-5.2s6.3 1.8 7 5.2"/></svg>',
        "cliente-pedidos": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/></svg>',
        "cliente-calendario": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
        "cliente-personalizar": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/></svg>',
        "cliente-cuenta": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.4 3.4-5.2 7-5.2s6.3 1.8 7 5.2"/></svg>',
        "cliente-historial": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
        "cliente-carrito": '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.4a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
        proveedores: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-5 9 5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 8l9 5 9-5M9 21v-8h6v8"/></svg>',
        whatsapp: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
        pin: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'
      };

      /* Menú completo del sistema (personal): los 10 módulos, en este orden.
         La vista de administradora los muestra todos; la de empleado
         filtra los que están en ADMIN_ONLY_VIEWS (ver navItems).
         Cumplimiento ya NO es módulo del personal: la lista de 35 normas
         es para usuarios nuevos y clientes (página pública). */
      var NAV_ALL = [
        { key: "panel", label: "Panel", title: "Panel principal" },
        { key: "catalogo", label: "Catálogo", title: "Catálogo de productos" },
        { key: "inventario", label: "Inventario", title: "Inventario" },
        { key: "clientes", label: "Clientes", title: "Clientes" },
        { key: "pedidos", label: "Pedidos", title: "Pedidos" },
        { key: "reportes", label: "Reportes", title: "Reportes" },
        { key: "calendario", label: "Calendario", title: "Calendario" },
        { key: "proveedores", label: "Proveedores", title: "Proveedores" },
        { key: "usuarios", label: "Usuarios", title: "Usuarios y roles" },
        { key: "basedatos", label: "Base de datos", title: "Base de datos" }
      ];
      /* Menú propio del cliente: pedir, consultar sus pedidos y pagar,
         ver su historial de compras, su calendario, personalizar y ver
         su cuenta. No ve módulos del personal (inventario, clientes,
         base de datos, reportes). */
      var CLIENT_NAV = [
        { key: "cliente-panel", label: "Mi panel", title: "Mi panel" },
        { key: "cliente-pedidos", label: "Mis pedidos", title: "Mis pedidos" },
        { key: "cliente-historial", label: "Historial", title: "Historial de compras" },
        { key: "cliente-calendario", label: "Calendario", title: "Calendario" },
        { key: "cliente-personalizar", label: "Personalizar", title: "Personalizar mi pedido" },
        { key: "cliente-cuenta", label: "Mi cuenta", title: "Mi cuenta" }
      ];
      /* Módulos que solo existen en la vista de administradora:
         el empleado no los ve en el menú ni puede entrar a ellos. */
      var ADMIN_ONLY_VIEWS = ["proveedores", "usuarios", "basedatos"];
      function navItems() {
        if (state.role === "admin") return NAV_ALL;
        if (state.role === "cliente") return CLIENT_NAV;
        return NAV_ALL.filter(function (n) { return ADMIN_ONLY_VIEWS.indexOf(n.key) < 0; });
      }
      /* Archivo HTML de cada vista, relativo a la raíz del sitio
         (punto 1). viewFile() le antepone sitePath() según la
         profundidad de la página actual. */
      var VIEW_FILE = {
        "cliente-panel": "paginas/cliente/cliente.html",
        "cliente-pedidos": "paginas/cliente/cliente-pedidos.html",
        "cliente-historial": "paginas/cliente/cliente-historial.html",
        "cliente-carrito": "paginas/cliente/carrito.html",
        "cliente-calendario": "paginas/cliente/cliente-calendario.html",
        "cliente-personalizar": "paginas/cliente/cliente-personalizar.html",
        "cliente-cuenta": "paginas/cliente/cliente-cuenta.html",
        "proveedores": "paginas/sistema/proveedores.html",
        "privacidad": "paginas/publicas/privacidad.html",
        "terminos": "paginas/publicas/terminos.html",
        "cumplimiento": "paginas/publicas/cumplimiento.html",
        "404": "paginas/publicas/404.html"
      };
      function viewFile(view) {
        if (VIEW_FILE[view]) return sitePath(VIEW_FILE[view]);
        return sitePath("paginas/sistema/" + view + ".html");
      }

      /* Pantallas hijas: a qué módulo del menú pertenecen y su título superior */
      var SUBVIEWS = {
        "prod-nuevo": { parent: "catalogo", title: "Nuevo producto" },
        "prod-detalle": { parent: "catalogo", title: "Detalle de producto" },
        "prod-editar": { parent: "catalogo", title: "Editar producto" },
        "mov-nuevo": { parent: "inventario", title: "Registrar movimiento" },
        "cli-nuevo": { parent: "clientes", title: "Nuevo cliente" },
        "cli-detalle": { parent: "clientes", title: "Detalle de cliente" },
        "cli-editar": { parent: "clientes", title: "Editar cliente" },
        "ped-nuevo": { parent: "pedidos", title: "Nuevo pedido" },
        "ped-detalle": { parent: "pedidos", title: "Detalle de pedido" },
        "db-tabla": { parent: "basedatos", title: "Tabla de la base de datos" },
        "cli-ped-detalle": { parent: "cliente-pedidos", title: "Detalle de mi pedido" },
        "privacidad": { parent: "privacidad", title: "Aviso de privacidad" },
        "terminos": { parent: "terminos", title: "Términos y condiciones" }
      };
      function parentOf(view) { return SUBVIEWS[view] ? SUBVIEWS[view].parent : view; }

      /* ==================== Vistas por rol ====================
         Tres roles (RF19, RF20 + cliente):
         - Administradora (Ana Patricia Reyes Molina): menú completo con
           los 10 módulos y puede gestionar usuarios y revisar cuentas.
         - Empleado: 7 módulos de operación (Panel, Catálogo, Inventario,
           Clientes, Pedidos, Reportes y Calendario); no gestiona usuarios
           ni ve la Base de datos.
         - Cliente: su propio menú (Mi panel, Mis pedidos, Calendario,
           Personalizar y Mi cuenta); pide, consulta y paga sus pedidos. */
      function currentUser() {
        if (state.role === "admin") return { name: "Ana Patricia Reyes Molina", initials: "AR", sub: "Administradora" };
        if (state.role === "cliente") {
          var c = myClient();
          var name = c ? c.name : "Cliente";
          return { name: name, initials: initials(name), sub: "Cliente" };
        }
        return { name: "Empleado", initials: "EM", sub: "Empleado" };
      }
      function currentUserName() { return currentUser().name; }
      /* Cambiar de rol (desde el acceso o desde el menú lateral):
         se reconstruye el menú y, si la pantalla actual es de un módulo
         que el nuevo rol no puede ver, se regresa al Panel. */
      /* Cambiar de rol (punto 5): el rol sale SOLO de la cuenta con la
         que se inició sesión; un usuario nunca puede subir su propio rol.
         El selector existe solo para la administradora y solo para
         previsualizar como Empleado (baja de Admin a Empleado). Al salir
         de la vista previa se vuelve al rol real de Administradora.
         Cualquier intento de elevar el rol (también desde la consola, con
         setRole("admin") siendo empleado o cliente) se ignora. */
      function setRole(role) {
        var real = state.realRole || state.role;
        if (role === real) {
          if (state.preview) {
            state.preview = false; state.role = real; saveSession();
            toast("Vista previa terminada: volviste a tu vista de administradora.");
          }
          var ls = $("loginRole"); if (ls) ls.value = real;
          go(state.view);
          return;
        }
        if (real === "admin" && role === "empleado") {
          state.preview = true; state.role = "empleado"; saveSession();
          /* Si la vista actual es de un módulo que el empleado no puede
             ver, go() redirige al Panel con el aviso; si no, re-renderiza. */
          go(state.view);
          toast("Vista previa: estás viendo el sistema como Empleado. Tu rol real sigue siendo Administradora.");
          return;
        }
        toast("No puedes cambiar a ese rol: tu cuenta es de " + (real === "admin" ? "administradora" : real === "empleado" ? "empleado" : "cliente") + ".", true);
        var sel = $("sideRoleSelect"); if (sel) sel.value = state.role;
        var ls2 = $("loginRole"); if (ls2) ls2.value = real;
      }

      /* Menú con enlaces reales (<a href="*.html">) y modo sin sesión: si
         una página legal se abre sin entrar, el menú no muestra los
         módulos sino un aviso con el botón Entrar. El menú es por rol:
         personal (admin 10 / empleado 7) o cliente (6 + carrito). */
      function renderNav() {
        document.body.classList.toggle("role-cliente", state.role === "cliente");
        if (state.role === "cliente") return;
        var srs = $("sideRoleSelect"); if (srs) srs.value = state.role;
        var low = lowVariantList().length;
        var current = parentOf(state.view);
        /* El logo del menú lleva al inicio de cada rol: panel del personal
           o Mi panel del cliente. */
        var homeHref = state.role === "cliente" ? sitePath("paginas/cliente/cliente.html") : sitePath("paginas/sistema/panel.html");
        var wm = document.querySelector(".sidebar .wordmark");
        if (wm) wm.setAttribute("href", homeHref);
        var bm = document.querySelector(".topbar .brand-mini");
        if (bm) bm.setAttribute("href", homeHref);
        var sideNav = $("sideNav");
        if (sideNav) {
          if (!state.loggedIn) {
            sideNav.innerHTML = '<div class="side-login-note"><p>Inicia sesión para ver los módulos del sistema.</p><a class="btn primary" href="' + sitePath("paginas/acceso/acceso.html") + '">Entrar</a></div>';
          } else {
            sideNav.innerHTML = navItems().map(function (n) {
              var badge = (n.key === "inventario" && low > 0) ? '<span class="badge">' + low + "</span>" : "";
              return '<a class="nav-item' + (current === n.key ? " active on" : "") + '" href="' + viewFile(n.key) + '">' + ICONS[n.key] + "<span>" + n.label + "</span>" + badge + "</a>";
            }).join("") + (state.role === "cliente" ? '<a class="nav-item' + (current === "cliente-carrito" ? " active on" : "") + '" href="' + sitePath("paginas/cliente/carrito.html") + '">' + ICONS["cliente-carrito"] + '<span>Carrito</span><span class="badge cart-badge" id="sideCartBadge"' + (cartCount() ? "" : ' style="display:none"') + ">" + cartCount() + "</span></a>" : "");
          }
        }
        var bottomNav = $("bottomNav");
        if (bottomNav) {
          if (!state.loggedIn) { bottomNav.innerHTML = ""; }
          else {
            bottomNav.innerHTML = navItems().map(function (n) {
              var badge = (n.key === "inventario" && low > 0) ? '<span class="badge">' + low + "</span>" : "";
              return '<a class="' + (current === n.key ? "active on" : "") + '" href="' + viewFile(n.key) + '">' + ICONS[n.key] + "<span>" + n.label + "</span>" + badge + "</a>";
            }).join("");
          }
        }
        var bell = $("bellBtn");
        if (bell) {
          bell.innerHTML = ICONS.bell + (low > 0 ? '<span class="bdot">' + low + "</span>" : "");
          /* La campana de stock es del personal: el cliente no la ve. */
          bell.style.display = (state.loggedIn && state.role !== "cliente") ? "" : "none";
        }
        var topEntrar = $("topEntrarBtn");
        if (topEntrar) topEntrar.style.display = state.loggedIn ? "none" : "";
        /* La tarjeta de usuario del menú y el selector de rol reflejan el rol activo */
        var cu = currentUser();
        var sa = $("sideAvatar"); if (sa) sa.textContent = cu.initials;
        var sun = $("sideUserName"); if (sun) sun.textContent = cu.name;
        var sur = $("sideUserRole"); if (sur) sur.textContent = cu.sub;
        var srs = $("sideRoleSelect"); if (srs) srs.value = state.role;
        var srn = $("sideRoleNote");
        if (srn) srn.textContent = state.role === "admin"
          ? "Menú completo: los 10 módulos del sistema."
          : "7 módulos de operación: sin Proveedores, Usuarios ni Base de datos.";
        var tt = $("topTitle");
        if (tt) {
          if (SUBVIEWS[state.view]) tt.textContent = SUBVIEWS[state.view].title;
          else {
            var t = navItems().filter(function (n) { return n.key === state.view; })[0];
            tt.textContent = t ? t.title : "Lumen";
          }
        }
      }

      /* Sub-vistas que se renderizan DENTRO de su módulo, sin cambiar de
         página: el detalle o el formulario se abre en la página del módulo
         al que pertenece (catálogo, inventario, clientes, pedidos o base
         de datos). El aviso de privacidad y los términos NO están aquí:
         tienen su propia página (privacidad.html / terminos.html). */
      var IN_PLACE_VIEWS = ["prod-nuevo", "prod-detalle", "prod-editar", "mov-nuevo", "cli-nuevo", "cli-detalle", "cli-editar", "ped-nuevo", "ped-detalle", "db-tabla", "cli-ped-detalle"];

      /* Clave de la página actual, declarada en <body data-view="..."> */
      function pageKey() { return (document.body && document.body.dataset.view) || ""; }

      /* Pinta una vista en el <main id="view"> de la página actual, con
         los mismos datos y la misma lógica que antes. */
      function renderView(view) {
        state.view = view;
        var v = $("view");
        if (view === "panel") v.innerHTML = viewPanel();
        else if (view === "catalogo") { v.innerHTML = viewCatalogo(); paintCatalogGrid(); }
        else if (view === "inventario") { v.innerHTML = viewInventario(); paintInvTable(); }
        else if (view === "clientes") { v.innerHTML = viewClientes(); paintClients(); }
        else if (view === "pedidos") { v.innerHTML = viewPedidos(); paintSales(); }
        else if (view === "reportes") v.innerHTML = viewReportes();
        else if (view === "usuarios") { v.innerHTML = viewUsuarios(); paintTermsLog(); }
        else if (view === "cumplimiento") v.innerHTML = viewCumplimiento();
        else if (view === "basedatos") v.innerHTML = viewBaseDatos();
        else if (view === "db-tabla") v.innerHTML = viewDbTabla();
        else if (view === "privacidad") v.innerHTML = viewPrivacidad();
        else if (view === "prod-nuevo") v.innerHTML = viewProdNuevo();
        else if (view === "prod-detalle") v.innerHTML = viewProdDetalle();
        else if (view === "prod-editar") v.innerHTML = viewProdEditar();
        else if (view === "mov-nuevo") { v.innerHTML = viewMovNuevo(); paintMovVariants(); }
        else if (view === "cli-nuevo") v.innerHTML = viewCliNuevo();
        else if (view === "cli-detalle") v.innerHTML = viewCliDetalle();
        else if (view === "cli-editar") v.innerHTML = viewCliEditar();
        else if (view === "ped-nuevo") { v.innerHTML = viewPedNuevo(); paintPedCart(); }
        else if (view === "ped-detalle") v.innerHTML = viewPedDetalle();
        else if (view === "calendario") v.innerHTML = viewCalendario();
        else if (view === "cliente-panel") v.innerHTML = viewClientePanel();
        else if (view === "cliente-pedidos") v.innerHTML = viewClientePedidos();
        else if (view === "cliente-historial") v.innerHTML = viewClienteHistorial();
        else if (view === "cliente-carrito") v.innerHTML = viewClienteCarrito();
        else if (view === "proveedores") v.innerHTML = viewProveedores();
        else if (view === "cliente-calendario") v.innerHTML = viewClienteCalendario();
        else if (view === "cliente-personalizar") { v.innerHTML = viewClientePersonalizar(); paintPersPreview(); }
        else if (view === "cliente-cuenta") v.innerHTML = viewClienteCuenta();
        else if (view === "cli-ped-detalle") v.innerHTML = viewClientePedidoDetalle();
        if (v) {
          if (state.preview) v.insertAdjacentHTML("afterbegin", previewBannerHTML());
          animateCounters();
          wireReveal();
        }
        window.scrollTo(0, 0);
      }

      function go(view) {
        /* Red de seguridad de persistencia: lo que se haya creado o
           cambiado antes de navegar queda guardado en sessionStorage. */
        saveState();
        /* Control de acceso por rol. El aviso no puede mostrarse con toast
           porque el toast no sobrevive a la navegación: queda guardado como
           mensaje flash en sessionStorage y se muestra al cargar la página
           destino. Cumplimiento, privacidad y términos son páginas
           públicas: se pueden consultar en cualquier rol. */
        var isClientView = CLIENT_VIEWS.indexOf(view) >= 0 || CLIENT_VIEWS.indexOf(parentOf(view)) >= 0;
        var isStaffView = MODULE_VIEWS.indexOf(view) >= 0 || MODULE_VIEWS.indexOf(parentOf(view)) >= 0;
        if (isClientView && view !== "cliente-carrito") {
          if (!state.loggedIn) { var pq = ""; try { pq = window.location.search || ""; } catch (e) { pq = ""; } setPending({ view: view, query: pq }); setFlash("Inicia sesión con tu cuenta de cliente para entrar a tu cuenta (o regístrate si aún no tienes)."); window.location.href = sitePath("paginas/acceso/acceso.html"); return; }
          if (state.role !== "cliente") { setFlash("Esa vista es de cliente. Estás viendo el sistema como " + (state.role === "admin" ? "administradora" : "empleado") + "."); window.location.href = sitePath("paginas/sistema/panel.html"); return; }
        } else if (isStaffView) {
          if (!state.loggedIn) { setFlash("Inicia sesión para entrar al sistema."); window.location.href = sitePath("paginas/acceso/acceso.html"); return; }
          if (state.role === "cliente") { setFlash("Esa vista es del personal de la tienda. Estás en tu cuenta de cliente."); window.location.href = sitePath("index.html"); return; }
          else if (state.role !== "admin" && ADMIN_ONLY_VIEWS.indexOf(parentOf(view)) >= 0) {
            setFlash("Tu rol de empleado no permite entrar a ese módulo: solo lo ve la administradora.");
            view = "panel";
          }
          else if (state.role !== "admin" && view === "prod-editar") {
            setFlash("Solo la administradora puede editar productos.");
            view = "catalogo";
          }
        }
        if (IN_PLACE_VIEWS.indexOf(view) >= 0) {
          if (parentOf(view) === pageKey()) { renderView(view); renderNav(); return; }
          /* La sub-vista vive en otro módulo: se navega a la página de ese
             módulo y al cargar se reabre con los datos ya elegidos
             (producto, cliente, pedido o movimiento). */
          setPending({ view: view, detailPid: state.detailPid, detailCid: state.detailCid,
            detailFolio: state.detailFolio, movPid: state.movPid, pedStep: state.pedStep,
            pedClient: state.pedDraft.clientId, pedType: state.pedDraft.type,
            newSale: view === "ped-nuevo" });
          window.location.href = viewFile(parentOf(view));
          return;
        }
        /* Vista de nivel superior (módulo, vista de cliente o legal): si ya
           es la página actual se re-renderiza en su sitio; si no, se
           navega a ella. */
        if (view === pageKey()) { renderView(view); renderNav(); return; }
        window.location.href = viewFile(view);
      }

      var toastTimer = null;
      /* Mensajes de éxito y error con aria-live (punto 5): el error se
         anuncia con role="alert" (assertive) y el éxito con role="status". */
      function toast(msg, bad) {
        var t = $("toast");
        if (!t) return;
        t.textContent = msg;
        t.setAttribute("aria-live", bad ? "assertive" : "polite");
        t.setAttribute("role", bad ? "alert" : "status");
        t.className = bad ? "show bad" : "show";
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.className = ""; }, 3400);
      }

      /* Aparición suave al hacer scroll (punto 10): las tarjetas con
         .reveal se muestran cuando entran en pantalla. Sin
         IntersectionObserver, o con movimiento reducido, se muestran
         todas de inmediato. */
      function wireReveal() {
        var els = document.querySelectorAll(".reveal:not(.in)");
        if (!els.length) return;
        var reduce = false;
        try { reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
        if (reduce || typeof IntersectionObserver !== "function") { els.forEach(function (el) { el.classList.add("in"); }); return; }
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
        }, { threshold: 0.12 });
        els.forEach(function (el) { io.observe(el); });
      }
      /* Contadores animados de los KPIs del panel (punto 10): solo los
         valores de conteo (data-count); los importes en dinero no se
         animan. Con movimiento reducido, el valor final va directo. */
      function animateCounters() {
        var els = document.querySelectorAll(".kpi .k-value[data-count]");
        if (!els.length) return;
        var reduce = false;
        try { reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
        els.forEach(function (el) {
          var target = parseInt(el.getAttribute("data-count"), 10) || 0;
          if (reduce || typeof requestAnimationFrame !== "function") { el.textContent = String(target); return; }
          var start = null, dur = 450;
          el.textContent = "0";
          var step = function (ts) {
            if (start === null) start = ts;
            var p = Math.min(1, (ts - start) / dur);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 2))));
            if (p < 1) requestAnimationFrame(step); else el.textContent = String(target);
          };
          requestAnimationFrame(step);
        });
      }
      /* Aviso visible de vista previa (punto 5): se muestra arriba del
         contenido mientras la administradora previsualiza como Empleado. */
      function previewBannerHTML() {
        return '<div class="preview-banner" role="status"><strong>Vista previa como Empleado.</strong> Ves el sistema como lo ve un empleado; tu rol real sigue siendo Administradora. <button class="btn small" type="button" onclick="setRole(\'admin\')">Salir de la vista previa</button></div>';
      }
      /* Estado vacío con ilustración y botón de acción (punto 9):
         carrito, pedidos e historial. */
      function emptyStateHTML(img, title, text, action) {
        return '<div class="card empty-state"><img src="' + sitePath("imagenes/" + img) + '" alt="' + esc(title) + '" width="400" height="400" loading="lazy" /><h3>' + esc(title) + '</h3><p class="muted">' + text + "</p>" + (action ? '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">' + action + "</div>" : "") + "</div>";
      }
      /* Estado de carga visible en los formularios (punto 13). */
      function setLoading(btn, label) { if (!btn) return; btn.disabled = true; btn.setAttribute("data-label", btn.textContent); btn.textContent = label; }
      function clearLoading(btn) { if (!btn) return; btn.disabled = false; var l = btn.getAttribute("data-label"); if (l) btn.textContent = l; }

      /* Franja de cookies (punto 3): una línea con Aceptar/Rechazar; la
         elección se guarda en sessionStorage (lumen_cookies), así no
         vuelve a salir al cambiar de página mientras la pestaña siga
         abierta. */
      function showCookieBanner() { var b = $("cookieBanner"); if (state.cookies === null && b) b.classList.add("open"); }
      function cookieChoice(choice) {
        state.cookies = choice;
        saveCookies();
        var b = $("cookieBanner"); if (b) b.classList.remove("open");
        updateWaVisibility();
        toast(choice === "aceptadas" ? "Cookies aceptadas. Solo se usa la cookie técnica de sesión." : "Cookies rechazadas. Solo se conserva la cookie técnica de sesión.");
      }

      /* Visibilidad del botón flotante de WhatsApp (punto 4): SOLO en
         las páginas públicas inicio, productos, modelos y nosotros. No
         aparece en acceso, registro, recuperación, el sistema del
         personal ni el panel del cliente (tampoco en cómo lo manejamos
         ni cumplimiento). Se oculta mientras el banner de cookies está
         abierto para que no se solape con él. */
      function updateWaVisibility() {
        var view = pageKey();
        var show = ["home", "productos", "modelos", "nosotros"].indexOf(view) >= 0;
        var banner = $("cookieBanner");
        if (banner && banner.classList.contains("open")) show = false;
        document.body.classList.toggle("show-wa", show);
      }

      /* Modal con foco atrapado (punto 5): al abrir, el foco entra al
         primer control del modal; Tab no sale de él (wireChrome); al
         cerrar, el foco vuelve a donde estaba. */
      var lastFocused = null;
      function openModal(html) {
        var m = $("modalBox"), b = $("modalBackdrop"); if (!m || !b) return;
        lastFocused = document.activeElement;
        m.innerHTML = html; b.classList.add("open");
        var f = m.querySelector("button, input, select, textarea, a[href]");
        if (f) f.focus();
      }
      function closeModal() {
        var m = $("modalBox"), b = $("modalBackdrop");
        if (b) b.classList.remove("open");
        if (m) m.innerHTML = "";
        if (lastFocused && lastFocused.focus) lastFocused.focus();
        lastFocused = null;
      }

      /* Bitácora de movimientos RF05 (se reutiliza en Inventario, Registrar movimiento y Detalle de producto) */
      function movementsTable(list) {
        var rows = (list || movements).map(function (m) {
          var p = prod(m.pid);
          return "<tr><td class='cell-main'>" + esc(m.fecha || m.date) + "</td><td data-l='Producto'>" + esc(p ? p.name : "—") + "</td><td data-l='Tipo'>" + (m.kind === "Entrada" ? '<span class="pill ok">Entrada</span>' : '<span class="pill flat">Salida</span>') + "</td><td class='num' data-l='Cantidad'>" + (m.kind === "Entrada" ? "+" : "−") + m.qty + "</td><td data-l='Motivo'>" + esc(m.reason) + "</td><td data-l='Usuario'>" + esc(m.user) + "</td></tr>";
        }).join("");
        return '<div class="table-card"><table class="rtable"><thead><tr><th>Fecha / referencia</th><th>Producto</th><th>Tipo</th><th class="num">Cantidad</th><th>Motivo</th><th>Usuario</th></tr></thead><tbody>' +
          (rows || '<tr><td class="empty">Sin movimientos registrados.</td></tr>') + "</tbody></table></div>";
      }
      function screenHead(tag, title, desc, actions) {
        return '<button class="back-link" onclick="go(\'' + parentOf(state.view) + '\')">← Volver</button>' +
          '<div class="screen-head"><div><div class="module-tag">' + tag + "</div><h2>" + title + "</h2><p>" + desc + "</p></div>" +
          (actions ? '<div class="actions">' + actions + "</div>" : "") + "</div>";
      }

      /* ==================== INTERFAZ 2 · PANEL ==================== */
      /* ==================== INTERFAZ 2 · PANEL ====================
         Panel distinto por rol (punto 8): la administradora ve KPIs y
         reportes; el empleado ve primero su cola de trabajo y la
         operación del día. Cada uno con su banda, su acento y su orden
         de secciones. El cliente tiene su propio panel en
         viewClientePanel(). */
      function viewPanel() {
        var low = lowProducts();
        var alerts = low.map(function (p) {
          return '<div class="alert-row">' +
            (p.img ? '<img src="' + sitePath(p.img) + '" alt="' + esc(p.alt || p.name) + '" />' : "") +
            '<div class="grow"><strong>' + esc(p.name) + '</strong><span>Quedan ' + p.stock + " de un mínimo de " + p.min + " · " + esc(p.sku) + "</span></div>" +
            '<button class="btn small" onclick="openEntry(' + p.id + ')">Entrada</button></div>';
        }).join("");
        var roleNote = state.role === "admin" ? "" :
          '<div class="demo-note" style="margin-bottom:16px;background:var(--warn-soft)"><strong>Estás viendo el sistema como empleado.</strong> Tu rol permite trabajar el panel, el catálogo, el inventario, los clientes, los pedidos, los reportes y el calendario. Tu rol <strong>no permite gestionar usuarios ni ver la base de datos</strong>: esos módulos solo aparecen en la vista de la administradora.</div>';
        var isAdmin = state.role === "admin";
        var active = sales.filter(function (s) { return s.status !== "Entregado" && s.status !== "Cancelado"; });
        if (isAdmin) {
          var clientCount = clients.filter(function (c) { return !c.deleted; }).length;
          var kpis =
          '<div class="kpis panel-admin">' +
            '<div class="kpi"><div class="k-label">Ventas entregadas</div><div class="k-value">' + fmt(deliveredTotal()) + '</div><div class="k-sub">' + deliveredSales().length + ' ventas · ' + deliveredUnits() + ' unidades</div></div>' +
            '<div class="kpi"><div class="k-label">Pedidos activos</div><div class="k-value" data-count="' + active.length + '">' + active.length + '</div><div class="k-sub">Sin entregar ni cancelar</div></div>' +
            '<div class="kpi"><div class="k-label">Clientes</div><div class="k-value" data-count="' + clientCount + '">' + clientCount + '</div><div class="k-sub">Clientes registrados</div></div>' +
            '<div class="kpi' + (low.length ? " alert" : "") + '"><div class="k-label">Stock bajo</div><div class="k-value" data-count="' + low.length + '">' + low.length + '</div><div class="k-sub">' + (low.length ? low.map(function (p) { return esc(p.name); }).join(" · ") : "Sin productos bajo el mínimo") + '</div></div>' +
          '</div>';
          var hero = '<div class="hero-card"><h3>Resumen de la tienda</h3><p class="card-sub">Ventas entregadas, pedidos activos, clientes y avisos de stock.</p>' + kpis +
            '<div class="sales-chart"><h3>Ventas por categoría</h3><p class="card-sub">Cómo se reparten los ' + fmt(deliveredTotal()) + ' de ventas entregadas entre los grupos de producto.</p>' + salesChartHTML() +
            '<div style="margin-top:14px"><button class="btn" onclick="go(\'reportes\')">Ver reportes completos</button></div></div></div>';
          var dueSoon = '<div class="due-soon"><h3>Pedidos que vencen pronto</h3><p class="card-sub">Sin entregar, ordenados por su fecha de entrega.</p>' + calendarUpcomingHTML(sales) +
            '<div style="margin-top:12px"><button class="btn small" onclick="go(\'calendario\')">Ver calendario</button></div></div>';
          var lowStock = '<div class="low-stock"><h3>Stock bajo</h3><p class="card-sub">Productos bajo su stock mínimo.</p>' +
            (alerts || '<p class="muted">Ningún producto está bajo su stock mínimo.</p>') +
            '<div style="margin-top:12px"><button class="btn small" onclick="go(\'inventario\')">Ver inventario</button></div></div>';
          var quickLinks = '<div class="quick-links"><h3>Accesos rápidos</h3>' +
            '<button class="btn primary" onclick="openSale()">+ Nuevo pedido</button>' +
            '<button class="btn" onclick="go(\'pedidos\')">Ver pedidos</button>' +
            '<button class="btn" onclick="go(\'reportes\')">Ver reportes</button>' +
            '<button class="btn" onclick="go(\'inventario\')">Ver inventario</button>' +
            '<button class="btn" onclick="go(\'clientes\')">Ver clientes</button></div>';
          return '' + roleNote +
          '<div class="panel-band panel-admin"><div><span class="panel-role">Administradora · Panel de control</span><h2>Panel principal</h2>' +
          '<p>Resumen de la tienda: ventas entregadas, pedidos activos, clientes y avisos de stock.</p></div>' +
          '<div class="actions"><button class="btn primary" onclick="openSale()">+ Nuevo pedido</button></div></div>' +
          '<div class="panel-admin">' + hero +
          '<div class="grid-2">' + dueSoon + lowStock + '</div>' +
          quickLinks + '</div>';
        }
        var toAttend = sales.filter(function (s) { return s.status === "Recibido" || s.status === "En diseño"; });
        var toDeliver = sales.filter(function (s) { return s.status === "Listo"; });
        var queueRows = staffQueueRows(toAttend);
        var deliverRows = staffQueueRows(toDeliver);
        var queueCard = '<div class="work-queue"><h3>Pedidos por atender</h3><p class="card-sub">Recibidos y en diseño: lo que hay que trabajar ahora.</p>' +
          (queueRows ? '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th><th>Cliente</th><th>Estado</th><th>Entrega</th><th class="num">Total</th><th></th></tr></thead><tbody>' + queueRows + '</tbody></table></div>' : '<p class="muted">No hay pedidos por atender.</p>') + '</div>';
        var deliverCard = '<div class="to-deliver"><h3>Por entregar</h3><p class="card-sub">Pedidos listos para entregar al cliente.</p>' +
          (deliverRows ? '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th><th>Cliente</th><th>Estado</th><th>Entrega</th><th class="num">Total</th><th></th></tr></thead><tbody>' + deliverRows + '</tbody></table></div>' : '<p class="muted">No hay pedidos listos para entregar.</p>') + '</div>';
        var invCard = '<div class="inv-alerts"><h3>Alertas de inventario</h3><p class="card-sub">Productos bajo su stock mínimo.</p>' +
          (alerts || '<p class="muted">Ningún producto está bajo su stock mínimo.</p>') + '</div>';
        return '' + roleNote +
        '<div class="panel-band panel-empleado"><div><span class="panel-role">Empleado · Operación del día</span><h2>Panel de operación</h2>' +
        '<p>Tus pedidos por atender, los listos para entregar y las alertas de stock: lo que hay que hacer hoy en la tienda.</p></div>' +
        '<div class="actions"><button class="btn" onclick="go(\'pedidos\')">Ver pedidos</button></div></div>' +
        '<div class="panel-empleado"><button class="btn-new-order" type="button" onclick="openSale()">+ Nuevo pedido</button>' +
        queueCard + deliverCard + invCard + '</div>';
      }
      function staffQueueRows(list) {
        return list.map(function (s) {
          var due = saleDueDate(s);
          return "<tr><td class='cell-main mono'>Pedido " + s.folio + "</td><td data-l='Cliente'>" + esc(clientName(s.clientId)) + "</td><td data-l='Estado'>" + statusPill(s.status) + "</td><td data-l='Entrega'>" + (due ? fmtDMY(due) : "—") + "</td><td class='num' data-l='Total'>" + fmt(saleTotal(s)) + "</td><td data-l='Acciones'><button class='btn small' onclick='openOrderDetail(\"" + s.folio + "\")'>Ver pedido</button></td></tr>";
        }).join("");
      }

      /* ==================== INTERFAZ 3 · CATÁLOGO ==================== */
      function viewCatalogo() {
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 02 · Catálogo</div><h2>Catálogo de productos</h2>' +
        '<p>Los productos registrados, con su SKU, precio y si se pueden personalizar. El stock se consulta y se mueve desde Inventario.</p></div>' +
        '<div class="actions"><button class="btn primary" onclick="openProduct()">+ Nuevo producto</button></div></div>' +
        '<div class="toolbar"><div class="search-box">' + ICONS.search + '<input id="catSearch" type="search" aria-label="Buscar producto por nombre o SKU" placeholder="Buscar por nombre o SKU…" value="' + esc(state.catQuery) + '" oninput="state.catQuery=this.value;paintCatalogGrid()" /></div></div>' +
        '<div class="catalog-grid" id="catalogGrid"></div>';
      }
      function paintCatalogGrid() {
        var q = state.catQuery.trim().toLowerCase();
        var list = activeProducts().filter(function (p) {
          return !q || p.name.toLowerCase().indexOf(q) >= 0 || p.sku.toLowerCase().indexOf(q) >= 0;
        });
        $("catalogGrid").innerHTML = list.length ? list.map(function (p) {
          return '<article class="prod-card reveal"><div class="ph">' +
            (p.img ? prodImgTag(p, imgContain(p) ? "contain" : "") : '<div class="tile">' + esc(p.name.charAt(0)) + "</div>") +
            '</div><div class="pb"><div class="cat" style="color:' + catColor(p.cat) + '">' + esc(p.cat || "") + " · " + esc(p.sku) + "</div><h3>" + esc(p.name) + '</h3>' +
            (p.desc ? '<p class="pdesc">' + esc(p.desc) + "</p>" : "") +
            (p.personalizable ? '<div class="variant">Personalizable</div>' : '<div class="variant">Sin personalización</div>') +
            '<div class="foot"><span class="price">' + fmt(p.price) + "</span>" + stockPill(p) + "</div>" +
            '<button class="btn small" style="margin-top:10px" onclick="openProductDetail(' + p.id + ')">Ver detalle</button></div></article>';
        }).join("") : '<div class="empty">Ningún producto coincide con la búsqueda.</div>';
        wireReveal();
      }

      /* ==================== INTERFAZ 4 · INVENTARIO ==================== */
      function viewInventario() {
        var low = lowVariantList().length;
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 03 · Inventario</div><h2>Inventario</h2>' +
        '<p>Existencias de los ' + activeProducts().length + ' productos del catálogo. Cuando el stock baja del mínimo se marca en rojo y se genera la alerta de stock bajo: hoy solo el Washi tape flores (2 de un mínimo de 5).</p></div>' +
        '<div class="actions"><button class="btn primary" onclick="openMovement()">+ Registrar movimiento</button><button class="btn" onclick="exportInventory()">' + ICONS.download + ' Exportar CSV</button></div></div>' +
        (low ? '<div class="demo-note" style="margin-bottom:16px">' + ICONS.alert.replace('class="ic"', 'class="ic" style="vertical-align:-4px;margin-right:6px"') + "<strong>" + low + (low === 1 ? " variante está" : " variantes están") + ' bajo su stock mínimo.</strong> Hay que registrar una entrada o hacer pedido al proveedor.</div>' : "") +
        '<div class="toolbar"><div class="search-box">' + ICONS.search + '<input id="invSearch" type="search" aria-label="Buscar producto o SKU en el inventario" placeholder="Buscar producto o SKU…" value="' + esc(state.invQuery) + '" oninput="state.invQuery=this.value;paintInvTable()" /></div></div>' +
        '<div id="invTableWrap"></div>' +
        '<div class="card" style="margin-top:16px"><h3>Bitácora de movimientos</h3><p class="card-sub">Entradas y salidas de inventario ligadas al producto, al motivo y al usuario que las registró. Aquí se ven las salidas de los pedidos entregados #1, #2 y #3.</p><div id="movWrap"></div></div>';
      }
      /* Inventario POR VARIANTE (punto 4): una fila por variante, con
         su propio stock y mínimo; la alerta RF04 es por variante. */
      function paintInvTable() {
        var q = state.invQuery.trim().toLowerCase();
        var list = [];
        activeProducts().forEach(function (p) {
          (p.variants || []).forEach(function (v) {
            if (!q || p.name.toLowerCase().indexOf(q) >= 0 || p.sku.toLowerCase().indexOf(q) >= 0 || v.label.toLowerCase().indexOf(q) >= 0) list.push({ p: p, v: v });
          });
        });
        var rows = list.map(function (x) {
          var p = x.p, v = x.v;
          var low = v.stock < v.min;
          var pct = Math.max(0, Math.min(100, Math.round(v.stock / Math.max(v.min * 3, v.stock) * 100)));
          var status = v.stock <= 0 ? '<span class="pill bad">Agotado</span>' : (low ? '<span class="pill bad">Bajo mínimo</span>' : '<span class="pill ok">Correcto</span>');
          return '<tr class="' + (low ? "row-bad" : "") + '"><td class="cell-main">' + esc(p.name) + ' <span class="muted" style="font-size:14px">· ' + esc(v.label) + '</span><br /><span class="mono muted" style="font-size:14px;font-weight:400">' + esc(p.sku) + (p.personalizable ? " · Personalizable" : "") + "</span></td>" +
            "<td data-l='Existencia'><div style='display:flex;align-items:center;gap:10px;justify-content:flex-end'><span class='mono'>" + v.stock + " pzas</span><span class='stockbar'><i class='" + (low ? "low" : "") + "' style='width:" + pct + "%'></i></span></div></td>" +
            "<td class='num' data-l='Mínimo'>" + v.min + " pzas</td>" +
            "<td data-l='Estado'>" + status + "</td>" +
            "<td data-l='Acciones'><div style='display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end'><button class='btn small' onclick='openProductDetail(" + p.id + ")'>Detalle</button><button class='btn small' onclick='openMovement(" + p.id + ")'>Movimiento</button></div></td></tr>";
        }).join("");
        $("invTableWrap").innerHTML = '<div class="table-card"><table class="rtable"><thead><tr><th>Producto · Variante</th><th>Existencia</th><th class="num">Stock mínimo</th><th>Estado</th><th></th></tr></thead><tbody>' +
          (rows || '<tr><td class="empty">Ninguna variante coincide con la búsqueda.</td></tr>') + "</tbody></table></div>";
        $("movWrap").innerHTML = movementsTable();
      }

      /* ==================== INTERFAZ 5 · CLIENTES ==================== */
      function viewClientes() {
        var topClients = clients.filter(function (c) { return !c.deleted; }).sort(function (a, b) { return clientTotal(b.id) - clientTotal(a.id); });
        var topRows = topClients.map(function (c, i) {
          return "<tr><td class='cell-main'>" + (i + 1) + ". " + esc(c.name) + "</td><td class='num' data-l='Pedidos'>" + clientOrders(c.id) + "</td><td class='num' data-l='Total comprado'>" + fmt(clientTotal(c.id)) + "</td></tr>";
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 04 · Clientes</div><h2>Clientes</h2>' +
        '<p>Los 2 clientes del documento del proyecto, con su teléfono y su red social de contacto, y cuántos pedidos tienen.</p></div>' +
        '<div class="actions"><button class="btn" onclick="exportClients()">' + ICONS.download + ' Exportar clientes (CSV)</button><button class="btn primary" onclick="openClient()">+ Nuevo cliente</button></div></div>' +
        '<div class="toolbar"><div class="search-box">' + ICONS.search + '<input id="cliSearch" type="search" aria-label="Buscar cliente" placeholder="Buscar cliente…" value="' + esc(state.cliQuery) + '" oninput="state.cliQuery=this.value;paintClients()" /></div></div>' +
        '<div class="clients-grid" id="clientsGrid"></div>' +
        '<div class="card" style="margin-top:16px"><h3>Top clientes</h3><p class="card-sub">Los clientes que más han comprado en Lumen, ordenados por su total acumulado de pedidos.</p>' +
        '<table class="rtable"><thead><tr><th>Cliente</th><th class="num">Pedidos</th><th class="num">Total comprado</th></tr></thead><tbody>' + topRows + "</tbody></table></div>";
      }
      function paintClients() {
        var q = state.cliQuery.trim().toLowerCase();
        var list = clients.filter(function (c) { return !c.deleted && (!q || c.name.toLowerCase().indexOf(q) >= 0 || (c.social || "").toLowerCase().indexOf(q) >= 0); });
        $("clientsGrid").innerHTML = list.length ? list.map(function (c) {
          var n = clientOrders(c.id);
          return '<article class="client-card"><div class="chead"><div class="avatar">' + initials(c.name) + '</div><div><h3>' + esc(c.name) + '</h3><span class="muted" style="font-size:14px">Cliente de Lumen</span></div></div>' +
            '<div class="cmeta"><div><b>Teléfono:</b> ' + esc(c.phone) + "</div><div><b>Red social:</b> " + esc(c.social) + "</div></div>" +
            '<div class="cfoot"><span><strong style="color:var(--ink)">' + n + "</strong> " + (n === 1 ? "pedido" : "pedidos") + " · <strong style='color:var(--ink)'>" + fmt(clientTotal(c.id)) + '</strong> en total</span></div>' +
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn small" onclick="openClientDetail(' + c.id + ')">Ver detalle</button>' +
            '<button class="btn small primary" onclick="openSale(' + c.id + ')">Nuevo pedido</button></div></article>';
        }).join("") : '<div class="empty">Ningún cliente coincide con la búsqueda.</div>';
      }

      /* ==================== INTERFAZ 6 · PEDIDOS Y VENTAS ==================== */
      function viewPedidos() {
        var seen = [], filters = ["Todas"];
        sales.forEach(function (s) { if (seen.indexOf(s.status) < 0) { seen.push(s.status); filters.push(s.status); } });
        if (filters.indexOf(state.saleFilter) < 0) state.saleFilter = "Todas";
        var chips = filters.map(function (s) {
          return '<button class="chip' + (state.saleFilter === s ? " on" : "") + '" onclick="setSaleFilter(\'' + s + '\')">' + (s === "Todas" ? "Todos" : esc(s)) + "</button>";
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 05 · Pedidos</div><h2>Pedidos</h2>' +
        '<p>Pedidos registrados, con su tipo (normal o personalizado), estado, anticipo y total. Al entregar un pedido el inventario se descuenta solo y, si un producto baja del mínimo, salta la alerta de stock bajo.</p></div>' +
        '<div class="actions"><button class="btn primary" onclick="openSale()">+ Nuevo pedido</button></div></div>' +
        '<div class="toolbar"><div class="chips">' + chips + "</div></div>" +
        '<div id="salesWrap"></div>';
      }
      function setSaleFilter(s) { state.saleFilter = s; go("pedidos"); }
      function paintSales() {
        var list = sales.filter(function (s) { return state.saleFilter === "Todas" || s.status === state.saleFilter; });
        var rows = list.map(function (s) {
          var detail = s.items.map(function (it) { return esc(itemName(it)) + " ×" + it.qty; }).join(", ");
          var actions = '<button class="btn small" onclick="openOrderDetail(\'' + s.folio + '\')">Detalle</button>';
          if (s.status !== "Entregado" && s.status !== "Cancelado") actions += ' <button class="btn small primary" onclick="completeSale(\'' + s.folio + '\')">Marcar entregado</button>';
          if (canCancelSale(s)) actions += ' <button class="btn small danger-ghost" onclick="confirmCancelSale(\'' + s.folio + '\')">Cancelar</button>';
          var extra = s.entrega ? '<br /><span class="muted" style="font-size:14px;font-weight:400">Entrega: ' + esc(s.entrega) + "</span>" : "";
          return '<tr><td class="cell-main mono">Pedido ' + s.folio + extra + "</td>" +
            "<td data-l='Cliente'>" + esc(clientName(s.clientId)) + "</td>" +
            "<td data-l='Productos' style='max-width:260px'>" + detail + "</td>" +
            "<td data-l='Tipo'>" + s.type + "</td><td data-l='Estado'>" + statusPill(s.status) + "</td>" +
            "<td class='num' data-l='Anticipo'>" + (s.anticipo ? fmt(s.anticipo) : "—") + "</td>" +
            "<td class='num' data-l='Total'>" + fmt(saleTotal(s)) + "</td>" +
            "<td data-l='Acciones'><div style='display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end'>" + actions + "</div></td></tr>";
        }).join("");
        $("salesWrap").innerHTML = rows ? '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th><th>Cliente</th><th>Productos</th><th>Tipo</th><th>Estado</th><th class="num">Anticipo</th><th class="num">Total</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>"
          : emptyStateHTML("vacio-pedidos.svg", "No hay pedidos con ese estado", "Cambia el filtro o registra un pedido nuevo.", '<button class="btn primary" onclick="openSale()">+ Nuevo pedido</button>');
      }
      function findSale(folio) { for (var i = 0; i < sales.length; i++) if (sales[i].folio === folio) return sales[i]; return null; }

      var pendingDeliver = null;
      function deliverWarning(folio, mode) {
        var s = findSale(folio); if (!s) return;
        var saldo = saleTotal(s) - (s.anticipo || 0);
        pendingDeliver = { folio: folio, mode: mode };
        openModal(modalHead("Entregar pedido " + s.folio + " sin pago", "Este pedido todavía no está pagado.") +
          "<p style='font-size:14px;color:var(--ink-2)'>El pedido de <strong>" + esc(clientName(s.clientId)) + "</strong> (" + fmt(saleTotal(s)) + ") no está pagado. Saldo pendiente: <strong>" + fmt(saldo) + "</strong>. Puedes entregarlo de todas formas, pero el cobro queda pendiente y el pedido seguirá marcado como no pagado.</p>" +
          '<div class="mfoot"><button class="btn" onclick="closeModal()">No, volver</button>' +
          '<button class="btn primary" onclick="confirmDeliverAnyway()">Sí, entregar sin pago</button></div>');
      }
      function confirmDeliverAnyway() {
        var p = pendingDeliver; pendingDeliver = null; if (!p) return;
        closeModal();
        if (p.mode === "detail") { var s = findSale(p.folio); if (s) doDeliverSale(s); }
        else doCompleteSale(p.folio);
      }
      function completeSale(folio) {
        var s = findSale(folio); if (!s) return;
        if (!s.pagado) { deliverWarning(folio, "complete"); return; }
        doCompleteSale(folio);
      }
      function doCompleteSale(folio) {
        var s = findSale(folio); if (!s) return;
        for (var i = 0; i < s.items.length; i++) {
          var p = prod(s.items[i].pid); var v = findVariant(p, s.items[i].vid);
          if (!v || v.stock < s.items[i].qty) { toast("No hay stock suficiente de " + p.name + " para entregar el pedido " + folio + ".", true); return; }
        }
        var newAlerts = [];
        s.items.forEach(function (it) {
          var p = prod(it.pid); var v = findVariant(p, it.vid); var wasLow = isLow(p);
          v.stock -= it.qty; syncStock(p);
          movements.unshift({ date: "Pedido " + folio, pid: p.id, vid: v.vid, kind: "Salida", qty: it.qty, reason: "Pedido " + folio + " entregado", user: currentUserName() });
          if (isLow(p) && !wasLow) newAlerts.push(p.name + " (" + v.label + ")");
        });
        s.status = "Entregado"; s.etapa = 5; s.stockDeducted = true; s.fechaEntrega = dateKey(todayDate());
        saveState();
        renderNav();
        if (state.view === "ped-detalle") go("ped-detalle"); else if (state.view === "pedidos") paintSales();
        toast(newAlerts.length ? "Pedido " + folio + " entregado. Stock bajo: " + newAlerts.join(", ") + " bajó del mínimo." : "Pedido " + folio + " entregado e inventario actualizado.");
      }
      function deliverSale(s) {
        if (!s.pagado) { deliverWarning(s.folio, "detail"); return false; }
        return doDeliverSale(s);
      }
      function doDeliverSale(s) {
        for (var i = 0; i < s.items.length; i++) {
          var p = prod(s.items[i].pid); var v = findVariant(p, s.items[i].vid);
          if (!v || v.stock < s.items[i].qty) { toast("No hay stock suficiente de " + p.name + " para entregar el pedido " + s.folio + ".", true); return false; }
        }
        var newAlerts = [];
        s.items.forEach(function (it) {
          var p = prod(it.pid); var v = findVariant(p, it.vid); var wasLow = isLow(p);
          v.stock -= it.qty; syncStock(p);
          movements.unshift({ date: "Pedido " + s.folio, fecha: "Pedido " + s.folio, pid: p.id, vid: v.vid, kind: "Salida", qty: it.qty, reason: "Pedido " + s.folio + " entregado", user: currentUserName() });
          if (isLow(p) && !wasLow) newAlerts.push(p.name + " (" + v.label + ")");
        });
        s.status = "Entregado"; s.etapa = 5; s.stockDeducted = true; s.fechaEntrega = dateKey(todayDate());
        renderNav(); go("ped-detalle");
        toast(newAlerts.length ? "Pedido " + s.folio + " entregado. Stock bajo: " + newAlerts.join(", ") + " bajó del mínimo." : "Pedido " + s.folio + " entregado e inventario actualizado al entregar.");
        return true;
      }
      function advanceSale(folio) {
        var s = findSale(folio); if (!s || s.status === "Cancelado") return;
        if (s.etapa >= 4) { deliverSale(s); return; }
        s.etapa += 1; s.status = ORDER_STAGES[s.etapa];
        go("ped-detalle");
        toast("Pedido " + folio + " avanzó a la etapa: " + s.status + ".");
      }
      /* Cancelar un pedido (punto 2): el cliente solo si está en
         "Recibido" o "En diseño"; el personal en cualquier etapa antes de
         "Listo". Un pedido entregado o cancelado no se puede cancelar ni
         editar (RF14). Al cancelar se devuelve el stock SOLO si el pedido
         ya lo había descontado (eso solo pasa al entregarse, y un pedido
         entregado no se puede cancelar), y solo entonces se registra el
         movimiento de entrada; si no lo descontó, no se registra ningún
         movimiento de inventario y el stock no cambia. Los pedidos
         cancelados NO cuentan en los reportes de ventas entregadas
         (deliveredSales solo toma los de estado "Entregado"). */
      function canCancelSale(s) {
        if (!s || s.status === "Cancelado" || s.status === "Entregado" || s.status === "Listo") return false;
        if (state.role === "cliente") return s.status === "Recibido" || s.status === "En diseño";
        return true; /* personal: cualquier etapa antes de "Listo" */
      }
      function confirmCancelSale(folio) {
        var s = findSale(folio); if (!s || !canCancelSale(s)) return;
        openModal(modalHead("Cancelar pedido " + s.folio, "El pedido quedará como «Cancelado» y ya no se podrá editar ni avanzar.") +
          "<p style='font-size:14px;color:var(--ink-2)'>Se cancelará el pedido de <strong>" + esc(clientName(s.clientId)) + "</strong> (" + fmt(saleTotal(s)) + "). " + (s.stockDeducted ? "El stock descontado se devolverá al inventario." : "El stock no se había descontado (el pedido no se entregó), así que las existencias no cambian y no se registra ningún movimiento de inventario.") + "</p>" +
          '<div class="mfoot"><button class="btn" onclick="closeModal()">No, conservar el pedido</button>' +
          '<button class="btn primary" style="background:var(--bad);border-color:var(--bad);color:var(--bad-ink)" onclick="cancelSale(\'' + s.folio + '\')">Sí, cancelar el pedido</button></div>');
      }
      function cancelSale(folio) {
        var s = findSale(folio); if (!s || !canCancelSale(s)) return;
        var hadStock = !!s.stockDeducted;
        closeModal();
        if (hadStock) s.items.forEach(function (it) {
          var p = prod(it.pid); if (!p) return;
          var v = findVariant(p, it.vid);
          if (v) {
            v.stock += it.qty; syncStock(p);
            movements.unshift({ date: "Pedido " + folio, pid: p.id, vid: v.vid, kind: "Entrada", qty: it.qty, reason: "Cancelación del pedido " + folio + " — devolución de stock", user: currentUserName() });
          }
        });
        s.status = "Cancelado"; s.etapa = -1; s.stockDeducted = false;
        saveState(); renderNav();
        if (state.view === "ped-detalle" || state.view === "cli-ped-detalle") go(state.view);
        else if (state.view === "pedidos") paintSales();
        else if (state.view === "cliente-pedidos") renderView("cliente-pedidos");
        toast("Pedido " + folio + " cancelado." + (hadStock ? " Stock devuelto al inventario." : " No se registró movimiento de inventario: el pedido no se había entregado."));
      }

      /* ==================== INTERFAZ 7 · REPORTES ==================== */
      /* Gráfica circular (dona) en SVG: segmentos proporcionales al importe */
      function donutChart(data, total) {
        var r = 70, c = 2 * Math.PI * r, off = 0, segs = "";
        data.forEach(function (d) {
          var len = d.amount / total * c;
          segs += '<circle cx="90" cy="90" r="' + r + '" fill="none" style="stroke:' + d.color + '" stroke-width="26" stroke-dasharray="' + Math.max(0, len - 2).toFixed(1) + " " + c.toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '" transform="rotate(-90 90 90)"></circle>';
          off += len;
        });
        return '<svg class="donut" viewBox="0 0 180 180" role="img" aria-label="Gráfica circular de ventas por categoría">' + segs +
          '<text x="90" y="85" text-anchor="middle" style="fill:var(--muted);font-size:14px;font-weight:600;letter-spacing:.08em">TOTAL</text>' +
          '<text x="90" y="110" text-anchor="middle" style="fill:var(--ink);font-size:22px;font-weight:700">' + fmt(total) + "</text></svg>";
      }
      /* Gráfica de barras en SVG: un importe por día, con su valor y fecha */
      function barsChart(data) {
        var max = 0; data.forEach(function (d) { if (d.amount > max) max = d.amount; });
        var W = 640, base = 208, top = 34, slot = W / Math.max(1, data.length), bw = Math.min(104, Math.max(28, slot * 0.68));
        var parts = '<line x1="16" y1="' + base + '" x2="' + (W - 16) + '" y2="' + base + '" style="stroke:var(--line)" stroke-width="2"></line>';
        data.forEach(function (d, i) {
          var h = max ? Math.round(d.amount / max * (base - top)) : 0;
          var x = Math.round(slot * i + (slot - bw) / 2), y = base - h;
          parts += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="6" style="fill:var(--accent)"></rect>' +
            '<text x="' + (x + bw / 2) + '" y="' + (y - 10) + '" text-anchor="middle" style="fill:var(--ink);font-size:17px;font-weight:700">' + fmt(d.amount) + "</text>" +
            '<text x="' + (x + bw / 2) + '" y="' + (base + 24) + '" text-anchor="middle" style="fill:var(--muted);font-size:14px;font-weight:600">' + d.label + "</text>";
        });
        return '<svg viewBox="0 0 640 244" style="width:100%;height:auto;display:block" role="img" aria-label="Gráfica de barras de ventas por día">' + parts + "</svg>";
      }
      function catSalesData() {
        var catMap = {}, catOrder = [];
        deliveredSales().forEach(function (s) {
          s.items.forEach(function (it) {
            var cat = itemCat(it);
            if (!catMap[cat]) { catMap[cat] = { units: 0, amount: 0 }; catOrder.push(cat); }
            catMap[cat].units += it.qty; catMap[cat].amount += it.qty * itemPrice(it);
          });
        });
        return { map: catMap, order: catOrder, total: deliveredTotal() };
      }
      function salesChartHTML() {
        var d = catSalesData();
        var catChart = d.order.map(function (cat) { return { label: cat, amount: d.map[cat].amount, color: CAT_COLORS[cat] || "var(--cat-1)" }; });
        var legend = catChart.map(function (x) {
          return '<div class="li"><span class="sw" style="background:' + x.color + '"></span>' + esc(x.label) + '<span class="amt">' + fmt(x.amount) + '</span><span class="pct">' + (d.total ? Math.round(x.amount / d.total * 100) : 0) + "%</span></div>";
        }).join("");
        return donutChart(catChart, d.total) + '<div class="legend">' + legend + "</div>";
      }
      function viewReportes() {
        var topsData = topProductsData();
        var maxUnits = 0; topsData.forEach(function (t) { if (t.units > maxUnits) maxUnits = t.units; });
        var tops = topsData.map(function (t) {
          var p = prod(t.pid);
          return '<div class="topbar-row"><span>' + esc(t.name || p.name) + ' <span class="mono muted" style="font-size:14px">' + esc(t.sku || p.sku) + '</span></span><span class="mono">' + t.units + (t.units === 1 ? " unidad · " : " unidades · ") + fmt(t.amount) + '</span><span class="bar"><i style="width:' + Math.round(t.units / maxUnits * 100) + '%"></i></span></div>';
        }).join("");
        var deliveredRows = deliveredSales().map(function (s) {
          var units = 0; s.items.forEach(function (it) { units += it.qty; });
          return "<tr><td class='cell-main mono'>Pedido " + s.folio + "</td><td data-l='Cliente'>" + esc(clientName(s.clientId)) + "</td><td data-l='Tipo'>" + s.type + "</td><td class='num' data-l='Unidades'>" + units + "</td><td class='num' data-l='Total'>" + fmt(saleTotal(s)) + "</td></tr>";
        }).join("");
        /* Ventas por categoría, calculadas de los pedidos entregados
           (los cancelados no cuentan): la dona y la tabla usan los mismos
           números, así que siempre coinciden. */
        var catData = catSalesData();
        var catMap = catData.map, catOrder = catData.order, catTotal = catData.total;
        var catChart = catOrder.map(function (cat) { return { label: cat, amount: catMap[cat].amount, color: CAT_COLORS[cat] || "var(--cat-1)" }; });
        var legend = catChart.map(function (d) {
          return '<div class="li"><span class="sw" style="background:' + d.color + '"></span>' + d.label + '<span class="amt">' + fmt(d.amount) + '</span><span class="pct">' + (catTotal ? Math.round(d.amount / catTotal * 100) : 0) + "%</span></div>";
        }).join("");
        var dayChart = daySalesData();
        var deliveredFolios = deliveredSales().map(function (s) { return "Pedido " + s.folio; }).join(", ");
        var reportIntro = deliveredSales().length
          ? "Reporte calculado desde los pedidos entregados (" + deliveredFolios + "), con las gráficas de ventas por categoría y por día. Al entregar un pedido nuevo, el total, las unidades, los productos más vendidos y la gráfica por día se recalculan. El reporte se puede exportar a CSV, compatible con Excel."
          : "Todavía no hay pedidos entregados: cuando se entregue el primero, aquí aparecerán sus ventas por categoría y por día. El reporte se puede exportar a CSV, compatible con Excel.";
        var catRows = catOrder.map(function (cat) {
          return "<tr><td class='cell-main'>" + esc(cat) + "</td><td class='num' data-l='Unidades'>" + catMap[cat].units + "</td><td class='num' data-l='Ingresos'>" + fmt(catMap[cat].amount) + "</td></tr>";
        }).join("");
        catRows += "<tr><td class='cell-main'>Total</td><td class='num' data-l='Unidades'><strong>" + deliveredUnits() + "</strong></td><td class='num' data-l='Ingresos'><strong>" + fmt(deliveredTotal()) + "</strong></td></tr>";
        /* Tabla de variantes por reabastecer: las que están bajo su
           stock mínimo (RF04, por variante) */
        var lowRows = lowVariantList().map(function (x) {
          return "<tr class='row-bad'><td class='cell-main'>" + (x.p.img ? '<img class="item-thumb" width="40" height="40" src="' + sitePath(x.p.img) + '" alt="" />' : "") + esc(x.p.name) + ' <span class="muted" style="font-size:14px">· ' + esc(x.v.label) + "</span></td><td class='num' data-l='Stock actual'>" + x.v.stock + " pzas</td><td class='num' data-l='Stock mínimo'>" + x.v.min + " pzas</td><td class='num' data-l='Faltan'>" + (x.v.min - x.v.stock) + " pzas</td></tr>";
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 06 · Reportes</div><h2>Reportes</h2>' +
        '<p>' + esc(reportIntro) + '</p></div>' +
        '<div class="actions"><button class="btn" onclick="exportSales()">' + ICONS.download + ' Exportar reporte (CSV)</button></div></div>' +
        '<div class="kpis">' +
          '<div class="kpi"><div class="k-label">Ventas entregadas</div><div class="k-value">' + fmt(deliveredTotal()) + '</div><div class="k-sub">' + deliveredSales().map(function (s) { return "Pedido " + s.folio; }).join(" · ") + '</div></div>' +
          '<div class="kpi"><div class="k-label">Ventas</div><div class="k-value">' + deliveredSales().length + '</div><div class="k-sub">Pedidos entregados</div></div>' +
          '<div class="kpi"><div class="k-label">Unidades vendidas</div><div class="k-value">' + deliveredUnits() + '</div><div class="k-sub">En los pedidos entregados</div></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="card"><h3>Ventas por categoría</h3><p class="card-sub">Cómo se reparten los ' + fmt(deliveredTotal()) + ' de ventas entregadas entre los grupos de producto.</p><div class="chart-flex">' + donutChart(catChart, catTotal) + '<div class="legend">' + legend + "</div></div></div>" +
          '<div class="card"><h3>Ventas por día</h3><p class="card-sub">Total entregado en cada día con ventas del periodo.</p>' + barsChart(dayChart) + "</div>" +
        "</div>" +
        '<div class="grid-2">' +
          '<div><h3 style="font-size:16px;margin-bottom:10px">Ventas por categoría</h3>' +
          '<div class="table-card"><table class="rtable"><thead><tr><th>Categoría</th><th class="num">Unidades</th><th class="num">Ingresos</th></tr></thead><tbody>' + catRows + "</tbody></table></div></div>" +
          '<div><h3 style="font-size:16px;margin-bottom:10px">Variantes por reabastecer</h3>' +
          '<div class="table-card"><table class="rtable"><thead><tr><th>Producto · Variante</th><th class="num">Stock actual</th><th class="num">Stock mínimo</th><th class="num">Faltan</th></tr></thead><tbody>' +
          (lowRows || '<tr><td class="empty">Ninguna variante está bajo su stock mínimo.</td></tr>') + "</tbody></table></div></div>" +
        "</div>" +
        '<div class="table-card" style="margin-bottom:16px"><table class="rtable"><thead><tr><th>Pedido</th><th>Cliente</th><th>Tipo</th><th class="num">Unidades</th><th class="num">Total</th></tr></thead><tbody>' + deliveredRows + '</tbody></table></div>' +
        '<div class="card"><h3>Productos más vendidos</h3><p class="card-sub">Unidades e importe calculados desde los pedidos entregados</p>' + (tops || '<p class="muted" style="font-size:14px">Todavía no hay ventas entregadas.</p>') + "</div>";
      }

      /* ==================== Exportaciones CSV ==================== */
      function downloadCSV(name, text) {
        var blob = new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      }
      function csvField(v) { var s = String(v == null ? "" : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
      function exportSales() {
        var lines = ["Pedido,Cliente,Tipo,Estado,Anticipo (MXN),Saldo (MXN),Entrega,Total (MXN)"];
        sales.forEach(function (s) { lines.push(["#" + s.folio.replace("#", ""), clientName(s.clientId), s.type, s.status, (s.anticipo || 0).toFixed(2), (saleTotal(s) - (s.anticipo || 0)).toFixed(2), s.entrega || "", saleTotal(s).toFixed(2)].map(csvField).join(",")); });
        lines.push("");
        lines.push("Ventas entregadas (MXN)," + deliveredTotal().toFixed(2));
        lines.push("Ventas entregadas (cantidad)," + deliveredSales().length);
        lines.push("Unidades vendidas," + deliveredUnits());
        lines.push("");
        lines.push("Producto,SKU,Unidades,Importe (MXN)");
        topProductsData().forEach(function (t) { lines.push([t.name, t.sku, t.units, t.amount.toFixed(2)].map(csvField).join(",")); });
        downloadCSV("reporte_lumen.csv", lines.join("\n"));
        toast("Reporte descargado en CSV.");
      }
      function exportInventory() {
        var lines = ["SKU,Producto,Precio (MXN),Stock,Stock minimo,Personalizable,Estado"];
        activeProducts().forEach(function (p) { lines.push([p.sku, p.name, p.price.toFixed(2), p.stock, p.min, p.personalizable ? "Si" : "No", p.stock <= 0 ? "Agotado" : (isLow(p) ? "Bajo minimo" : "Correcto")].join(",")); });
        downloadCSV("inventario_lumen.csv", lines.join("\n"));
        toast("Inventario descargado en CSV.");
      }
      function exportClients() {
        var lines = ["Nombre,Telefono,Red social,Pedidos,Total comprado (MXN)"];
        clients.filter(function (c) { return !c.deleted; }).forEach(function (c) { lines.push([c.name, c.phone, c.social, clientOrders(c.id), clientTotal(c.id).toFixed(2)].join(",")); });
        downloadCSV("clientes_lumen.csv", lines.join("\n"));
        toast("Clientes descargados en CSV.");
      }
      /* Descargar mis datos (punto 12): todos los datos de un cliente en un CSV */
      function downloadClientData(cid) {
        var c = clientById(cid); if (!c) return;
        var lines = ["Mis datos en Lumen"];
        lines.push("Nombre," + c.name);
        lines.push("Telefono," + c.phone);
        lines.push("Red social," + c.social);
        lines.push("");
        lines.push("Pedido,Tipo,Estado,Anticipo (MXN),Entrega,Total (MXN)");
        sales.forEach(function (s) { if (s.clientId === cid) lines.push(["#" + s.folio.replace("#", ""), s.type, s.status, (s.anticipo || 0).toFixed(2), s.entrega || "", saleTotal(s).toFixed(2)].join(",")); });
        lines.push("");
        lines.push("Total comprado (MXN)," + clientTotal(cid).toFixed(2));
        downloadCSV("mis_datos_" + c.name.toLowerCase().replace(/\s+/g, "_") + ".csv", lines.join("\n"));
        toast("Datos de " + c.name + " descargados en CSV.");
      }
      /* Borrar los datos (punto 13): eliminar un cliente con confirmación */
      function confirmDeleteClient(cid) {
        var c = clientById(cid); if (!c || c.deleted) return;
        var n = clientOrders(cid);
        openModal(modalHead("Eliminar cliente y sus datos",
          "Esta acción borra los datos personales del cliente del sistema, como lo pide el aviso de privacidad.") +
          "<p style='font-size:14px;color:var(--ink-2)'>Se eliminará a <strong>" + esc(c.name) + "</strong>: se borran su teléfono y su red social de contacto. Sus " + n + (n === 1 ? " pedido registrado" : " pedidos registrados") + " se conservan y se muestran con el cliente como «Cliente eliminado», así que los reportes no cambian. Esta acción no se puede deshacer.</p>" +
          '<div class="mfoot"><button class="btn" onclick="closeModal()">No, conservar los datos</button>' +
          '<button class="btn primary" style="background:var(--bad);border-color:var(--bad);color:var(--bad-ink)" onclick="deleteClient(' + cid + ')">Sí, eliminar cliente y sus datos</button></div>');
      }
      function deleteClient(cid) {
        var c = clientById(cid); if (!c || c.deleted) return;
        c.deleted = true; c.phone = ""; c.social = "";
        closeModal();
        saveState(); renderNav();
        go("clientes");
        toast("Cliente " + c.name + " eliminado: se borraron su teléfono y su red social; sus pedidos se conservan como «Cliente eliminado».");
      }

      /* ==================== Modales ==================== */
      function modalHead(title, sub) {
        return "<h3>" + title + '</h3><p class="msub">' + sub + '</p><div class="form-error" id="formError" role="alert"></div>';
      }
      function showError(msg) { var e = $("formError"); if (!e) return; e.textContent = msg; e.classList.add("show"); e.setAttribute("role", "alert"); }
      function clearError() { var e = $("formError"); if (!e) return; e.textContent = ""; e.classList.remove("show"); }
      /* Ojito de contraseña (acceso, registro, recuperar): muestra u oculta
         el texto del campo sin mover el layout; el botón es real (teclado)
         y anuncia su estado con aria-label y aria-pressed. */
      function togglePassVisibility(btn, inputId) {
        var input = $(inputId); if (!input || !btn) return;
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.setAttribute("aria-label", show ? "Ocultar contraseña" : "Mostrar contraseña");
        btn.setAttribute("aria-pressed", show ? "true" : "false");
        btn.classList.toggle("on", show);
        input.focus();
      }

      /* ==================== Navegación a formularios y detalles ==================== */
      function openProduct() { go("prod-nuevo"); }
      function openProductDetail(pid) { state.detailPid = pid; go("prod-detalle"); }
      function openMovement(pid) { if (pid) state.movPid = pid; go("mov-nuevo"); }
      function openEntry(pid) { openMovement(pid); }
      function openClient() { go("cli-nuevo"); }
      function openClientDetail(cid) { state.detailCid = cid; go("cli-detalle"); }
      function openOrderDetail(folio) { state.detailFolio = folio; go("ped-detalle"); }
      function openDetail(folio) { openOrderDetail(folio); }
      function openSale(preselectClient) {
        state.cart = [];
        state.pedStep = 1;
        state.pedDraft = { clientId: (preselectClient && clientById(preselectClient)) ? preselectClient : (clients.length ? clients[0].id : 1), type: "Personalizado", anticipo: 0, entrega: "", personalizacion: "", imgRef: "", imgRefData: "", imgRefPending: false };
        go("ped-nuevo");
      }

      /* ==================== INTERFAZ · NUEVO PRODUCTO ==================== */
      function viewProdNuevo() {
        var catOpts = CATEGORIES.map(function (c) { return "<option>" + c + "</option>"; }).join("") + "<option>Otra</option>";
        var supOpts = '<option value="">Sin proveedor</option>' + suppliers.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + "</option>"; }).join("");
        return screenHead("Catálogo · Nuevo producto", "Nuevo producto",
          "Formulario de alta de producto: nombre, SKU, categoría, precio, stock inicial, stock mínimo para la alerta de stock bajo, si es personalizable y su imagen.",
          "") +
        '<div class="card form-card"><div class="form-error" id="formError"></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="npName">Nombre del producto</label><input id="npName" type="text" placeholder="Ej. Agenda 2027 Botánica" /></div>' +
          '<div class="field"><label for="npSku">SKU</label><input id="npSku" type="text" placeholder="Ej. AG-003" /></div>' +
          '<div class="field"><label for="npCat">Categoría</label><select id="npCat">' + catOpts + "</select></div>" +
          '<div class="field"><label for="npPrice">Precio de venta (MXN)</label><input id="npPrice" type="number" min="1" step="0.5" placeholder="0.00" /></div>' +
          '<div class="field"><label for="npStock">Stock inicial</label><input id="npStock" type="number" min="0" value="10" /></div>' +
          '<div class="field"><label for="npMin">Stock mínimo</label><input id="npMin" type="number" min="0" value="5" /></div>' +
          '<div class="field"><label for="npPers">¿Se puede personalizar?</label><select id="npPers"><option value="no">No</option><option value="si">Sí</option></select></div>' +
          '<div class="field"><label for="npSupplier">Proveedor</label><select id="npSupplier">' + supOpts + "</select></div>" +
          '<div class="field"><label for="npImg">Imagen del producto</label><input id="npImg" type="file" accept="image/*" /></div>' +
          "</div>" +
          '<div class="form-foot"><button class="btn" onclick="go(\'catalogo\')">Cancelar</button><button class="btn primary" onclick="saveProduct()">Guardar producto</button></div></div>';
      }
      function saveProduct() {
        var name = $("npName").value.trim();
        var sku = $("npSku").value.trim();
        var price = parseFloat($("npPrice").value);
        if (!sku || !name || !price || price <= 0) { showError("Escribe el nombre, el SKU y un precio mayor a cero."); return; }
        for (var i = 0; i < products.length; i++) if (products[i].sku.toLowerCase() === sku.toLowerCase()) { showError("Ya existe un producto con el SKU " + sku + "."); return; }
        var img = null;
        var f = $("npImg").files && $("npImg").files[0];
        if (f) img = URL.createObjectURL(f);
        var n = state.nextProduct++;
        var st = Math.max(0, parseInt($("npStock").value, 10) || 0), mn = Math.max(0, parseInt($("npMin").value, 10) || 0);
        var supId = parseInt($("npSupplier").value, 10) || null;
        products.push({ id: n, name: name, sku: sku, cat: $("npCat").value, price: price, stock: st, min: mn, personalizable: $("npPers").value === "si", supplierId: supId, img: img, alt: name, variants: [ { vid: state.nextVariant++, label: "Única", stock: st, min: mn } ] });
        renderNav(); go("catalogo");
        toast("Producto " + name + " agregado al catálogo.");
      }

      /* ==================== INTERFAZ · DETALLE DE PRODUCTO ==================== */
      function viewProdDetalle() {
        var p = prod(state.detailPid);
        if (!p || p.deleted) p = activeProducts()[0] || products[0];
        var movs = movements.filter(function (m) { return m.pid === p.id; });
        var status = p.stock <= 0 ? '<span class="pill bad">Agotado</span>' : (isLow(p) ? '<span class="pill bad">Bajo mínimo</span>' : '<span class="pill ok">Correcto</span>');
        return screenHead("Catálogo · Detalle de producto", esc(p.name),
          "Ficha completa del producto con sus datos de catálogo e inventario, y los movimientos registrados en la bitácora.",
          '<button class="btn primary" onclick="openMovement(' + p.id + ')">Registrar movimiento</button>' +
          (state.role === "admin" ? '<button class="btn" onclick="openProductEdit(' + p.id + ')">Editar producto</button><button class="btn danger-ghost" onclick="confirmDeleteProduct(' + p.id + ')">Eliminar producto</button>' : "")) +
        '<div class="detail-grid">' +
          '<div class="card"><div class="detail-photo">' +
            (p.img ? prodImgTag(p, imgContain(p) ? "contain" : "") : '<div class="tile">' + esc(p.name.charAt(0)) + "</div>") +
            '</div><div class="kv">' +
            '<div class="row"><span class="k">SKU</span><span class="v mono">' + esc(p.sku) + "</span></div>" +
            '<div class="row"><span class="k">Categoría</span><span class="v">' + esc(p.cat || "—") + "</span></div>" +
            '<div class="row"><span class="k">Descripción</span><span class="v" style="text-align:left;font-weight:400">' + esc(p.desc || "—") + "</span></div>" +
            '<div class="row"><span class="k">Proveedor</span><span class="v">' + (state.role === "admin" ? '<select onchange="setProductSupplier(' + p.id + ', this.value)" aria-label="Proveedor del producto"><option value="">Sin proveedor</option>' + suppliers.map(function (s) { return '<option value="' + s.id + '"' + (p.supplierId === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") + "</select>" : esc(supplierName(p.supplierId))) + "</span></div>" +
            '<div class="row"><span class="k">Precio</span><span class="v">' + fmt(p.price) + "</span></div>" +
            '<div class="row"><span class="k">Stock actual</span><span class="v">' + p.stock + " pzas</span></div>" +
            '<div class="row"><span class="k">Stock mínimo</span><span class="v">' + p.min + " pzas</span></div>" +
            '<div class="row"><span class="k">Personalizable</span><span class="v">' + (p.personalizable ? "Sí" : "No") + "</span></div>" +
            '<div class="row"><span class="k">Estado</span><span class="v">' + status + "</span></div>" +
            "</div>" +
            (isLow(p) ? '<div class="demo-note" style="margin-top:14px">Stock bajo: este producto está bajo su stock mínimo. Registra una entrada de inventario.</div>' : "") +
          "</div>" +
          '<div class="card"><h3>Movimientos del producto</h3><p class="card-sub">Entradas y salidas de este producto en la bitácora.</p>' +
            (movs.length ? movementsTable(movs) : '<p class="muted">Este producto todavía no tiene movimientos registrados.</p>') +
          "</div>" +
        "</div>" + variantsCard(p);
      }
      /* Variantes del producto (punto 4): cada una con su propio stock y
         mínimo; la alerta RF04 es por variante. Solo la administradora
         las crea, edita y elimina. */
      function variantsCard(p) {
        var isAdmin = state.role === "admin";
        var rows = (p.variants || []).map(function (v) {
          var low = v.stock < v.min;
          var status = v.stock <= 0 ? '<span class="pill bad">Agotado</span>' : (low ? '<span class="pill bad">Bajo mínimo</span>' : '<span class="pill ok">Correcto</span>');
          var stockCell = isAdmin ? '<input type="number" min="0" id="vv-stock-' + v.vid + '" value="' + v.stock + '" style="width:70px" aria-label="Stock de la variante ' + esc(v.label) + '" />' : v.stock + " pzas";
          var minCell = isAdmin ? '<input type="number" min="0" id="vv-min-' + v.vid + '" value="' + v.min + '" style="width:70px" aria-label="Stock mínimo de la variante ' + esc(v.label) + '" />' : v.min + " pzas";
          var acts = isAdmin ? '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button class="btn small" onclick="saveVariantStock(' + p.id + ',' + v.vid + ')">Guardar</button>' + ((p.variants || []).length > 1 ? '<button class="btn small danger-ghost" onclick="deleteVariant(' + p.id + ',' + v.vid + ')">Eliminar</button>' : "") + "</div>" : "";
          return '<tr class="' + (low ? "row-bad" : "") + '"><td class="cell-main">' + esc(v.label) + '</td><td class="num" data-l="Stock">' + stockCell + '</td><td class="num" data-l="Mínimo">' + minCell + '</td><td data-l="Estado">' + status + "</td><td data-l='Acciones'>" + acts + "</td></tr>";
        }).join("");
        var form = isAdmin ? '<div class="card form-card" style="margin-top:14px"><h3>Agregar variante</h3><p class="card-sub">Por ejemplo, un color o un modelo, con su propio stock y su propio stock mínimo (la alerta de stock bajo es por variante).</p><div class="form-error" id="formError"></div><div class="form-grid"><div class="field"><label for="nvLabel">Variante (color o modelo)</label><input id="nvLabel" type="text" placeholder="Ej. Azul" /></div><div class="field"><label for="nvStock">Stock inicial</label><input id="nvStock" type="number" min="0" value="0" /></div><div class="field"><label for="nvMin">Stock mínimo</label><input id="nvMin" type="number" min="0" value="0" /></div></div><div class="form-foot"><button class="btn primary" onclick="addVariant(' + p.id + ')">Agregar variante</button></div></div>' : "";
        return '<div class="card" style="margin-top:16px"><h3>Variantes del producto</h3><p class="card-sub">Cada variante tiene su propio stock y su propio stock mínimo; la alerta de stock bajo se evalúa por variante, no por producto.</p>' +
          '<div class="table-card"><table class="rtable"><thead><tr><th>Variante</th><th class="num">Stock</th><th class="num">Stock mínimo</th><th>Estado</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" + form + "</div>";
      }
      function addVariant(pid) {
        var p = prod(pid); if (!p || state.role !== "admin") return;
        var label = $("nvLabel").value.trim();
        var st = Math.max(0, parseInt($("nvStock").value, 10) || 0);
        var mn = Math.max(0, parseInt($("nvMin").value, 10) || 0);
        if (!label) { showError("Escribe el nombre de la variante (color o modelo)."); return; }
        if ((p.variants || []).some(function (v) { return v.label.toLowerCase() === label.toLowerCase(); })) { showError("Ya existe una variante llamada " + label + " en este producto."); return; }
        p.variants.push({ vid: state.nextVariant++, label: label, stock: st, min: mn });
        syncStock(p); saveState(); go("prod-detalle");
        toast("Variante " + label + " agregada a " + p.name + ".");
      }
      function saveVariantStock(pid, vid) {
        var p = prod(pid); if (!p || state.role !== "admin") return;
        var v = findVariant(p, vid); if (!v) return;
        var st = Math.max(0, parseInt($("vv-stock-" + vid).value, 10) || 0);
        var mn = Math.max(0, parseInt($("vv-min-" + vid).value, 10) || 0);
        v.stock = st; v.min = mn; syncStock(p); saveState(); renderNav(); go("prod-detalle");
        toast("Variante " + v.label + " actualizada: stock " + st + ", mínimo " + mn + ".");
      }
      function deleteVariant(pid, vid) {
        var p = prod(pid); if (!p || state.role !== "admin") return;
        if ((p.variants || []).length <= 1) { toast("No se puede eliminar la única variante del producto.", true); return; }
        var v = findVariant(p, vid);
        p.variants = (p.variants || []).filter(function (x) { return x.vid !== vid; });
        syncStock(p); saveState(); renderNav(); go("prod-detalle");
        toast("Variante " + (v ? v.label : "") + " eliminada de " + p.name + ".");
      }
      function setProductSupplier(pid, supId) {
        var p = prod(pid); if (!p || state.role !== "admin") return;
        p.supplierId = supId ? parseInt(supId, 10) : null;
        saveState(); toast("Proveedor de " + p.name + " actualizado.");
      }

      function openProductEdit(pid) {
        if (state.role !== "admin") { toast("Solo la administradora puede editar productos.", true); return; }
        state.detailPid = pid; go("prod-editar");
      }
      function viewProdEditar() {
        if (state.role !== "admin") return '<div class="empty">Solo la administradora puede editar productos.</div>';
        var p = prod(state.detailPid);
        if (!p || p.deleted) return '<div class="empty">Este producto ya no está en el catálogo.</div>';
        var cats = CATEGORIES.slice();
        if (cats.indexOf(p.cat) < 0) cats.push(p.cat);
        var catOpts = cats.map(function (c) { return '<option' + (p.cat === c ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") + (p.cat === "Otra" ? "" : "<option>Otra</option>");
        var supOpts = '<option value="">Sin proveedor</option>' + suppliers.map(function (x) { return '<option value="' + x.id + '"' + (p.supplierId === x.id ? " selected" : "") + ">" + esc(x.name) + "</option>"; }).join("");
        return screenHead("Catálogo · Editar producto", "Editar producto",
          "Actualiza los datos del producto. Las variantes y sus existencias no cambian; los pedidos ya registrados conservan el nombre y el precio con los que se hicieron.",
          "") +
        '<div class="card form-card"><div class="form-error" id="formError"></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="epName">Nombre del producto</label><input id="epName" type="text" value="' + esc(p.name) + '" /></div>' +
          '<div class="field"><label for="epSku">SKU</label><input id="epSku" type="text" value="' + esc(p.sku) + '" /></div>' +
          '<div class="field"><label for="epCat">Categoría</label><select id="epCat">' + catOpts + "</select></div>" +
          '<div class="field"><label for="epPrice">Precio de venta (MXN)</label><input id="epPrice" type="number" min="1" step="0.5" value="' + p.price + '" /></div>' +
          '<div class="field"><label for="epPers">¿Se puede personalizar?</label><select id="epPers"><option value="no"' + (p.personalizable ? "" : " selected") + '>No</option><option value="si"' + (p.personalizable ? " selected" : "") + ">Sí</option></select></div>" +
          '<div class="field"><label for="epSupplier">Proveedor</label><select id="epSupplier">' + supOpts + "</select></div>" +
          '<div class="field" style="grid-column:1/-1"><label for="epDesc">Descripción</label><textarea id="epDesc" rows="3" style="border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:8px 12px;width:100%">' + esc(p.desc || "") + "</textarea></div>" +
          '<div class="field"><label for="epImg">Imagen del producto (solo si quieres cambiarla)</label><input id="epImg" type="file" accept="image/*" /></div>' +
          "</div>" +
          '<div class="form-foot"><button class="btn" onclick="openProductDetail(' + p.id + ')">Cancelar</button><button class="btn primary" onclick="saveProductEdit(' + p.id + ')">Guardar cambios</button></div></div>';
      }
      function saveProductEdit(pid) {
        var p = prod(pid); if (!p || p.deleted || state.role !== "admin") return;
        var name = $("epName").value.trim();
        var sku = $("epSku").value.trim();
        var price = parseFloat($("epPrice").value);
        if (!sku || !name || !price || price <= 0) { showError("Escribe el nombre, el SKU y un precio mayor a cero."); return; }
        for (var i = 0; i < products.length; i++) if (products[i].id !== pid && products[i].sku.toLowerCase() === sku.toLowerCase()) { showError("Ya existe un producto con el SKU " + sku + "."); return; }
        p.name = name; p.sku = sku; p.cat = $("epCat").value; p.price = price;
        p.desc = $("epDesc").value.trim();
        p.personalizable = $("epPers").value === "si";
        p.supplierId = parseInt($("epSupplier").value, 10) || null;
        p.alt = name;
        var f = $("epImg").files && $("epImg").files[0];
        if (f) p.img = URL.createObjectURL(f);
        saveState(); renderNav(); openProductDetail(pid);
        toast("Producto " + name + " actualizado.");
      }
      function confirmDeleteProduct(pid) {
        var p = prod(pid); if (!p || p.deleted || state.role !== "admin") return;
        var active = sales.filter(function (x) { return x.status !== "Entregado" && x.status !== "Cancelado" && x.items.some(function (it) { return it.pid === pid; }); });
        var warn = active.length ? "<p style='font-size:14px;color:var(--bad)'><strong>Ojo:</strong> este producto está en " + active.length + (active.length === 1 ? " pedido activo (" : " pedidos activos (") + active.map(function (x) { return x.folio; }).join(", ") + "). Esos pedidos se conservan y se pueden seguir atendiendo, pero el producto ya no se podrá agregar a pedidos nuevos.</p>" : "";
        openModal(modalHead("Eliminar producto",
          "El producto saldrá del catálogo, del inventario y de la tienda pública.") +
          "<p style='font-size:14px;color:var(--ink-2)'>Se eliminará <strong>" + esc(p.name) + "</strong> (" + esc(p.sku) + ") del catálogo. Es un borrado lógico: los pedidos y reportes existentes conservan su nombre y su precio, así que los totales no cambian. Esta acción no se puede deshacer desde la interfaz.</p>" + warn +
          '<div class="mfoot"><button class="btn" onclick="closeModal()">No, conservarlo</button>' +
          '<button class="btn primary" style="background:var(--bad);border-color:var(--bad);color:var(--bad-ink)" onclick="deleteProduct(' + pid + ')">Sí, eliminar producto</button></div>');
      }
      function deleteProduct(pid) {
        var p = prod(pid); if (!p || p.deleted || state.role !== "admin") return;
        p.deleted = true;
        state.cart = state.cart.filter(function (l) { return l.pid !== pid; });
        state.clientCart = (state.clientCart || []).filter(function (l) { return l.pid !== pid; });
        closeModal(); saveState(); renderNav(); go("catalogo");
        toast("Producto " + p.name + " eliminado del catálogo. Los pedidos y reportes existentes no cambian.");
      }

      /* ==================== INTERFAZ · REGISTRAR MOVIMIENTO (RF05) ==================== */
      function viewMovNuevo() {
        var prodOpts = activeProducts().map(function (p) {
          return '<option value="' + p.id + '"' + (state.movPid === p.id ? " selected" : "") + ">" + esc(p.sku) + " · " + esc(p.name) + " — stock " + p.stock + "</option>";
        }).join("");
        return screenHead("Inventario · Registrar movimiento", "Registrar movimiento de inventario",
          "Formulario de entradas y salidas: producto, tipo de movimiento, cantidad, motivo y fecha. Cada registro queda en la bitácora ligado al usuario que lo hizo.",
          "") +
        '<div class="card form-card" style="margin-bottom:16px"><div class="form-error" id="formError"></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="mvProduct">Producto</label><select id="mvProduct" onchange="paintMovVariants()">' + prodOpts + "</select></div>" +
          '<div class="field"><label for="mvVariant">Variante</label><select id="mvVariant"></select></div>' +
          '<div class="field"><label for="mvKind">Tipo de movimiento</label><select id="mvKind"><option>Entrada</option><option>Salida</option></select></div>' +
          '<div class="field"><label for="mvQty">Cantidad</label><input id="mvQty" type="number" min="1" value="1" /></div>' +
          '<div class="field"><label for="mvDate">Fecha</label><input id="mvDate" type="date" value="' + todayInput() + '" /></div>' +
          '<div class="field" style="grid-column:1/-1"><label for="mvReason">Motivo</label><select id="mvReason"><option>Compra a proveedor</option><option>Salida por pedido entregado</option><option>Devolución de cliente</option><option>Ajuste de inventario</option><option>Merma o daño</option></select></div>' +
          "</div>" +
          '<div class="form-foot"><button class="btn" onclick="go(\'inventario\')">Cancelar</button><button class="btn primary" onclick="saveMovement()">Registrar movimiento</button></div></div>' +
        '<div class="card"><h3>Bitácora de movimientos</h3><p class="card-sub">Todos los movimientos registrados, del más reciente al más antiguo.</p>' + movementsTable() + "</div>";
      }
      /* Variantes del producto elegido en el formulario de movimiento */
      function paintMovVariants() {
        var sel = $("mvVariant"); if (!sel) return;
        var p = prod(parseInt($("mvProduct").value, 10)) || products[0];
        sel.innerHTML = (p.variants || []).map(function (v) { return '<option value="' + v.vid + '">' + esc(v.label) + " — stock " + v.stock + "</option>"; }).join("");
      }
      function saveMovement() {
        var pid = parseInt($("mvProduct").value, 10);
        var vid = parseInt($("mvVariant").value, 10);
        var kind = $("mvKind").value;
        var qty = parseInt($("mvQty").value, 10);
        var p = prod(pid);
        var v = findVariant(p, vid) || (p.variants || [])[0];
        if (!qty || qty < 1) { showError("Escribe una cantidad válida, de 1 en adelante."); return; }
        if (!v) { showError("El producto no tiene variantes."); return; }
        if (kind === "Salida" && qty > v.stock) { showError("No puedes registrar una salida de " + qty + " pzas: solo hay " + v.stock + " en stock de la variante " + v.label + "."); return; }
        var wasLow = isLow(p);
        if (kind === "Entrada") v.stock += qty; else v.stock -= qty;
        syncStock(p);
        movements.unshift({ date: fmtFecha($("mvDate").value), fecha: fmtFecha($("mvDate").value), pid: pid, vid: v.vid, kind: kind, qty: qty, reason: $("mvReason").value, user: currentUserName() });
        renderNav(); go("inventario");
        toast(kind + " registrada: " + (kind === "Entrada" ? "+" : "−") + qty + " pzas de " + p.name + " (" + v.label + "). Stock actual: " + prodStock(p) + "." + (kind === "Salida" && isLow(p) && !wasLow ? " Stock bajo: bajó del mínimo." : ""));
      }
      /* Compatibilidad: la entrada rápida del panel usa el mismo formulario */
      function saveEntry(pid) { openMovement(pid); }

      /* ==================== INTERFAZ · NUEVO CLIENTE ==================== */
      function viewCliNuevo() {
        return screenHead("Clientes · Nuevo cliente", "Nuevo cliente",
          "Formulario de alta de cliente: nombre, teléfono y la red social por la que se comunica con la tienda.",
          "") +
        '<div class="card form-card"><div class="form-error" id="formError"></div>' +
          '<div class="field"><label for="ncName">Nombre completo</label><input id="ncName" type="text" placeholder="Nombre y apellido" /></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="ncPhone">Teléfono</label><input id="ncPhone" type="tel" placeholder="5500000000" /></div>' +
          '<div class="field"><label for="ncSocial">Red social de contacto</label><select id="ncSocial"><option>WhatsApp</option><option>Instagram</option><option>Facebook</option><option>Otra</option></select></div>' +
          "</div>" +
          '<div class="field"><label for="ncHandle">Usuario en la red social (opcional)</label><input id="ncHandle" type="text" placeholder="@usuario" /></div>' +
          '<div class="form-foot"><button class="btn" onclick="go(\'clientes\')">Cancelar</button><button class="btn primary" onclick="saveClient()">Guardar cliente</button></div></div>';
      }
      function saveClient() {
        var name = $("ncName").value.trim(), phone = $("ncPhone").value.trim();
        if (!name || !phone) { showError("Completa nombre y teléfono para guardar el cliente."); return; }
        var social = $("ncSocial").value, handle = $("ncHandle").value.trim();
        clients.push({ id: state.nextClient++, name: name, phone: phone, social: social + (handle ? " · " + handle : "") });
        go("clientes");
        toast("Cliente " + name + " registrado.");
      }

      function openClientEdit(cid) { state.detailCid = cid; go("cli-editar"); }
      function viewCliEditar() {
        var c = clientById(state.detailCid);
        if (!c || c.deleted) return '<div class="empty">Este cliente ya no está en el sistema.</div>';
        var parts = String(c.social || "").split(" · ");
        var network = parts[0] || "WhatsApp";
        var handle = parts.slice(1).join(" · ");
        var nets = ["WhatsApp", "Instagram", "Facebook", "Otra"];
        if (nets.indexOf(network) < 0) nets.push(network);
        var netOpts = nets.map(function (n) { return '<option' + (network === n ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("");
        return screenHead("Clientes · Editar cliente", "Editar datos del cliente",
          "Actualiza el nombre, el teléfono y la red social de contacto. Su historial de pedidos y sus totales no cambian.",
          "") +
        '<div class="card form-card"><div class="form-error" id="formError"></div>' +
          '<div class="field"><label for="ecName">Nombre completo</label><input id="ecName" type="text" value="' + esc(c.name) + '" /></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="ecPhone">Teléfono</label><input id="ecPhone" type="tel" value="' + esc(c.phone || "") + '" /></div>' +
          '<div class="field"><label for="ecSocial">Red social de contacto</label><select id="ecSocial">' + netOpts + "</select></div>" +
          "</div>" +
          '<div class="field"><label for="ecHandle">Usuario en la red social (opcional)</label><input id="ecHandle" type="text" placeholder="@usuario" value="' + esc(handle) + '" /></div>' +
          '<div class="form-foot"><button class="btn" onclick="openClientDetail(' + c.id + ')">Cancelar</button><button class="btn primary" onclick="saveClientEdit(' + c.id + ')">Guardar cambios</button></div></div>';
      }
      function saveClientEdit(cid) {
        var c = clientById(cid); if (!c || c.deleted) return;
        if (state.role !== "admin" && state.role !== "empleado") return;
        var name = $("ecName").value.trim(), phone = $("ecPhone").value.trim();
        if (!name || !phone) { showError("Completa nombre y teléfono para guardar los cambios."); return; }
        var social = $("ecSocial").value, handle = $("ecHandle").value.trim();
        c.name = name; c.phone = phone; c.social = social + (handle ? " · " + handle : "");
        users.forEach(function (u) { if (u.clientId === cid) u.name = name; });
        saveState(); renderNav(); openClientDetail(cid);
        toast("Datos de " + name + " actualizados.");
      }

      /* ==================== INTERFAZ · DETALLE DE CLIENTE ==================== */
      function viewCliDetalle() {
        var c = clientById(state.detailCid) || clients[0];
        var displayName = c.deleted ? "Cliente eliminado" : c.name;
        var mine = sales.filter(function (s) { return s.clientId === c.id; });
        var rows = mine.map(function (s) {
          var detail = s.items.map(function (it) { return esc(itemName(it)) + " ×" + it.qty; }).join(", ");
          return '<tr><td class="cell-main mono">Pedido ' + s.folio + "</td><td data-l='Productos' style='max-width:240px'>" + detail + "</td><td data-l='Tipo'>" + s.type + "</td><td data-l='Estado'>" + statusPill(s.status) + "</td><td class='num' data-l='Total'>" + fmt(saleTotal(s)) + "</td><td data-l='Acción'><button class='btn small' onclick='openOrderDetail(\"" + s.folio + "\")'>Detalle</button></td></tr>";
        }).join("");
        return screenHead("Clientes · Detalle de cliente", esc(displayName),
          "Datos de contacto del cliente, cuánto ha comprado en total y el historial de sus pedidos.",
          c.deleted ? "" : '<button class="btn primary" onclick="openSale(' + c.id + ')">+ Nuevo pedido</button>') +
        '<div class="detail-grid">' +
          '<div class="card"><div class="chead" style="display:flex;gap:12px;align-items:center;margin-bottom:14px"><div class="avatar" style="background:var(--accent);color:var(--accent-ink)">' + initials(displayName) + '</div><div><h3>' + esc(displayName) + '</h3><span class="muted" style="font-size:14px">' + (c.deleted ? "Cliente eliminado" : "Cliente de Lumen") + '</span></div></div><div class="kv">' +
            '<div class="row"><span class="k">Teléfono</span><span class="v">' + esc(c.phone || "—") + "</span></div>" +
            '<div class="row"><span class="k">Red social</span><span class="v">' + esc(c.social || "—") + "</span></div>" +
            '<div class="row"><span class="k">Pedidos</span><span class="v">' + mine.length + "</span></div>" +
            '<div class="row"><span class="k">Total comprado</span><span class="v">' + fmt(clientTotal(c.id)) + "</span></div>" +
            "</div>" +
            (c.deleted
              ? '<p class="muted" style="margin-top:18px;font-size:14px">Este cliente fue eliminado: se borraron su teléfono y su red social. Sus pedidos se conservan y se muestran como «Cliente eliminado».</p>'
              : '<h3 style="margin-top:18px">Datos del cliente</h3><p class="card-sub">Derechos del aviso de privacidad: descargar una copia de todos sus datos o borrarlos del sistema.</p>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" onclick="openClientEdit(' + c.id + ')">Editar datos</button><button class="btn small" onclick="downloadClientData(' + c.id + ')">' + ICONS.download + ' Descargar mis datos</button>' +
                '<button class="btn small danger-ghost" onclick="confirmDeleteClient(' + c.id + ')">Eliminar cliente</button></div>') + '</div>' +
          '<div class="card"><h3>Historial de pedidos</h3><p class="card-sub">Todos los pedidos de este cliente en el sistema.</p>' +
            '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th><th>Productos</th><th>Tipo</th><th>Estado</th><th class="num">Total</th><th></th></tr></thead><tbody>' +
            (rows || '<tr><td class="empty">Este cliente todavía no tiene pedidos.</td></tr>') + "</tbody></table></div></div>" +
        "</div>";
      }

      /* ==================== INTERFAZ · NUEVO PEDIDO (POR PASOS) ==================== */
      function pedStepsBar() {
        var labels = ["Cliente", "Productos", "Personalización y entrega"];
        return '<div class="steps">' + labels.map(function (l, i) {
          var n = i + 1;
          var cls = state.pedStep === n ? "step-dot on" : (state.pedStep > n ? "step-dot done" : "step-dot");
          return '<span class="' + cls + '"><span class="n">' + (state.pedStep > n ? "✓" : n) + "</span>" + l + "</span>";
        }).join("") + "</div>";
      }
      function pedCollect() {
        var d = state.pedDraft;
        if (state.pedStep === 1) {
          var c = $("pedClient"), t = $("pedType");
          if (c) d.clientId = parseInt(c.value, 10);
          if (t) d.type = t.value;
        } else if (state.pedStep === 3) {
          var pe = $("pedPers"), an = $("pedAnticipo"), en = $("pedEntrega");
          if (pe) d.personalizacion = pe.value;
          if (an) d.anticipo = Math.max(0, parseFloat(an.value) || 0);
          if (en) d.entrega = fmtFecha(en.value);
        }
      }
      function pedGoStep(n) { pedCollect(); state.pedStep = n; go("ped-nuevo"); }
      function viewPedNuevo() {
        var d = state.pedDraft;
        var head = screenHead("Pedidos · Nuevo pedido", "Nuevo pedido",
          "Formulario por pasos: primero el cliente, luego los productos y al final la personalización, el anticipo y la fecha de entrega. El pedido nace en la etapa «Recibido» y el inventario se descuenta al entregarlo.",
          "") + pedStepsBar() + '<div class="form-error" id="formError"></div>';
        if (state.pedStep === 1) {
          var clientOpts = clients.filter(function (c) { return !c.deleted; }).map(function (c) {
            return '<option value="' + c.id + '"' + (d.clientId === c.id ? " selected" : "") + ">" + esc(c.name) + " — " + esc(c.social) + "</option>";
          }).join("");
          return head + '<div class="card form-card"><h3>Paso 1 · Cliente</h3><p class="card-sub">¿Para quién es el pedido y de qué tipo es?</p>' +
            '<div class="field"><label for="pedClient">Cliente</label><select id="pedClient">' + clientOpts + "</select></div>" +
            '<div class="field"><label for="pedType">Tipo de pedido</label><select id="pedType"><option' + (d.type === "Normal" ? " selected" : "") + '>Normal</option><option' + (d.type === "Personalizado" ? " selected" : "") + ">Personalizado</option></select></div>" +
            '<div class="form-foot"><button class="btn" onclick="go(\'pedidos\')">Cancelar</button><button class="btn primary" onclick="pedGoStep(2)">Siguiente: productos →</button></div></div>';
        }
        if (state.pedStep === 2) {
          var prodOpts = activeProducts().map(function (p) {
            return '<option value="' + p.id + '">' + esc(p.sku) + " · " + esc(p.name) + " — " + fmt(p.price) + " · stock " + p.stock + "</option>";
          }).join("");
          return head + '<div class="card form-card"><h3>Paso 2 · Productos</h3><p class="card-sub">Agrega los productos del pedido para ' + esc(clientName(d.clientId)) + ". El total se calcula solo.</p>" +
            '<div class="form-grid"><div class="field"><label for="pedProduct">Producto</label><select id="pedProduct">' + prodOpts + '</select></div>' +
            '<div class="field"><label for="pedQty">Cantidad</label><input id="pedQty" type="number" min="1" value="1" /></div></div>' +
            '<button class="btn" style="width:100%" onclick="pedAddToCart()">+ Agregar producto al pedido</button>' +
            '<div id="pedCartWrap" style="margin-top:8px"></div>' +
            '<div class="form-foot"><button class="btn" onclick="pedGoStep(1)">← Atrás</button><button class="btn primary" onclick="pedNextFromCart()">Siguiente: personalización →</button></div></div>';
        }
        var total = 0;
        state.cart.forEach(function (l) { total += prod(l.pid).price * l.qty; });
        var summary = state.cart.map(function (l) {
          var p = prod(l.pid);
          return '<div class="cart-line">' + (p.img ? '<img class="cart-thumb" width="56" height="56" src="' + sitePath(p.img) + '" alt="" />' : "") + '<div class="grow"><strong>' + esc(p.name) + '</strong><br /><span class="muted" style="font-size:14px">' + l.qty + " × " + fmt(p.price) + '</span></div><span class="mono">' + fmt(p.price * l.qty) + "</span></div>";
        }).join("");
        return head + '<div class="card form-card"><h3>Paso 3 · Personalización y entrega</h3><p class="card-sub">Pedido ' + d.type.toLowerCase() + " para " + esc(clientName(d.clientId)) + ".</p>" +
          (d.type === "Personalizado" ?
            '<div class="field"><label for="pedPers">Personalización</label><textarea id="pedPers" rows="3" placeholder="Describe la personalización: nombre, frase, colores…" style="border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:8px 12px;width:100%">' + esc(d.personalizacion) + "</textarea></div>" +
            '<div class="field"><label for="pedImgRef">Imagen de referencia</label><input id="pedImgRef" type="file" accept="image/*" onchange="pedImgName(this)" /><span class="muted" id="pedImgName" style="font-size:14px">' + (d.imgRef ? "Archivo: " + esc(d.imgRef) + (d.imgRefData ? " · miniatura guardada con el pedido." : " · se guardará el nombre del archivo.") : "La imagen que mande el cliente como referencia del diseño; se guarda su nombre y una miniatura reducida.") + "</span></div>"
          : '<div class="field"><label for="pedPers">Notas del pedido (opcional)</label><textarea id="pedPers" rows="2" placeholder="Sin personalización" style="border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:8px 12px;width:100%">' + esc(d.personalizacion) + "</textarea></div>") +
          '<div class="form-grid">' +
          '<div class="field"><label for="pedAnticipo">Anticipo (MXN)</label><input id="pedAnticipo" type="number" min="0" step="1" value="' + (d.anticipo || 0) + '" /></div>' +
          '<div class="field"><label for="pedEntrega">Fecha de entrega</label><input id="pedEntrega" type="date" /></div>' +
          "</div>" + summary +
          '<div class="cart-total"><span>Total del pedido</span><span>' + fmt(total) + "</span></div>" +
          '<div class="form-foot"><button class="btn" onclick="pedGoStep(2)">← Atrás</button><button class="btn primary" onclick="savePedSale()">Confirmar pedido</button></div></div>';
      }
      function pedImgName(input) {
        if (input.files && input.files[0]) {
          var file = input.files[0], d = state.pedDraft;
          d.imgRef = file.name; d.imgRefData = ""; d.imgRefPending = true;
          $("pedImgName").textContent = "Archivo: " + file.name + " · procesando la miniatura…";
          imgRefThumb(file, function (data) {
            d.imgRefData = data; d.imgRefPending = false;
            var label = $("pedImgName");
            if (label) label.textContent = "Archivo: " + file.name + (data ? " · miniatura guardada con el pedido." : " · solo se guardará el nombre: la imagen no cupo en la sesión.");
          });
        }
      }
      function paintPedCart() {
        var wrap = $("pedCartWrap"); if (!wrap) return;
        if (!state.cart.length) { wrap.innerHTML = '<p class="muted" style="font-size:14px">Todavía no hay productos en este pedido.</p>'; return; }
        var total = 0;
        var lines = state.cart.map(function (line, i) {
          var p = prod(line.pid); total += p.price * line.qty;
          return '<div class="cart-line">' + (p.img ? '<img class="cart-thumb" width="56" height="56" src="' + sitePath(p.img) + '" alt="" />' : "") + '<div class="grow"><strong>' + esc(p.name) + '</strong><br /><span class="muted" style="font-size:14px">' + line.qty + " × " + fmt(p.price) + '</span></div><span class="mono">' + fmt(p.price * line.qty) + '</span><button class="rm" onclick="pedRemoveFromCart(' + i + ')" aria-label="Quitar producto">' + ICONS.x + "</button></div>";
        }).join("");
        wrap.innerHTML = lines + '<div class="cart-total"><span>Total</span><span>' + fmt(total) + "</span></div>";
      }
      /* Compatibilidad con el nombre usado al pintar el paso 2 */
      function paintCart() { paintPedCart(); }
      function pedAddToCart() {
        var pid = parseInt($("pedProduct").value, 10);
        var qty = parseInt($("pedQty").value, 10);
        var p = prod(pid);
        if (!qty || qty < 1) { showError("La cantidad debe ser de 1 en adelante."); return; }
        var inCart = 0;
        state.cart.forEach(function (l) { if (l.pid === pid) inCart += l.qty; });
        if (inCart + qty > p.stock) { showError("Stock insuficiente de " + p.name + ": quedan " + p.stock + " pzas y el pedido ya lleva " + inCart + "."); return; }
        var found = null;
        state.cart.forEach(function (l) { if (l.pid === pid) found = l; });
        if (found) found.qty += qty; else state.cart.push({ pid: pid, qty: qty });
        $("formError").classList.remove("show");
        paintPedCart();
        toast(p.name + " agregado al pedido.");
      }
      function pedRemoveFromCart(i) { state.cart.splice(i, 1); paintPedCart(); }
      function pedNextFromCart() {
        if (!state.cart.length) { showError("Agrega al menos un producto antes de continuar."); return; }
        pedGoStep(3);
      }
      function savePedSale() {
        if (state.pedDraft.imgRefPending) { showError("Espera un momento: la miniatura de la imagen de referencia todavía se está procesando."); return; }
        pedCollect();
        if (!state.cart.length) { showError("El pedido no tiene productos."); return; }
        var d = state.pedDraft;
        if (d.anticipo > 0) {
          var total = 0; state.cart.forEach(function (l) { total += prod(l.pid).price * l.qty; });
          if (d.anticipo > total) { showError("El anticipo no puede ser mayor que el total del pedido (" + fmt(total) + ")."); return; }
        }
        var folio = "#" + state.nextOrder++;
        sales.push({ folio: folio, clientId: d.clientId, type: d.type, status: "Recibido", etapa: 0, anticipo: d.anticipo, entrega: d.entrega || "", fecha: dateKey(todayDate()), pagado: false, stockDeducted: false, personalizacion: d.personalizacion || "", imgRef: d.type === "Personalizado" ? (d.imgRef || "") : "", imgRefData: d.type === "Personalizado" ? (d.imgRefData || "") : "", items: state.cart.map(function (l) { var v = findVariant(prod(l.pid), l.vid); return snapshotItem({ pid: l.pid, vid: v ? v.vid : l.vid, qty: l.qty }); }) });
        state.cart = [];
        go("pedidos");
        toast("Pedido " + folio + " registrado en la etapa «Recibido». El inventario se descuenta al entregarlo.");
      }
      /* Compatibilidad con nombres anteriores */
      function addToCart() { pedAddToCart(); }
      function removeFromCart(i) { pedRemoveFromCart(i); }
      function saveSale() { savePedSale(); }

      /* ==================== INTERFAZ · DETALLE DE PEDIDO ==================== */
      function viewPedDetalle() {
        var s = findSale(state.detailFolio) || sales[sales.length - 1];
        var c = clientById(s.clientId);
        var total = saleTotal(s);
        var cancelled = s.status === "Cancelado";
        var tl = ORDER_STAGES.map(function (st, i) {
          var cls = cancelled ? "tl-item pending" : (i < s.etapa ? "tl-item done" : (i === s.etapa ? (s.etapa === 5 ? "tl-item done" : "tl-item now") : "tl-item pending"));
          var mark = (!cancelled && i < s.etapa) || s.etapa === 5 && i === 5 ? "✓" : (i + 1);
          if (!cancelled && i <= s.etapa && s.etapa === 5) mark = "✓";
          var note = i === s.etapa && !cancelled ? (s.etapa === 5 ? "Pedido entregado al cliente" : "Etapa actual del pedido") : (i < s.etapa ? "Etapa completada" : "Etapa pendiente");
          return '<div class="' + cls + '"><div class="tl-dot">' + mark + '</div><div class="tl-body"><strong>' + st + "</strong><span>" + note + "</span></div></div>";
        }).join("") + (cancelled ? '<div class="tl-item cancelled"><div class="tl-dot">✕</div><div class="tl-body"><strong>Cancelado</strong><span>Pedido cancelado</span></div></div>' : "");
        var rows = s.items.map(function (it) {
          var p = prod(it.pid);
          return "<tr><td>" + (p && p.img && !p.deleted ? '<img class="item-thumb" width="40" height="40" src="' + sitePath(p.img) + '" alt="" />' : "") + esc(itemName(it)) + ' <span class="mono muted" style="font-size:14px">' + esc(itemSku(it)) + '</span></td><td class="num">' + it.qty + '</td><td class="num">' + fmt(itemPrice(it)) + '</td><td class="num">' + fmt(itemPrice(it) * it.qty) + "</td></tr>";
        }).join("");
        var actions = "";
        if (!cancelled && s.status !== "Entregado") {
          var next = ORDER_STAGES[Math.min(5, s.etapa + 1)];
          if (canCancelSale(s)) actions += '<button class="btn danger-ghost" onclick="confirmCancelSale(\'' + s.folio + '\')">Cancelar pedido</button>';
          actions += '<button class="btn primary" onclick="advanceSale(\'' + s.folio + '\')">Avanzar a «' + next + "»</button>";
        }
        return screenHead("Pedidos · Detalle de pedido", "Pedido " + s.folio,
          "Seguimiento completo del pedido: línea de tiempo de etapas, productos, personalización, anticipo y fecha de entrega.",
          actions) +
        (cancelled ? '<div class="demo-note" style="margin-bottom:16px;background:var(--bad-soft);color:var(--bad)"><strong>Pedido cancelado.</strong> El stock no se había descontado: el pedido no se entregó, así que no se registró ningún movimiento de inventario.</div>' : "") +
        '<div class="detail-grid">' +
          '<div class="card"><h3>Línea de tiempo</h3><p class="card-sub">Recibido → en diseño → aprobado → en producción → listo → entregado.</p><div class="timeline">' + tl + "</div></div>" +
          '<div><div class="card" style="margin-bottom:14px"><h3>Datos del pedido</h3><p class="card-sub">Cliente, tipo y pagos del pedido.</p><div class="kv">' +
            '<div class="row"><span class="k">Cliente</span><span class="v">' + esc(clientName(s.clientId)) + "</span></div>" +
            (c ? '<div class="row"><span class="k">Contacto</span><span class="v">' + esc(c.phone || "—") + " · " + esc(c.social || "—") + "</span></div>" : "") +
            '<div class="row"><span class="k">Contacto preferido</span><span class="v">' + esc(s.contacto || "—") + "</span></div>" +
            '<div class="row"><span class="k">Tipo</span><span class="v">' + s.type + "</span></div>" +
            '<div class="row"><span class="k">Estado</span><span class="v">' + statusPill(s.status) + "</span></div>" +
            '<div class="row"><span class="k">Anticipo</span><span class="v">' + (s.anticipo ? fmt(s.anticipo) : "—") + "</span></div>" +
            (s.anticipo ? '<div class="row"><span class="k">Saldo pendiente</span><span class="v">' + fmt(total - s.anticipo) + "</span></div>" : "") +
            '<div class="row"><span class="k">Fecha de entrega</span><span class="v">' + (s.entrega ? esc(s.entrega) : "—") + "</span></div>" +
            '<div class="row"><span class="k">Total</span><span class="v">' + fmt(total) + "</span></div>" +
            "</div>" +
            (s.personalizacion ? '<h3 style="margin-top:18px">Personalización</h3><p style="margin:6px 0 0;font-size:14px">' + esc(s.personalizacion) + "</p>" : "") + imgRefHTML(s) +
          "</div>" +
          '<div class="card"><h3>Productos del pedido</h3><p class="card-sub">Artículos incluidos en este pedido.</p>' +
            '<table class="detail-items"><thead><tr><th style="text-align:left">Producto</th><th style="text-align:right">Cant.</th><th style="text-align:right">Precio</th><th style="text-align:right">Importe</th></tr></thead><tbody>' + rows + "</tbody></table>" +
            '<div class="cart-total"><span>Total</span><span>' + fmt(total) + "</span></div></div></div>" +
        "</div>";
      }

      /* ==================== INTERFAZ 8 · USUARIOS Y ROLES (RF19, RF20) ==================== */
      function viewUsuarios() {
        /* Cuentas del personal: las de la tabla usuario (administradora y
           empleado) más las demo de acceso, unidas por correo para no
           duplicar. La cuenta de cliente no va en esta tabla: se revisa
           en "Cuentas de clientes", abajo. */
        var staffAccounts = users.filter(function (u) { return String(u.rol).toLowerCase() !== "cliente"; });
        DEMO_ACCOUNTS.forEach(function (a) {
          if (a.rol === "cliente") return;
          var exists = staffAccounts.some(function (u) { return u.email.toLowerCase() === a.email.toLowerCase(); });
          if (!exists) staffAccounts.push({ name: a.name, email: a.email, rol: a.rol === "admin" ? "Administradora" : "Empleado", estado: "Activo" });
        });
        var rows = staffAccounts.map(function (u) {
          return '<tr><td class="cell-main"><div style="display:flex;gap:10px;align-items:center"><span class="avatar" style="width:34px;height:34px;font-size:14px">' + initials(u.name) + "</span>" + esc(u.name) + "</div></td>" +
            "<td data-l='Correo'>" + esc(u.email) + "</td>" +
            "<td data-l='Rol'>" + (u.rol === "Administradora" ? '<span class="pill warn">Administradora</span>' : '<span class="pill flat">Empleado</span>') + "</td>" +
            "<td data-l='Estado'><span class='pill ok'>" + esc(u.estado) + "</span></td></tr>";
        }).join("");
        /* Cuentas de clientes: la demo y las que se crean en «Registrarse».
           El personal no las crea: cada cliente se registra solo. */
        var clientAccountRows = accounts.filter(function (a) { return a.rol === "cliente"; }).map(function (a) {
          var c = a.clientId ? clientById(a.clientId) : null;
          return '<tr><td class="cell-main">' + esc(a.name) + '</td><td data-l="Correo">' + esc(a.email) + '</td><td data-l="Teléfono">' + esc(c && c.phone ? c.phone : "—") + '</td><td data-l="Registro">' + esc(a.fecha || "—") + '</td><td data-l="Estado"><span class="pill ok">Activa</span></td></tr>';
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 09 · Usuarios</div><h2>Usuarios y roles</h2>' +
        '<p>Cuentas con acceso al sistema y su rol. Solo la administradora puede crear usuarios del personal; la administradora actual es Ana Patricia Reyes Molina. Las cuentas de clientes no las crea el personal: cada cliente se registra solo en «Registrarse».</p></div></div>' +
        '<div class="table-card" style="margin-bottom:16px"><table class="rtable"><thead><tr><th>Usuario</th><th>Correo</th><th>Rol</th><th>Estado</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
        '<div class="card" style="margin-bottom:16px"><h3>Cuentas de clientes</h3><p class="card-sub">Las cuentas de clientes de Lumen para revisar: la demo y las que se registran solas. Aquí se ve quién se registró, con qué correo y teléfono, y cuándo aceptó los términos.</p>' +
        '<div class="table-card"><table class="rtable"><thead><tr><th>Cliente</th><th>Correo</th><th>Teléfono</th><th>Registro</th><th>Estado</th></tr></thead><tbody>' +
        (clientAccountRows || '<tr><td class="empty">Todavía no hay cuentas de clientes registradas.</td></tr>') + "</tbody></table></div></div>" +
        '<div class="card form-card"><h3>Crear usuario</h3><p class="card-sub">Estás creando como administradora. El rol define qué puede hacer cada cuenta: la administradora gestiona usuarios y todo el sistema; el empleado opera catálogo, inventario, pedidos, reportes y calendario.</p><div class="form-error" id="formError"></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="usName">Nombre completo</label><input id="usName" type="text" placeholder="Nombre y apellido" /></div>' +
          '<div class="field"><label for="usEmail">Correo electrónico</label><input id="usEmail" type="email" placeholder="nombre@lumen.mx" /></div>' +
          '<div class="field"><label for="usRol">Rol</label><select id="usRol"><option>Empleado</option><option>Administradora</option></select></div>' +
          '<div class="field"><label for="usPass">Contraseña inicial</label><input id="usPass" type="password" placeholder="Contraseña inicial" /></div>' +
          "</div>" +
          '<label class="terms-check"><input type="checkbox" id="usTerms" /> <span>La persona acepta los términos y condiciones y el aviso de privacidad de Lumen. La casilla viene sin marcar: hay que marcarla para crear el usuario, y la aceptación queda registrada con fecha.</span></label>' +
          '<div style="display:flex;gap:18px;flex-wrap:wrap;margin:-4px 0 12px"><button type="button" class="linklike" onclick="go(\'terminos\')">Leer los términos y condiciones</button><button type="button" class="linklike" onclick="go(\'privacidad\')">Leer el aviso de privacidad</button></div>' +
          '<div class="form-foot"><button class="btn primary" onclick="saveUser()">Crear usuario</button></div></div>' +
        '<div class="card"><h3>Registro de aceptación de términos</h3><p class="card-sub">Quién aceptó los términos y condiciones y cuándo (de la lista de cumplimiento). Se llena automáticamente al crear un usuario.</p><div id="termsLogWrap"></div></div>';
      }
      function paintTermsLog() {
        var wrap = $("termsLogWrap"); if (!wrap) return;
        if (!termAcceptances.length) { wrap.innerHTML = '<p class="muted" style="font-size:14px">Todavía no hay aceptaciones registradas en esta sesión. Crea un usuario marcando la casilla de aceptación y aparecerá aquí.</p>'; return; }
        var rows = termAcceptances.map(function (a) {
          return "<tr><td class='cell-main'>" + esc(a.name) + "</td><td data-l='Correo'>" + esc(a.email) + "</td><td data-l='Fecha de aceptación'>" + esc(a.fecha) + "</td></tr>";
        }).join("");
        wrap.innerHTML = '<div class="table-card"><table class="rtable"><thead><tr><th>Usuario</th><th>Correo</th><th>Fecha de aceptación</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
      }
      function saveUser() {
        var name = $("usName").value.trim(), email = $("usEmail").value.trim();
        var pass = $("usPass").value;
        if (!name || !email || email.indexOf("@") < 0) { showError("Escribe el nombre y un correo válido para crear el usuario."); return; }
        if (!pass || pass.length < 6) { showError("Escribe una contraseña inicial de al menos 6 caracteres para el usuario."); return; }
        for (var i = 0; i < users.length; i++) if (users[i].email.toLowerCase() === email.toLowerCase()) { showError("Ya existe un usuario con ese correo."); return; }
        if (findAccount(email)) { showError("Ya existe una cuenta con ese correo."); return; }
        if (!$("usTerms").checked) { showError("Falta la aceptación de los términos y condiciones: marca la casilla (viene sin marcar) para crear el usuario."); return; }
        var rol = $("usRol").value;
        var rolCode = rol === "Administradora" ? "admin" : "empleado";
        users.push({ name: name, email: email, rol: rol, estado: "Activo", clientId: null });
        var acc = { email: email, pass: pass, rol: rolCode, name: name, clientId: null, fecha: fmtFecha(todayInput()) };
        registeredAccounts.push(acc);
        accounts.push(acc);
        termAcceptances.unshift({ name: name, email: email, fecha: fmtFecha(todayInput()) });
        saveState();
        go("usuarios");
        toast("Usuario " + name + " creado con rol " + rol.toLowerCase() + " y ya puede iniciar sesión con su correo y contraseña. Aceptación de términos registrada el " + fmtFecha(todayInput()) + ".");
      }

      /* ==================== INTERFAZ 9 · AVISO DE PRIVACIDAD (puntos 1, 5, 12, 13, 32 y 35) ==================== */
      function viewPrivacidad() {
        /* Página pública (no del sistema): título en <h1>, sin botón
           Volver del cascarón del sistema. */
        return '<h1>Aviso de privacidad</h1>' +
          '<p class="section-sub">Cómo trata Lumen los datos personales que guarda el sistema: qué se guarda, para qué, cuánto tiempo y qué derechos tiene cada cliente.</p>' +
        '<div class="card legal-card">' +
          "<h3>Responsable de los datos</h3>" +
          "<p>Lumen — Papelería y diseño, Av. José López Portillo 338, Parque Residencial Coacalco, Coacalco, Estado de México. Encargada: Ana Patricia Reyes Molina. Contacto: Instagram y WhatsApp de la tienda.</p>" +
          "<h3>Qué datos se guardan</h3>" +
          "<ul><li><strong>De los clientes:</strong> nombre, teléfono, red social de contacto (Instagram, WhatsApp o Facebook) y su usuario en esa red, cuando lo da.</li>" +
          "<li><strong>De los pedidos:</strong> productos comprados, cantidades, tipo de pedido, personalización solicitada, anticipo, saldo y fecha de entrega.</li>" +
          "<li><strong>De los usuarios del sistema:</strong> nombre, correo, rol y la fecha en que aceptaron los términos y condiciones.</li></ul>" +
          "<p>No se piden datos que no se necesitan: nada de domicilios, documentos de identidad, datos bancarios ni fechas de nacimiento.</p>" +
          "<h3>Para qué se usan</h3>" +
          "<p>Solo para operar la tienda: registrar y entregar pedidos, controlar el inventario, avisar al cliente por su red social de contacto cuando su pedido está listo y llevar las cuentas de ventas. Los datos no se venden, no se rentan y no se usan para publicidad ni para entrenar inteligencia artificial.</p>" +
          "<h3>Cuánto tiempo se guardan</h3>" +
          "<p>Los datos de cada cliente y sus pedidos se conservan mientras dure su relación con la tienda y hasta <strong>24 meses después de su último pedido</strong>. Cumplido ese plazo, se eliminan del sistema. Los datos de los usuarios del sistema se conservan mientras su cuenta esté activa.</p>" +
          "<h3>Tus derechos: acceso, corrección y borrado</h3>" +
          "<ul><li><strong>Acceso:</strong> en el detalle de cada cliente se puede ver todo lo que el sistema guarda de él.</li>" +
          "<li><strong>Descarga:</strong> el botón «Descargar mis datos» de su ficha entrega una copia en CSV de sus datos y sus pedidos.</li>" +
          "<li><strong>Corrección:</strong> si un dato está mal, se corrige en la ficha del cliente o se pide por Instagram o WhatsApp.</li>" +
          "<li><strong>Borrado:</strong> el botón «Eliminar cliente» de su ficha borra sus datos personales (teléfono y red social) del sistema, con confirmación previa. Sus pedidos se conservan y se muestran con el cliente como «Cliente eliminado», así que los reportes no cambian.</li></ul>" +
          "<p>También puedes consultar tus derechos como consumidor en la Procuraduría Federal del Consumidor (PROFECO): <a href=\"" + PROFECO_LINK + "\" target=\"_blank\" rel=\"noopener noreferrer\">www.gob.mx/profeco</a>.</p>" +
          "<h3>Quién más procesa los datos</h3>" +
          "<p>El sistema se hospeda en Render (plan gratuito). Ningún otro proveedor procesa los datos de los clientes: no hay analítica, anuncios ni rastreadores de terceros.</p>" +
          "<h3>Cookies</h3>" +
          "<p>Este sistema solo usa la cookie técnica necesaria para mantener la sesión iniciada. Al entrar se muestra un banner con las opciones Aceptar y Rechazar; si se rechaza, solo se conserva esa cookie de sesión.</p>" +
          "<h3>Reclamos de derechos de autor</h3>" +
          "<p>Si consideras que algún contenido del sistema usa material tuyo sin permiso, escribe por Instagram o WhatsApp de la tienda o acude a la dirección de este aviso y se revisará el reclamo.</p>" +
        "</div>";
      }

      /* ==================== INTERFAZ 11 · CUMPLIMIENTO: LOS 35 PUNTOS ==================== */
      /* La lista de 35 puntos antes de lanzar una app (reel de @bybrayan.ai),
         en el mismo orden y grupos de la lista que Javier ya tiene. */
      var CHECKLIST = [
        { group: "Legal y términos", items: [
          { n: 1, t: "Agregar una política de privacidad.", s: "Cumple", w: "Existe la página «Aviso de privacidad», enlazada en el pie de todas las pantallas: qué datos se guardan, para qué, cuánto tiempo y los derechos de cada cliente." },
          { n: 2, t: "Agregar términos y condiciones.", s: "Cumple", w: "Existe la página «Términos y condiciones», enlazada en el pie y desde el alta de usuarios." },
          { n: 16, t: "Poner una casilla sin marcar para aceptar los términos.", s: "Cumple", w: "Al registrarse como cliente hay que marcar la casilla de aceptación de los términos y condiciones; sin marcarla no se puede crear la cuenta. Al crear un usuario en «Usuarios y roles», la casilla también viene sin marcar y sin ella no se puede crear la cuenta." },
          { n: 17, t: "Agregar una política de reembolsos.", s: "No aplica", w: "Lumen no vende ni cobra en línea: los pagos son en tienda, así que no hay reembolsos en línea que regular. La cancelación de un personalizado se trata con la encargada en tienda, como dicen los términos." },
          { n: 18, t: "Que cancelar sea tan fácil como suscribirse.", s: "No aplica", w: "El sistema no tiene suscripciones ni planes de pago: no hay nada que suscribir ni que cancelar." },
          { n: 23, t: "Registrar quién aceptó los términos y cuándo.", s: "Cumple", w: "Cada aceptación queda registrada con nombre, correo y fecha en el «Registro de aceptación de términos» de Usuarios y roles." },
          { n: 26, t: "Tener un canal para reclamos de derechos de autor.", s: "Cumple", w: "Los reclamos se reciben en los datos de contacto de Lumen publicados en el pie y en el aviso de privacidad (punto 35)." },
          { n: 35, t: "Agregar los datos de contacto de tu empresa.", s: "Cumple", w: "Publicados en el pie de todas las pantallas y en el aviso: Av. José López Portillo 338, Parque Residencial Coacalco, e Instagram y WhatsApp de la tienda." }
        ] },
        { group: "Datos y privacidad", items: [
          { n: 3, t: "Agregar un banner de cookies.", s: "Cumple", w: "Al iniciar sesión aparece el banner con Aceptar y Rechazar con el mismo peso; solo se usa la cookie técnica de sesión." },
          { n: 4, t: "Poner un enlace de baja en tus correos.", s: "No aplica", w: "El sistema no envía correos de marketing ni boletines: no hay correos de los que darse de baja." },
          { n: 5, t: "Definir cuánto tiempo guardas los datos.", s: "Cumple", w: "El aviso de privacidad lo dice: los datos se conservan mientras dure la relación con la tienda y hasta 24 meses después del último pedido." },
          { n: 12, t: "Permitir descargar los datos.", s: "Cumple", w: "Botón «Descargar mis datos» en la ficha de cada cliente, más la exportación CSV de clientes, pedidos e inventario." },
          { n: 13, t: "Permitir borrar los datos.", s: "Cumple", w: "Botón «Eliminar cliente» en su ficha, con confirmación: se borran su teléfono y su red social; sus pedidos se conservan y se muestran con el cliente como «Cliente eliminado»." },
          { n: 19, t: "No pedir datos que no necesitas.", s: "Cumple", w: "Los formularios solo piden lo necesario: del cliente, nombre, teléfono y red social de contacto; nada de domicilios, documentos ni datos bancarios." },
          { n: 22, t: "Pedir permiso a los padres para datos de menores.", s: "No aplica", w: "El sistema solo registra a los clientes que compran en la tienda y no recoge datos de menores de edad." },
          { n: 25, t: "Pedir permiso aparte para el marketing.", s: "No aplica", w: "Lumen no envía marketing ni publicidad desde el sistema: no hay permiso de marketing que pedir." },
          { n: 27, t: "No entrenar a la IA con datos de usuarios sin permiso.", s: "No aplica", w: "El sistema no entrena ninguna inteligencia artificial con los datos de los usuarios." },
          { n: 28, t: "Avisar de la renovación automática.", s: "No aplica", w: "No hay suscripciones ni cobros recurrentes: no existe ninguna renovación automática que avisar." },
          { n: 29, t: "Auditar los SDKs, la analítica y el rastreo.", s: "No aplica", w: "El sistema no usa analítica, anuncios ni rastreadores de terceros que auditar." },
          { n: 30, t: "Firmar acuerdos de datos con tus proveedores.", s: "No aplica", w: "Ningún proveedor externo procesa los datos de los clientes del sistema." },
          { n: 31, t: "Bloquear los rastreadores hasta que acepten.", s: "No aplica", w: "No hay rastreadores que bloquear: el sistema no instala ninguno, acepte o no el banner de cookies." },
          { n: 32, t: "Publicar qué proveedores procesan datos.", s: "Cumple", w: "El aviso de privacidad lo publica: el único proveedor involucrado es el hospedaje del sistema en Render." }
        ] },
        { group: "Accesibilidad", items: [
          { n: 6, t: "Arreglar el contraste de colores.", s: "Cumple", w: "Contraste revisado y corregido: los textos secundarios y las etiquetas de estado se oscurecieron para superar el mínimo legible sobre el fondo y las tarjetas." },
          { n: 8, t: "Agregar texto alternativo a las imágenes.", s: "Cumple", w: "Todas las fotos de producto tienen texto alternativo que describe lo que se ve en la imagen." },
          { n: 9, t: "Activar la navegación con teclado.", s: "Cumple", w: "Todo el sistema se recorre con la tecla Tab y el elemento enfocado se marca con un contorno visible." }
        ] },
        { group: "Honestidad y contenido", items: [
          { n: 7, t: "Quitar las cuentas regresivas falsas.", s: "Cumple", w: "El sistema no usa cuentas regresivas ni mensajes de urgencia falsa en ninguna pantalla." },
          { n: 10, t: "No usar logos de clientes sin permiso.", s: "Cumple", w: "No se muestran logos de clientes ni de terceros; el sistema solo usa el nombre de Lumen." },
          { n: 11, t: "Verificar las licencias de imágenes, fuentes y código.", s: "Cumple", w: "Las fuentes usadas (IBM Plex) son de licencia abierta y el código del sistema es propio del proyecto." },
          { n: 14, t: "Quitar los patrones engañosos.", s: "Cumple", w: "Revisado: los botones dicen lo que hacen, no hay casillas premarcadas, ni textos que empujen a aceptar algo sin leerlo; Aceptar y Rechazar pesan igual en el banner." },
          { n: 15, t: "Etiquetar el contenido hecho con IA.", s: "No aplica", w: "El proyecto decidió no etiquetar las fotos: las fotos de producto se muestran sin rótulo en el catálogo, el detalle y la personalización." },
          { n: 20, t: "Quitar las reseñas falsas.", s: "Cumple", w: "El sistema no muestra reseñas, testimonios ni calificaciones de ningún tipo." },
          { n: 21, t: "Quitar las promesas que no puedes probar.", s: "Cumple", w: "Los textos solo describen lo que el sistema sí hace; no se prometen resultados ni disponibilidad que no se puedan cumplir." },
          { n: 24, t: "Cumplir las licencias de lo que usas.", s: "Cumple", w: "Se respetan las licencias de las fuentes y del código abierto que usa el sistema." },
          { n: 33, t: "Prometer una disponibilidad realista.", s: "Cumple", w: "Se avisa en el acceso y en los términos: el plan gratuito de Render puede tardar hasta un minuto en despertar en el primer acceso tras un rato sin uso." },
          { n: 34, t: "Quitar los cargos ocultos.", s: "Cumple", w: "Sin cargos ocultos: cada pedido muestra productos, cantidades, anticipo, saldo y total completos antes de confirmarse." }
        ] }
      ];
      function viewCumplimiento() {
        var cumple = 0, noAplica = 0, total = 0;
        CHECKLIST.forEach(function (g) { g.items.forEach(function (it) { total++; if (it.s === "Cumple") cumple++; else noAplica++; }); });
        var groups = CHECKLIST.map(function (g) {
          var rows = g.items.map(function (it) {
            var pill = it.s === "Cumple" ? '<span class="pill ok">Cumple</span>' : '<span class="pill flat">No aplica</span>';
            return '<tr><td class="cell-main mono">#' + it.n + '</td><td data-l="Punto">' + esc(it.t) + '</td><td data-l="Estado">' + pill + '</td><td data-l="Cómo queda en Lumen" style="max-width:420px">' + esc(it.w) + "</td></tr>";
          }).join("");
          return '<h3 style="font-size:16px;margin:20px 0 10px">' + esc(g.group) + '</h3>' +
            '<div class="table-card"><table class="rtable"><thead><tr><th>#</th><th>Punto de la lista</th><th>Estado</th><th>Cómo queda en Lumen</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Para usuarios nuevos y clientes</div><h2>Cumplimiento</h2>' +
        '<p>La lista de 35 puntos a revisar antes de lanzar una app, aplicada a Lumen punto por punto. Cada punto queda como <strong>Cumple</strong>, con la función real que lo cubre, o como <strong>No aplica</strong>, con el motivo. Fuente de la lista: reel de @bybrayan.ai.</p></div>' +
        '<div class="actions"><button class="btn" onclick="go(\'privacidad\')">Aviso de privacidad</button><button class="btn" onclick="go(\'terminos\')">Términos y condiciones</button></div></div>' +
        '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">' +
          '<div class="kpi"><div class="k-label">Puntos de la lista</div><div class="k-value">' + total + '</div><div class="k-sub">Checklist completa, en su orden original</div></div>' +
          '<div class="kpi"><div class="k-label">Cumple</div><div class="k-value">' + cumple + '</div><div class="k-sub">Con función real dentro del sistema</div></div>' +
          '<div class="kpi"><div class="k-label">No aplica</div><div class="k-value">' + noAplica + '</div><div class="k-sub">Con el motivo indicado en cada punto</div></div>' +
        '</div>' +
        '<div class="card terms-big"><h3>Términos y condiciones — las 35 normas</h3>' +
        '<p class="card-sub">El bloque completo de las normas, para leerlas antes de aceptarlas al crear una cuenta. Al registrarse como cliente hay que marcar la casilla de aceptación: sin ella no se crea la cuenta.</p>' +
        '<div class="terms-scroll">' + groups + '</div></div>';
      }

      /* ==================== INTERFAZ 12 · BASE DE DATOS (solo administradora) ====================
         Cómo está armado este módulo, en dos piezas:
         1) DB_TABLES define el ESQUEMA: las 10 tablas de la base de datos
            del proyecto (las del archivo lumen_mysql.sql), cada una con sus
            columnas, el tipo de dato y su clave o regla (PK, FK, NOT NULL,
            UNIQUE…). Esto es estructura: no cambia al usar el sistema.
         2) dbRows() arma las FILAS en vivo desde los mismos datos de ejemplo
            que usa todo el prototipo (products, clients, users, sales y
            movements). Por eso la base de datos siempre coincide con las
            demás pantallas: si se crea un producto, un cliente, un usuario o
            un pedido, su fila aparece aquí sin escribirla dos veces.
         Detalles del esquema que se respetan tal cual:
         - El stock NO es columna de «producto»: vive en «variante_producto»
           (stock_actual y stock_minimo, la alerta RF04). Cada producto
           tiene una o más variantes; la Agenda 2026 Floral tiene dos
           (Rosa y Azul). La talla queda en — (no se usa).
         - «producto.id_proveedor» apunta al proveedor que surte cada
           producto (3 proveedores de ejemplo); la tabla «proveedor»
           tiene esas 3 filas.
         - En «usuario», password_hash nunca se muestra: se ve como ••••••••.
         - En «venta» los valores de tipo y estado van como los guarda el
           esquema (normal/personalizado, recibido…entregado) y la fecha de
           los pedidos entregados es la de la gráfica de ventas por día de
           Reportes (20, 21 y 22/11/2026); el pedido #4 aún no tiene fecha
           de venta registrada y se muestra en —. */
      var DB_TABLES = [
        { key: "categoria", desc: "Grupos del catálogo de la tienda: agendas, stickers, sets, temporada y escritura (orden del SQL).", cols: [
          ["id_categoria", "INT AUTO_INCREMENT", "PK"],
          ["nombre", "VARCHAR(80)", "NOT NULL · UNIQUE"],
          ["descripcion", "TEXT", "—"] ] },
        { key: "proveedor", desc: "Proveedores de la tienda y los que cree la administradora.", cols: [
          ["id_proveedor", "INT AUTO_INCREMENT", "PK"],
          ["nombre", "VARCHAR(120)", "NOT NULL"],
          ["telefono", "VARCHAR(20)", "—"],
          ["correo", "VARCHAR(120)", "—"] ] },
        { key: "producto", desc: "Los productos del catálogo, con su categoría, SKU, precio y si son personalizables. El stock vive en variante_producto.", cols: [
          ["id_producto", "INT AUTO_INCREMENT", "PK"],
          ["id_categoria", "INT", "FK → categoria · NOT NULL"],
          ["id_proveedor", "INT", "FK → proveedor"],
          ["nombre", "VARCHAR(120)", "NOT NULL"],
          ["descripcion", "TEXT", "—"],
          ["sku", "VARCHAR(40)", "NOT NULL · UNIQUE"],
          ["precio", "DECIMAL(10,2)", "NOT NULL · ≥ 0"],
          ["imagen_url", "VARCHAR(255)", "—"],
          ["es_personalizable", "BOOLEAN", "NOT NULL · DEFAULT false"] ] },
        { key: "variante_producto", desc: "Variantes de cada producto: aquí vive el stock actual y el stock mínimo de la alerta de stock bajo (por variante). La Agenda 2026 Floral tiene dos variantes (Rosa y Azul); los demás productos, una.", cols: [
          ["id_variante", "INT AUTO_INCREMENT", "PK"],
          ["id_producto", "INT", "FK → producto · NOT NULL"],
          ["talla", "VARCHAR(20)", "—"],
          ["color", "VARCHAR(40)", "—"],
          ["stock_actual", "INT", "NOT NULL · ≥ 0"],
          ["stock_minimo", "INT", "NOT NULL · ≥ 0"] ] },
        { key: "cliente", desc: "Clientes de la tienda: nombre, teléfono y red social de contacto.", cols: [
          ["id_cliente", "INT AUTO_INCREMENT", "PK"],
          ["nombre", "VARCHAR(120)", "NOT NULL"],
          ["telefono", "VARCHAR(20)", "—"],
          ["red_social", "VARCHAR(80)", "—"] ] },
        { key: "usuario", desc: "Cuentas con acceso al sistema y su rol. La contraseña se guarda como hash y nunca se muestra. La cuenta de cliente se liga a su registro de cliente con id_cliente.", cols: [
          ["id_usuario", "INT AUTO_INCREMENT", "PK"],
          ["nombre", "VARCHAR(120)", "NOT NULL"],
          ["correo", "VARCHAR(120)", "NOT NULL · UNIQUE"],
          ["password_hash", "VARCHAR(255)", "NOT NULL"],
          ["rol", "VARCHAR(20)", "administradora | empleado | cliente"],
          ["id_cliente", "INT", "FK → cliente"] ] },
        { key: "venta", desc: "Los pedidos de la tienda, con su cliente, tipo, estado, personalización, anticipo, total y pago (pagado y método de pago).", cols: [
          ["id_venta", "INT AUTO_INCREMENT", "PK"],
          ["id_cliente", "INT", "FK → cliente · NOT NULL"],
          ["id_usuario", "INT", "FK → usuario · NOT NULL"],
          ["tipo", "VARCHAR(20)", "normal | personalizado"],
          ["estado", "VARCHAR(20)", "recibido … entregado · cancelado"],
          ["detalle_personalizacion", "TEXT", "—"],
          ["imagen_referencia_url", "VARCHAR(255)", "—"],
          ["fecha_entrega", "DATE", "—"],
          ["anticipo", "DECIMAL(10,2)", "NOT NULL · ≥ 0"],
          ["total", "DECIMAL(10,2)", "NOT NULL · ≥ 0"],
          ["pagado", "BOOLEAN", "NOT NULL · DEFAULT false"],
          ["metodo_pago", "VARCHAR(20)", "—"],
          ["fecha", "TIMESTAMP", "DEFAULT CURRENT_TIMESTAMP"] ] },
        { key: "detalle_venta", desc: "Los productos de cada venta: qué variante se vendió, cuántas piezas y a qué precio unitario.", cols: [
          ["id_detalle", "INT AUTO_INCREMENT", "PK"],
          ["id_venta", "INT", "FK → venta · NOT NULL"],
          ["id_variante", "INT", "FK → variante_producto · NOT NULL"],
          ["cantidad", "INT", "NOT NULL · > 0"],
          ["precio_unitario", "DECIMAL(10,2)", "NOT NULL · ≥ 0"] ] },
        { key: "movimiento_inventario", desc: "La bitácora de entradas y salidas de inventario: variante, usuario, tipo, cantidad, motivo y fecha.", cols: [
          ["id_movimiento", "INT AUTO_INCREMENT", "PK"],
          ["id_variante", "INT", "FK → variante_producto · NOT NULL"],
          ["id_usuario", "INT", "FK → usuario · NOT NULL"],
          ["tipo", "VARCHAR(10)", "entrada | salida"],
          ["cantidad", "INT", "NOT NULL · > 0"],
          ["motivo", "VARCHAR(120)", "—"],
          ["fecha", "TIMESTAMP", "DEFAULT CURRENT_TIMESTAMP"] ] },
        { key: "aceptacion_terminos", desc: "Quién aceptó los términos y condiciones y cuándo: se llena al crear un usuario con la casilla de aceptación marcada.", cols: [
          ["id", "INT AUTO_INCREMENT", "PK"],
          ["id_usuario", "INT", "FK → usuario · NOT NULL"],
          ["fecha", "TIMESTAMP", "DEFAULT CURRENT_TIMESTAMP"] ] }
      ];
      function dbTableDef(key) { for (var i = 0; i < DB_TABLES.length; i++) if (DB_TABLES[i].key === key) return DB_TABLES[i]; return null; }
      function dbUserId(name) { for (var i = 0; i < users.length; i++) if (users[i].name === name) return i + 1; return 1; }
      /* El estado del pedido como lo guarda el esquema (CHECK de «venta») */
      function dbEstadoVenta(status) {
        var map = { "Entregado": "entregado", "En producción": "en_produccion", "Recibido": "recibido", "En diseño": "en_diseno", "Aprobado": "aprobado", "Listo": "listo", "Cancelado": "cancelado" };
        return map[status] || String(status).toLowerCase();
      }
      /* Las filas de cada tabla, armadas desde los datos de ejemplo del sistema */
      function dbRows(key) {
        if (key === "categoria") return CATEGORIES.map(function (c, i) { return [i + 1, c, "—"]; });
        if (key === "proveedor") return suppliers.map(function (s) { return [s.id, s.name, s.phone || "—", s.email || "—"]; });
        if (key === "producto") return activeProducts().map(function (p) {
          var catId = CATEGORIES.indexOf(p.cat) + 1;
          return [p.id, catId > 0 ? catId : "—", p.supplierId || "—", p.name, p.desc || "—", p.sku, fmt(p.price), p.img || "—", p.personalizable ? "true" : "false"];
        });
        if (key === "variante_producto") {
          var rows = [];
          activeProducts().forEach(function (p) { (p.variants || []).forEach(function (v) { rows.push([v.vid, p.id, "—", v.label === "Única" ? "—" : v.label, v.stock, v.min]); }); });
          return rows;
        }
        if (key === "cliente") return clients.map(function (c) { return [c.id, c.name, c.phone || "—", c.social || "—"]; });
        if (key === "usuario") return users.map(function (u, i) { return [i + 1, u.name, u.email, "••••••••", String(u.rol).toLowerCase(), u.clientId || "—"]; });
        if (key === "venta") return sales.map(function (s) {
          return [s.folio.replace("#", ""), s.clientId, 1, s.type.toLowerCase(), dbEstadoVenta(s.status), s.personalizacion || "—", s.imgRef || "—", s.entrega || "—", fmt(s.anticipo || 0), fmt(saleTotal(s)), s.pagado ? "true" : "false", s.metodoPago || "—", s.fecha ? fmtFecha(s.fecha) : "—"];
        });
        if (key === "detalle_venta") {
          var rows = [], n = 0;
          sales.forEach(function (s) { s.items.forEach(function (it) { var p = prod(it.pid); n++; rows.push([n, s.folio.replace("#", ""), it.vid || it.pid, it.qty, fmt(itemPrice(it))]); }); });
          return rows;
        }
        if (key === "movimiento_inventario") return movements.map(function (m, i) {
          return [i + 1, m.vid || m.pid, dbUserId(m.user), m.kind.toLowerCase(), m.qty, m.reason, m.fecha || m.date];
        });
        if (key === "aceptacion_terminos") return termAcceptances.map(function (a, i) { return [i + 1, dbUserId(a.name), a.fecha]; });
        return [];
      }
      function openDbTable(key) { state.dbTable = key; go("db-tabla"); }

      /* Lista de las 10 tablas con sus columnas y filas, y los 6 índices del esquema */
      function viewBaseDatos() {
        var totalCols = 0, totalRows = 0;
        DB_TABLES.forEach(function (t) { totalCols += t.cols.length; totalRows += dbRows(t.key).length; });
        var rows = DB_TABLES.map(function (t) {
          return '<tr><td class="cell-main mono">' + t.key + '</td><td data-l="Descripción" style="max-width:380px">' + esc(t.desc) + '</td>' +
            '<td class="num" data-l="Columnas">' + t.cols.length + '</td><td class="num" data-l="Filas">' + dbRows(t.key).length + "</td>" +
            '<td data-l="Acción"><button class="btn small" onclick="openDbTable(\'' + t.key + '\')">Ver tabla</button></td></tr>';
        }).join("");
        var idx = [
          ["idx_producto_categoria", "producto (id_categoria)"],
          ["idx_variante_producto", "variante_producto (id_producto)"],
          ["idx_venta_cliente", "venta (id_cliente)"],
          ["idx_detalle_venta", "detalle_venta (id_venta)"],
          ["idx_movimiento_variante", "movimiento_inventario (id_variante)"],
          ["idx_aceptacion_usuario", "aceptacion_terminos (id_usuario)"]
        ];
        var idxRows = idx.map(function (x) {
          return '<tr><td class="cell-main mono">' + x[0] + '</td><td data-l="Sobre">' + x[1] + "</td></tr>";
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 10 · Base de datos</div><h2>Base de datos</h2>' +
        '<p>El esquema MySQL del proyecto (el de la Fase 2), en vista de solo lectura y solo para la administradora: las 10 tablas con su número de columnas y de filas. Al abrir una tabla se ven sus columnas, con tipo y clave, y sus filas con los datos registrados: ' + activeProducts().length + ' productos, ' + clients.filter(function (c) { return !c.deleted; }).length + ' clientes, ' + sales.length + ' pedidos y sus movimientos.</p></div></div>' +
        '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">' +
          '<div class="kpi"><div class="k-label">Tablas</div><div class="k-value">' + DB_TABLES.length + '</div><div class="k-sub">Tablas del esquema de Lumen</div></div>' +
          '<div class="kpi"><div class="k-label">Columnas en total</div><div class="k-value">' + totalCols + '</div><div class="k-sub">Sumando las columnas de las 10 tablas</div></div>' +
          '<div class="kpi"><div class="k-label">Filas registradas</div><div class="k-value">' + totalRows + '</div><div class="k-sub">Registros guardados en el sistema</div></div>' +
        '</div>' +
        '<div class="table-card" style="margin-bottom:16px"><table class="rtable"><thead><tr><th>Tabla</th><th>Descripción</th><th class="num">Columnas</th><th class="num">Filas</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<div class="card"><h3>Índices del esquema</h3><p class="card-sub">Los 6 índices que crea el esquema para buscar más rápido por categoría, producto, cliente, venta, variante y aceptación de términos.</p>' +
        '<div class="table-card"><table class="rtable"><thead><tr><th>Índice</th><th>Sobre</th></tr></thead><tbody>' + idxRows + "</tbody></table></div></div>";
      }

      /* Detalle de una tabla: primero su definición (columnas) y luego sus filas */
      function viewDbTabla() {
        var t = dbTableDef(state.dbTable) || DB_TABLES[0];
        var colRows = t.cols.map(function (c) {
          return '<tr><td class="cell-main mono">' + c[0] + '</td><td data-l="Tipo"><span class="mono">' + c[1] + '</span></td><td data-l="Clave / regla">' + c[2] + "</td></tr>";
        }).join("");
        var rows = dbRows(t.key);
        var headRow = "<tr>" + t.cols.map(function (c) { return "<th>" + c[0] + "</th>"; }).join("") + "</tr>";
        var body = rows.map(function (r) {
          return "<tr>" + r.map(function (v, i) {
            var val = v === "—" ? '<span class="muted">—</span>' : esc(v);
            return '<td data-l="' + t.cols[i][0] + '"' + (i === 0 ? ' class="cell-main mono"' : "") + ">" + val + "</td>";
          }).join("") + "</tr>";
        }).join("");
        return screenHead("Base de datos · Tabla", t.key,
          esc(t.desc) + " Vista de solo lectura: arriba la definición de la tabla y abajo sus filas con los datos registrados.",
          "") +
        '<div class="card" style="margin-bottom:16px"><h3>Columnas de la tabla (' + t.cols.length + ')</h3><p class="card-sub">Definición de cada columna en el esquema MySQL: nombre, tipo de dato y su clave o regla (PK = llave primaria, FK = llave foránea hacia otra tabla).</p>' +
          '<div class="table-card"><table class="rtable"><thead><tr><th>Columna</th><th>Tipo</th><th>Clave / regla</th></tr></thead><tbody>' + colRows + "</tbody></table></div></div>" +
        '<h3 style="font-size:16px;margin-bottom:10px">Filas de la tabla (' + rows.length + ")</h3>" +
        (rows.length
          ? '<div class="table-card"><table class="rtable"><thead>' + headRow + "</thead><tbody>" + body + "</tbody></table></div>"
          : '<div class="card"><p class="muted" style="margin:0">Esta tabla todavía no tiene registros.</p></div>');
      }

      /* ==================== PANTALLA DE INICIO (HOME PÚBLICA) ====================
         La tienda vista por el cliente: nav bar, hero, productos, modelos,
         nosotros y cómo lo manejamos. No toca los datos ni la lógica del
         sistema: solo lee el mismo arreglo products del proyecto. */
      var HOME_FILTER = "Todos";
      /* Modelos agrupados por las 5 categorías, igual que los datos
         (punto 7): la Pluma gel pastel (PL-001) es de Escritura, no de
         Agendas ni de Temporada. Ya no hay distinción especial entre
         Modelos y los datos: ambos usan p.cat. */
      var MODEL_GROUPS = [
        { cat: "Agendas", ids: [1, 2, 9] },
        { cat: "Stickers", ids: [3, 4, 10] },
        { cat: "Sets", ids: [5, 6, 11] },
        { cat: "Temporada", ids: [8, 12, 13] },
        { cat: "Escritura", ids: [7, 14, 15] }
      ];
      /* Ilustración SVG local de cada categoría (punto 9), para las
         secciones alternadas de Modelos y la franja del inicio. */
      var CAT_IMG = {
        "Agendas": "imagenes/cat-agendas.svg",
        "Stickers": "imagenes/cat-stickers.svg",
        "Sets": "imagenes/cat-sets.svg",
        "Temporada": "imagenes/cat-temporada.svg",
        "Escritura": "imagenes/cat-escritura.svg"
      };
      var CAT_ALT = {
        "Agendas": "Ilustración de una agenda con portada floral",
        "Stickers": "Ilustración de una hoja de stickers",
        "Sets": "Ilustración de un set de papelería",
        "Temporada": "Ilustración de rollos de washi tape con flores",
        "Escritura": "Ilustración de plumas de gel en tonos pastel"
      };
      /* Menú hamburguesa del home (móvil) */
      function toggleHomeMenu() {
        var n = $("homeLinks"); if (!n) return;
        var open = n.classList.toggle("open");
        var b = $("hamburgerBtn"); if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
      }
      function closeHomeMenu() {
        var n = $("homeLinks"); if (n) n.classList.remove("open");
        var b = $("hamburgerBtn"); if (b) b.setAttribute("aria-expanded", "false");
      }
      /* Productos del home: los 15 del catálogo, con filtro por categoría
         y buscador (punto 13): nombre, SKU, descripción o categoría. */
      function setHomeFilter(cat) { HOME_FILTER = cat; paintHomeProducts(); }
      function setHomeQuery(q) { state.homeQuery = q; paintHomeProducts(); paintHomeModelos(); }
      function paintHomeProducts() {
        var chips = $("homeFilterChips"); if (!chips) return;
        var cats = ["Todos"].concat(CATEGORIES);
        chips.innerHTML = cats.map(function (c) {
          return '<button class="chip' + (HOME_FILTER === c ? " on" : "") + '" onclick="setHomeFilter(\'' + c + '\')">' + c + "</button>";
        }).join("");
        var q = (state.homeQuery || "").trim().toLowerCase();
        var list = activeProducts().filter(function (p) {
          if (HOME_FILTER !== "Todos" && p.cat !== HOME_FILTER) return false;
          if (!q) return true;
          return p.name.toLowerCase().indexOf(q) >= 0 || p.sku.toLowerCase().indexOf(q) >= 0 ||
            (p.desc || "").toLowerCase().indexOf(q) >= 0 || (p.cat || "").toLowerCase().indexOf(q) >= 0;
        });
        list = sortByFavCats(list);
        $("homeProductGrid").innerHTML = list.length ? list.map(function (p) { return prodCardHTML(p); }).join("") : '<div class="empty">Ningún producto coincide con la búsqueda o el filtro.</div>';
        wireReveal();
      }
      /* Modelos del home: agrupados por categoría, con foto, precio y si son personalizables */
      function paintHomeModelos() {
        var wrap = $("homeModelos"); if (!wrap) return;
        var q = (state.homeQuery || "").trim().toLowerCase();
        wrap.innerHTML = MODEL_GROUPS.map(function (g) {
          var ids = g.ids.filter(function (id) {
            var p = prod(id); if (!p || p.deleted) return false;
            if (!q) return true;
            return p.name.toLowerCase().indexOf(q) >= 0 || p.sku.toLowerCase().indexOf(q) >= 0 || (p.desc || "").toLowerCase().indexOf(q) >= 0;
          });
          if (!ids.length) return "";
          var cards = ids.map(function (id) { var p = prod(id); return p ? prodCardHTML(p) : ""; }).join("");
          return '<section class="modelo-seccion" id="modelo-' + g.cat.toLowerCase() + '" aria-label="Modelos de ' + esc(g.cat) + '">' +
            (CAT_IMG[g.cat] ? '<div class="modelo-banner"><img src="' + sitePath(CAT_IMG[g.cat]) + '" alt="' + esc(CAT_ALT[g.cat] || ("Ilustración de " + g.cat.toLowerCase())) + '" width="600" height="400" loading="lazy" /></div>' : "") +
            "<h2>" + esc(g.cat) + " · " + ids.length + " modelos</h2>" +
            '<div class="catalog-grid modelo-grid">' + cards + "</div></section>";
        }).join("");
        wireReveal();
      }
      /* Cumplimiento como página pública (visitantes y clientes): la misma
         lista de 35 puntos. El contenido ya viene escrito en el HTML de
         la página; solo se pinta si el contenedor viene vacío. */
      function paintHomeCumplimiento() {
        var wrap = $("homeCumplimiento"); if (!wrap) return;
        if (wrap.children.length) return;
        wrap.innerHTML = viewCumplimiento();
      }
      /* ==================== CALENDARIO DE PEDIDOS ====================
         Rejilla mensual que marca los pedidos en su fecha a más tardar
         (fecha de entrega; si no tiene, su fecha de venta). El cliente ve
         solo sus pedidos; el personal ve todos. "Hoy" es 07/12/2026
         (todayInput), la fecha del proyecto. */
      var CAL_DAYS = ["L", "M", "X", "J", "V", "S", "D"];
      var CAL_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
      function calNav(d) {
        var m = state.calMonth + d, y = state.calYear;
        while (m < 0) { m += 12; y -= 1; }
        while (m > 11) { m -= 12; y += 1; }
        state.calMonth = m; state.calYear = y; state.calDay = null;
        renderView(state.view); renderNav();
      }
      /* Navegación del calendario del cliente: guarda su propio mes (el
         calendario del cliente abre en el mes de su pedido más reciente,
         no en el mes actual del personal). */
      function calNavCliente(d) {
        var m = state.calMonthCliente + d, y = state.calYearCliente;
        while (m < 0) { m += 12; y -= 1; }
        while (m > 11) { m -= 12; y += 1; }
        state.calMonthCliente = m; state.calYearCliente = y; state.calDay = null;
        renderView(state.view); renderNav();
      }
      function calSelectDay(key) {
        state.calDay = key;
        renderView(state.view); renderNav();
      }
      function calendarGridHTML(list, navFn) {
        navFn = navFn || "calNav";
        var y = state.calYear, m = state.calMonth;
        var first = new Date(y, m, 1);
        var startCol = (first.getDay() + 6) % 7; /* lunes = columna 0 */
        var daysInMonth = new Date(y, m + 1, 0).getDate();
        var todayKey = dateKey(todayDate());
        var byDay = {};
        list.forEach(function (s) {
          var k = saleDueKey(s);
          if (!k) return;
          if (!byDay[k]) byDay[k] = [];
          byDay[k].push(s);
        });
        var cells = "";
        for (var i = 0; i < startCol; i++) cells += '<div class="cal-day empty"></div>';
        for (var d = 1; d <= daysInMonth; d++) {
          var key = y + "-" + ("0" + (m + 1)).slice(-2) + "-" + ("0" + d).slice(-2);
          var daySales = byDay[key] || [];
          var cls = "cal-day" + (key === todayKey ? " today" : "") + (daySales.length ? " has-orders" : "") + (state.calDay === key ? " sel" : "");
          var chips = daySales.map(function (s) {
            return '<span class="cal-chip' + (s.status === "Entregado" ? " done" : "") + '">' + esc(s.folio) + "</span>";
          }).join("");
          cells += '<button type="button" class="' + cls + '" onclick="calSelectDay(\'' + key + '\')"><span class="cal-num">' + d + "</span>" + chips + "</button>";
        }
        var head = CAL_DAYS.map(function (d) { return '<div class="cal-head">' + d + "</div>"; }).join("");
        return '<div class="cal-nav"><button class="btn small" onclick="' + navFn + '(-1)">← Mes anterior</button><strong>' +
          CAL_MONTHS[m] + " de " + y + '</strong><button class="btn small" onclick="' + navFn + '(1)">Mes siguiente →</button></div>' +
          '<div class="cal-grid">' + head + cells + "</div>";
      }
      function calendarUpcomingHTML(list, showClient) {
        var t = todayDate();
        var upcoming = list.filter(function (s) { return s.status !== "Entregado" && s.status !== "Cancelado"; })
          .map(function (s) { return { s: s, d: saleDueDate(s) }; })
          .filter(function (x) { return x.d; })
          .sort(function (a, b) { return a.d - b.d; });
        if (!upcoming.length) return '<p class="muted" style="font-size:14px">No hay pedidos pendientes de entrega.</p>';
        var rows = upcoming.map(function (x) {
          var diff = Math.round((x.d - t) / 86400000);
          var when = diff < 0 ? "vencido hace " + (-diff) + (diff === -1 ? " día" : " días") : (diff === 0 ? "vence hoy" : "faltan " + diff + (diff === 1 ? " día" : " días"));
          return '<tr><td class="cell-main mono">Pedido ' + x.s.folio + '</td>' +
            (showClient === false ? "" : "<td data-l='Cliente'>" + esc(clientName(x.s.clientId)) + "</td>") +
            "<td data-l='Fecha a más tardar'>" + fmtDMY(x.d) + "</td><td data-l='Estado'>" + statusPill(x.s.status) + "</td><td data-l='Plazo'>" + when + "</td></tr>";
        }).join("");
        return '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th>' + (showClient === false ? "" : "<th>Cliente</th>") + '<th>Fecha a más tardar</th><th>Estado</th><th>Plazo</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
      }
      function calendarDayHTML(list, showClient) {
        if (!state.calDay) return "";
        var daySales = list.filter(function (s) { return saleDueKey(s) === state.calDay; });
        if (!daySales.length) return "";
        var d = parseISODate(state.calDay);
        var rows = daySales.map(function (s) {
          return '<tr><td class="cell-main mono">Pedido ' + s.folio + '</td>' +
            (showClient === false ? "" : "<td data-l='Cliente'>" + esc(clientName(s.clientId)) + "</td>") +
            "<td data-l='Productos'>" + s.items.map(function (it) { return esc(itemName(it)) + " ×" + it.qty; }).join(", ") + "</td><td data-l='Estado'>" + statusPill(s.status) + "</td><td data-l='Total' class='num'>" + fmt(saleTotal(s)) + "</td><td data-l='Acción'><button class='btn small' onclick='openSaleDetail(\"" + s.folio + "\")'>Detalle</button></td></tr>";
        }).join("");
        return '<h3 style="font-size:16px;margin:18px 0 10px">Pedidos del ' + fmtDMY(d) + '</h3>' +
          '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th>' + (showClient === false ? "" : "<th>Cliente</th>") + '<th>Productos</th><th>Estado</th><th class="num">Total</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>";
      }
      function openSaleDetail(folio) {
        if (state.role === "cliente") openClienteOrderDetail(folio);
        else openOrderDetail(folio);
      }

      /* ==================== INTERFAZ · CALENDARIO (personal) ========= */
      function viewCalendario() {
        var list = sales.slice();
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 07 · Calendario</div><h2>Calendario</h2>' +
        '<p>Los pedidos de la tienda en el calendario, marcados en su fecha a más tardar (fecha de entrega). Los entregados #1, #2 y #3 están en noviembre; el #4, en producción, vence el 10/12/2026. Toca un día para ver sus pedidos.</p></div></div>' +
        '<div class="card" style="margin-bottom:16px">' + calendarGridHTML(list) + "</div>" +
        calendarDayHTML(list) +
        '<h3 style="font-size:16px;margin:18px 0 10px">Próximos vencimientos</h3>' +
        '<p class="card-sub" style="margin-bottom:10px">Pedidos sin entregar, ordenados por su fecha a más tardar.</p>' +
        calendarUpcomingHTML(list);
      }

      /* ==================== VISTA DE CLIENTE ==========================
         Mi panel, Mis pedidos, Calendario, Personalizar y Mi cuenta.
         El cliente solo ve SUS pedidos (clientId === state.clientId). */
      function myAccount() {
        for (var i = 0; i < accounts.length; i++) if (accounts[i].clientId === state.clientId) return accounts[i];
        return null;
      }
      function openClienteOrderDetail(folio) { state.detailFolio = folio; go("cli-ped-detalle"); }
      function clientPageHTML(view, title, inner) {
        var tabs = [
          ["cliente-panel", "Mi panel"], ["cliente-pedidos", "Mis pedidos"], ["cliente-historial", "Historial"],
          ["cliente-calendario", "Calendario"], ["cliente-personalizar", "Personalizar"], ["cliente-cuenta", "Mi cuenta"],
          ["cliente-carrito", "Carrito"]
        ].map(function (t) {
          return '<a href="' + viewFile(t[0]) + '"' + (t[0] === view ? ' class="active"' : "") + ">" + t[1] + "</a>";
        }).join("");
        return '<main class="client-page"><h1>' + esc(title) + '</h1><nav class="client-tabs" aria-label="Secciones de mi cuenta">' + tabs + "</nav>" + inner + "</main>";
      }
      function viewClientePanel() {
        var c = myClient();
        var mine = mySales();
        var pending = mine.filter(function (s) { return s.status !== "Entregado" && s.status !== "Cancelado"; });
        var current = pending.map(function (s) { return { s: s, d: saleDueDate(s) }; }).sort(function (a, b) { return (a.d || new Date(8640000000000000)) - (b.d || new Date(8640000000000000)); })[0];
        var cur = current ? current.s : null;
        var due = cur ? saleDueDate(cur) : null;
        var currentCard = cur ?
          '<div class="card"><h3>Tu pedido en curso</h3><p class="card-sub">Pedido ' + cur.folio + ' · ' + esc(cur.status) + (due ? ' · llega aprox. el ' + fmtDMY(due) : "") + ' · Total ' + fmt(saleTotal(cur)) + '</p><div class="timeline order-timeline">' + timelineItemsHTML(cur) + '</div><div style="margin-top:12px"><button class="btn small" onclick=\'openClienteOrderDetail("' + cur.folio + '")\'>Ver mi pedido</button></div></div>' :
          '<div class="card"><h3>Tu pedido en curso</h3><p class="card-sub">Sin pedidos en curso: cuando pidas algo, aquí verás en qué etapa va.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn primary" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar un producto</a><a class="btn" href="' + sitePath("paginas/publicas/productos.html") + '">Ver catálogo</a></div></div>';
        var featuredList = sortByFavCats(activeProducts()).slice(0, 4);
        var featured = '<div class="card"><h3>Productos destacados</h3><p class="card-sub">' + (getPrefs().favCats.length ? "Para ti, según tus categorías favoritas." : "Lo más pedido en Lumen.") + '</p><div class="featured">' + featuredList.map(function (p) { return prodCardHTML(p); }).join("") + "</div></div>";
        return clientPageHTML("cliente-panel", "Mi panel", '' +
        '<div class="panel-band panel-cliente"><div><span class="panel-role">Mi cuenta · Cliente</span><h2>Hola, ' + esc(c ? c.name.split(" ")[0] : "cliente") + '</h2>' +
        '<p>Tu cuenta en Lumen: tu pedido en curso, productos para ti y cómo pedir. Recoges en tienda: Av. José López Portillo 338, Parque Residencial Coacalco, Coacalco, Estado de México.</p></div>' +
        '<div class="actions"><a class="btn primary" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar un producto</a></div></div>' +
        '<div class="panel-cliente">' + currentCard + featured +
        '<div class="quick-links"><h3>Accesos rápidos</h3>' +
        '<a class="btn primary" href="' + sitePath("paginas/publicas/productos.html") + '">Tienda</a>' +
        '<a class="btn" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar</a>' +
        '<a class="btn" href="' + sitePath("paginas/cliente/cliente-pedidos.html") + '">Mis pedidos</a>' +
        '<a class="btn" href="' + sitePath("paginas/cliente/carrito.html") + '">Mi carrito</a></div>' +
        '</div>');
      }
      function viewClientePedidos() {
        var mine = mySales().slice().reverse();
        var rows = mine.map(function (s) {
          var detail = s.items.map(function (it) { return esc(itemName(it)) + " ×" + it.qty; }).join(", ");
          var pay = "";
          if (!s.pagado && s.status !== "Cancelado") pay = ' <button class="btn small primary" onclick="openClientPay(\'' + s.folio + '\')">Pagar</button>';
          var payPill = s.status === "Cancelado" ? '<span class="pill flat">—</span>' : (s.pagado ? '<span class="pill ok">Pagado</span>' : '<span class="pill warn">Pendiente de pago</span>');
          var due = saleDueDate(s);
          return '<tr><td class="cell-main mono">Pedido ' + s.folio + "</td>" +
            "<td data-l='Productos' style='max-width:240px'>" + detail + "</td>" +
            "<td data-l='Tipo'>" + s.type + "</td><td data-l='Estado'>" + statusPill(s.status) + "</td>" +
            "<td data-l='Entrega'>" + (due ? fmtDMY(due) : "—") + "</td>" +
            "<td class='num' data-l='Anticipo'>" + (s.anticipo ? fmt(s.anticipo) : "—") + "</td>" +
            "<td class='num' data-l='Saldo'>" + fmt(saleTotal(s) - (s.anticipo || 0)) + "</td>" +
            "<td data-l='Pago'>" + payPill + "</td>" +
            "<td class='num' data-l='Total'>" + fmt(saleTotal(s)) + "</td>" +
            "<td data-l='Acciones'><div style='display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end'><button class='btn small' onclick='openClienteOrderDetail(\"" + s.folio + "\")'>Detalle</button>" + pay + "</div></td></tr>";
        }).join("");
        return clientPageHTML("cliente-pedidos", "Mis pedidos", '' +
        '<div class="screen-head"><div><div class="module-tag">Mi cuenta</div><h2>Mis pedidos</h2>' +
        '<p>Tus pedidos en Lumen: su estado, su fecha de entrega, su anticipo y su saldo, y su pago. El pago es simulado (prototipo): eliges el método y el pedido queda marcado como pagado. Tus compras ya entregadas están en el <a href="' + sitePath("paginas/cliente/cliente-historial.html") + '">Historial de compras</a>.</p></div>' +
        '<div class="actions"><a class="btn primary" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar un producto</a></div></div>' +
        (rows ? '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th><th>Productos</th><th>Tipo</th><th>Estado</th><th>Entrega</th><th class="num">Anticipo</th><th class="num">Saldo</th><th>Pago</th><th class="num">Total</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>"
              : emptyStateHTML("vacio-pedidos.svg", "Todavía no tienes pedidos", "Cuando hagas tu primer pedido, aparecerá aquí con su estado, su fecha de entrega y su saldo.", '<a class="btn primary" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar un producto</a><a class="btn" href="' + sitePath("paginas/publicas/productos.html") + '">Ver catálogo</a>')));
      }
      /* ==================== HISTORIAL DE COMPRAS (punto 0) ============
         Solo los pedidos ya entregados/completados del cliente, con fecha,
         productos, cantidades, total y estado. Se distingue de los pedidos
         en curso, que están en Mis pedidos. */
      function viewClienteHistorial() {
        var mine = mySales().filter(function (s) { return s.status === "Entregado"; }).slice().reverse();
        var total = 0, units = 0;
        mine.forEach(function (s) { total += saleTotal(s); s.items.forEach(function (it) { units += it.qty; }); });
        var rows = mine.map(function (s) {
          var detail = s.items.map(function (it) { return esc(itemName(it)) + " ×" + it.qty; }).join(", ");
          var due = saleDueDate(s);
          return '<tr><td class="cell-main mono">Pedido ' + s.folio + "</td>" +
            "<td data-l='Fecha'>" + (s.fecha ? fmtFecha(s.fecha) : (due ? fmtDMY(due) : "—")) + "</td>" +
            "<td data-l='Productos' style='max-width:260px'>" + detail + "</td>" +
            "<td data-l='Tipo'>" + s.type + "</td><td data-l='Estado'>" + statusPill(s.status) + "</td>" +
            "<td class='num' data-l='Anticipo'>" + (s.anticipo ? fmt(s.anticipo) : "—") + "</td>" +
            "<td class='num' data-l='Total'>" + fmt(saleTotal(s)) + "</td>" +
            "<td data-l='Acciones'><button class='btn small' onclick='openClienteOrderDetail(\"" + s.folio + "\")'>Detalle</button></td></tr>";
        }).join("");
        return clientPageHTML("cliente-historial", "Historial de compras", '' +
        '<div class="screen-head"><div><div class="module-tag">Mi cuenta</div><h2>Historial de compras</h2>' +
        '<p>Lo que ya compraste y recibiste en Lumen: tus pedidos entregados, con su fecha, sus productos, sus cantidades y su total. Los pedidos en curso (recibido, en diseño, aprobado, en producción o listo) están en <a href="' + sitePath("paginas/cliente/cliente-pedidos.html") + '">Mis pedidos</a>.</p></div>' +
        '<div class="actions"><a class="btn primary" href="' + sitePath("paginas/publicas/productos.html") + '">Ver catálogo</a></div></div>' +
        '<div class="kpis">' +
          '<div class="kpi"><div class="k-label">Compras entregadas</div><div class="k-value">' + mine.length + '</div><div class="k-sub">Pedidos completados</div></div>' +
          '<div class="kpi"><div class="k-label">Unidades compradas</div><div class="k-value">' + units + '</div><div class="k-sub">En tus pedidos entregados</div></div>' +
          '<div class="kpi"><div class="k-label">Total gastado</div><div class="k-value">' + fmt(total) + '</div><div class="k-sub">Sin contar cancelados ni en curso</div></div>' +
        '</div>' +
        (rows ? '<div class="table-card"><table class="rtable"><thead><tr><th>Pedido</th><th>Fecha</th><th>Productos</th><th>Tipo</th><th>Estado</th><th class="num">Anticipo</th><th class="num">Total</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>"
              : emptyStateHTML("vacio-pedidos.svg", "Todavía no tienes compras entregadas", "Cuando se entregue tu primer pedido, aparecerá aquí.", '<a class="btn primary" href="' + sitePath("paginas/publicas/productos.html") + '">Ver catálogo</a>')));
      }
      /* ==================== CARRITO DEL CLIENTE (punto 1) ============
         Lo que el cliente agregó desde Productos y desde Personalizar,
         con cantidades, resumen (total, tiempo estimado aproximado y
         recogida en tienda) y anticipo si hay personalizados. Al
         confirmar se crea UN solo pedido en "Recibido". */
      function viewClienteCarrito() {
        var items = cartItems();
        var lines = items.map(function (it, i) {
          var p = prod(it.pid); if (!p) return "";
          var v = findVariant(p, it.vid);
          var pers = it.pers ? '<div class="muted" style="font-size:14px">Personalizado: ' + esc(it.pers.text ? "«" + it.pers.text + "»" : "con foto del cliente") + " · " + esc(it.pers.pos) + "</div>" : "";
          return '<div class="cart-line">' + (p.img ? '<img class="cart-thumb" width="56" height="56" src="' + sitePath(p.img) + '" alt="' + esc(p.alt || p.name) + '" />' : "") +
            '<div class="grow"><strong>' + esc(p.name) + '</strong> <span class="mono muted" style="font-size:14px">' + esc(p.sku) + (v && v.label !== "Única" ? " · " + esc(v.label) : "") + '</span><div class="pdesc">' + esc(p.desc || "") + '</div><span class="muted" style="font-size:14px">' + fmt(p.price) + " c/u</span>" + pers + '</div>' +
            '<div class="qty-ctl"><button type="button" class="qty-btn" onclick="cartSetQty(' + i + ',' + (it.qty - 1) + ')" aria-label="Quitar una pieza">−</button>' +
            '<input type="number" min="0" value="' + it.qty + '" aria-label="Cantidad de ' + esc(p.name) + '" onchange="cartSetQty(' + i + ', this.value)" />' +
            '<button type="button" class="qty-btn" onclick="cartSetQty(' + i + ',' + (it.qty + 1) + ')" aria-label="Agregar una pieza">+</button></div>' +
            '<span class="mono">' + fmt(p.price * it.qty) + '</span>' +
            '<button class="rm" onclick="cartRemove(' + i + ')" aria-label="Quitar ' + esc(p.name) + ' del carrito">' + ICONS.x + "</button></div>";
        }).join("");
        var total = cartTotal();
        var est = cartEstimate();
        var pers = cartHasPersonalized();
        return clientPageHTML("cliente-carrito", "Mi carrito", '' +
        '<div class="screen-head"><div><div class="module-tag">Mi cuenta</div><h2>Mi carrito</h2>' +
        '<p>Lo que vas a pedir en Lumen. Agrega productos desde el catálogo o desde Personalizar, cambia las cantidades y confirma: se crea un solo pedido en la etapa «Recibido».</p></div>' +
        '<div class="actions"><a class="btn" href="' + sitePath("paginas/publicas/productos.html") + '">Seguir comprando</a></div></div>' +
        (items.length ? '<div class="card" style="margin-bottom:16px">' + lines + "</div>" +
          '<div class="card form-card"><div class="form-error" id="formError"></div>' +
          '<h3>Resumen de tu pedido</h3><div class="kv">' +
          '<div class="row"><span class="k">Productos</span><span class="v">' + cartCount() + " piezas</span></div>" +
          '<div class="row"><span class="k">Tiempo estimado de entrega</span><span class="v">' + est.label + '</span></div>' +
          '<div class="row"><span class="k">Llegada aproximada</span><span class="v">' + fmtDMY(est.from) + " – " + fmtDMY(est.to) + "</span></div>" +
          '<div class="row"><span class="k">Recogida</span><span class="v">En tienda · Av. José López Portillo 338, Coacalco</span></div>' +
          '<div class="row"><span class="k">Total</span><span class="v">' + fmt(total) + "</span></div></div>" +
          (pers ? '<div class="field" style="margin-top:12px"><label for="cartAnticipo">Anticipo (MXN) — tu pedido lleva personalizados</label><input id="cartAnticipo" type="number" min="0" step="1" value="0" /><span class="muted" style="font-size:14px">El anticipo se descuenta del total; el saldo pendiente es ' + fmt(total) + ' menos el anticipo que escribas.</span></div>'
                : '<div class="field" style="margin-top:12px"><label for="cartAnticipo">Anticipo (MXN) — opcional</label><input id="cartAnticipo" type="number" min="0" step="1" value="0" /></div>') +
          '<div class="form-foot"><button class="btn" onclick="cartClear();toast(\'Carrito vaciado.\');renderView(\'cliente-carrito\');renderNav()">Vaciar carrito</button><button class="btn primary" onclick="confirmClientCart()">Confirmar pedido · ' + fmt(total) + "</button></div></div>"
        : emptyStateHTML("vacio-carrito.svg", "Tu carrito está vacío", 'Agrega productos desde el <a href="' + sitePath("paginas/publicas/productos.html") + '">catálogo</a> o personaliza uno en <a href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar</a>.', '<a class="btn primary" href="' + sitePath("paginas/publicas/productos.html") + '">Ver catálogo</a><a class="btn" href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar un producto</a>')));
      }
      /* ==================== PROVEEDORES (punto 4, solo admin) ========
         CRUD de proveedores y asignación a productos. Los 3 de ejemplo
         son datos de ejemplo (correos .example). */
      function viewProveedores() {
        var rows = suppliers.map(function (s) {
          var prods = activeProducts().filter(function (p) { return p.supplierId === s.id; });
          return '<tr><td class="cell-main">' + esc(s.name) + '</td><td data-l="Teléfono">' + esc(s.phone || "—") + '</td><td data-l="Correo">' + esc(s.email || "—") + '</td><td data-l="Productos">' + (prods.length ? prods.map(function (p) { return esc(p.sku); }).join(", ") : "—") + '</td><td data-l="Acciones"><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button class="btn small" onclick="editSupplier(' + s.id + ')">Editar</button><button class="btn small danger-ghost" onclick="confirmDeleteSupplier(' + s.id + ')">Eliminar</button></div></td></tr>';
        }).join("");
        return '' +
        '<div class="screen-head"><div><div class="module-tag">Módulo 08 · Proveedores</div><h2>Proveedores</h2>' +
        '<p>Los proveedores de la tienda y qué productos surte cada uno. Solo la administradora puede crear, editar o eliminar proveedores. Los 3 de la lista ya están registrados.</p></div></div>' +
        '<div class="card form-card" style="margin-bottom:16px"><h3 id="supFormTitle">Nuevo proveedor</h3><p class="card-sub">Da de alta un proveedor y luego asígnalo a sus productos desde el detalle de cada producto.</p><div class="form-error" id="formError"></div>' +
          '<div class="form-grid">' +
          '<div class="field"><label for="supName">Nombre del proveedor</label><input id="supName" type="text" placeholder="Ej. Papelería del Centro" /></div>' +
          '<div class="field"><label for="supPhone">Teléfono</label><input id="supPhone" type="tel" placeholder="5500000000" /></div>' +
          '<div class="field"><label for="supEmail">Correo</label><input id="supEmail" type="email" placeholder="ventas@ejemplo.com" /></div>' +
          "</div>" +
          '<div class="form-foot"><button class="btn" onclick="cancelSupplierEdit()">Cancelar</button><button class="btn primary" id="supSaveBtn" onclick="saveSupplier()">Guardar proveedor</button></div></div>' +
        '<div class="table-card"><table class="rtable"><thead><tr><th>Proveedor</th><th>Teléfono</th><th>Correo</th><th>Productos que surte</th><th></th></tr></thead><tbody>' +
        (rows || '<tr><td class="empty">No hay proveedores registrados.</td></tr>') + "</tbody></table></div>";
      }
      var editingSupplierId = 0;
      function saveSupplier() {
        var name = $("supName").value.trim(), phone = $("supPhone").value.trim(), email = $("supEmail").value.trim();
        if (!name) { showError("Escribe el nombre del proveedor."); return; }
        if (editingSupplierId) {
          var s = supplierById(editingSupplierId);
          if (s) { s.name = name; s.phone = phone; s.email = email; }
          toast("Proveedor " + name + " actualizado.");
        } else {
          suppliers.push({ id: state.nextSupplier++, name: name, phone: phone, email: email });
          toast("Proveedor " + name + " agregado.");
        }
        editingSupplierId = 0;
        saveState(); go("proveedores");
      }
      function editSupplier(id) {
        var s = supplierById(id); if (!s) return;
        editingSupplierId = id;
        $("supName").value = s.name; $("supPhone").value = s.phone || ""; $("supEmail").value = s.email || "";
        var t = $("supFormTitle"); if (t) t.textContent = "Editar proveedor";
        var b = $("supSaveBtn"); if (b) b.textContent = "Guardar cambios";
        window.scrollTo(0, 0);
      }
      function cancelSupplierEdit() {
        editingSupplierId = 0;
        if ($("supName")) $("supName").value = "";
        if ($("supPhone")) $("supPhone").value = "";
        if ($("supEmail")) $("supEmail").value = "";
        var t = $("supFormTitle"); if (t) t.textContent = "Nuevo proveedor";
        var b = $("supSaveBtn"); if (b) b.textContent = "Guardar proveedor";
      }
      function confirmDeleteSupplier(id) {
        var s = supplierById(id); if (!s) return;
        var n = activeProducts().filter(function (p) { return p.supplierId === id; }).length;
        openModal(modalHead("Eliminar proveedor", "Se eliminará el proveedor del sistema.") +
          "<p style='font-size:14px;color:var(--ink-2)'>Se eliminará a <strong>" + esc(s.name) + "</strong>" + (n ? " (surtía " + n + (n === 1 ? " producto" : " productos") + "; esos productos quedarán sin proveedor)." : ".") + " Esta acción no se puede deshacer.</p>" +
          '<div class="mfoot"><button class="btn" onclick="closeModal()">No, conservarlo</button>' +
          '<button class="btn primary" style="background:var(--bad);border-color:var(--bad);color:var(--bad-ink)" onclick="deleteSupplier(' + id + ')">Sí, eliminar proveedor</button></div>');
      }
      function deleteSupplier(id) {
        var s = supplierById(id); if (!s) return;
        suppliers = suppliers.filter(function (x) { return x.id !== id; });
        products.forEach(function (p) { if (p.supplierId === id) p.supplierId = null; });
        closeModal(); saveState(); go("proveedores");
        toast("Proveedor " + s.name + " eliminado.");
      }
      function timelineItemsHTML(s) {
        var cancelled = s.status === "Cancelado";
        return ORDER_STAGES.map(function (st, i) {
          var cls = cancelled ? "tl-item pending" : (i < s.etapa ? "tl-item done" : (i === s.etapa ? (s.etapa === 5 ? "tl-item done" : "tl-item now") : "tl-item pending"));
          var mark = (!cancelled && i <= s.etapa) ? "✓" : (i + 1);
          var note = i === s.etapa && !cancelled ? (s.etapa === 5 ? "Pedido entregado" : "Etapa actual de tu pedido") : (i < s.etapa ? "Etapa completada" : "Etapa pendiente");
          return '<div class="' + cls + '"><div class="tl-dot">' + mark + '</div><div class="tl-body"><strong>' + st + "</strong><span>" + note + "</span></div></div>";
        }).join("") + (cancelled ? '<div class="tl-item cancelled"><div class="tl-dot">✕</div><div class="tl-body"><strong>Cancelado</strong><span>Pedido cancelado</span></div></div>' : "");
      }
      function viewClientePedidoDetalle() {
        var s = findSale(state.detailFolio) || mySales()[mySales().length - 1];
        if (!s) return '<div class="empty">No tienes pedidos todavía.</div>';
        var total = saleTotal(s);
        var cancelled = s.status === "Cancelado";
        var tl = timelineItemsHTML(s);
        var rows = s.items.map(function (it) {
          var p = prod(it.pid);
          return "<tr><td>" + (p && p.img && !p.deleted ? '<img class="item-thumb" width="40" height="40" src="' + sitePath(p.img) + '" alt="" />' : "") + esc(itemName(it)) + ' <span class="mono muted" style="font-size:14px">' + esc(itemSku(it)) + '</span></td><td class="num">' + it.qty + '</td><td class="num">' + fmt(itemPrice(it)) + '</td><td class="num">' + fmt(itemPrice(it) * it.qty) + "</td></tr>";
        }).join("");
        var saldo = total - (s.anticipo || 0);
        var payBtn = (!s.pagado && !cancelled) ? '<button class="btn primary" onclick="openClientPay(\'' + s.folio + '\')">Pagar ' + fmt(saldo) + "</button>" : "";
        var cancelBtn = canCancelSale(s) ? '<button class="btn danger-ghost" onclick="confirmCancelSale(\'' + s.folio + '\')">Cancelar pedido</button>' : "";
        var due = saleDueDate(s);
        return clientPageHTML("cliente-pedidos", "Mis pedidos", screenHead("Mis pedidos · Detalle", "Pedido " + s.folio,
          "Seguimiento de tu pedido: en qué etapa va, qué incluye, cuándo llega y su pago. Puedes cancelar tu pedido solo mientras esté en «Recibido» o «En diseño».",
          cancelBtn + payBtn) +
        (cancelled ? '<div class="demo-note" style="margin-bottom:16px;background:var(--bad-soft);color:var(--bad)"><strong>Pedido cancelado.</strong> El stock no se había descontado: el pedido no se entregó, así que no se registró ningún movimiento de inventario.</div>' : "") +
        '<div class="detail-grid">' +
          '<div class="card"><h3>Línea de tiempo</h3><p class="card-sub">Recibido → en diseño → aprobado → en producción → listo → entregado.</p><div class="timeline">' + tl + "</div></div>" +
          '<div><div class="card" style="margin-bottom:14px"><h3>Datos de tu pedido</h3><p class="card-sub">Tipo, entrega y pago.</p><div class="kv">' +
            '<div class="row"><span class="k">Tipo</span><span class="v">' + s.type + "</span></div>" +
            '<div class="row"><span class="k">Estado</span><span class="v">' + statusPill(s.status) + "</span></div>" +
            '<div class="row"><span class="k">Fecha de entrega</span><span class="v">' + (due ? fmtDMY(due) : "—") + "</span></div>" +
            '<div class="row"><span class="k">Recogida</span><span class="v">En tienda · Av. José López Portillo 338</span></div>' +
            '<div class="row"><span class="k">Anticipo</span><span class="v">' + (s.anticipo ? fmt(s.anticipo) : "—") + "</span></div>" +
            '<div class="row"><span class="k">Saldo pendiente</span><span class="v">' + fmt(saldo) + "</span></div>" +
            '<div class="row"><span class="k">Pago</span><span class="v">' + (s.pagado ? "Pagado" + (s.metodoPago ? " · " + esc(s.metodoPago) : "") : "Pendiente de pago") + "</span></div>" +
            '<div class="row"><span class="k">Contacto preferido</span><span class="v">' + esc(s.contacto || "—") + "</span></div>" +
            '<div class="row"><span class="k">Total</span><span class="v">' + fmt(total) + "</span></div>" +
            "</div>" +
            (s.personalizacion ? '<h3 style="margin-top:18px">Personalización</h3><p style="margin:6px 0 0;font-size:14px">' + esc(s.personalizacion) + "</p>" : "") + imgRefHTML(s) +
          "</div>" +
          '<div class="card"><h3>Productos del pedido</h3><p class="card-sub">Artículos incluidos en este pedido.</p>' +
            '<table class="detail-items"><thead><tr><th style="text-align:left">Producto</th><th style="text-align:right">Cant.</th><th style="text-align:right">Precio</th><th style="text-align:right">Importe</th></tr></thead><tbody>' + rows + "</tbody></table>" +
            '<div class="cart-total"><span>Total</span><span>' + fmt(total) + "</span></div></div></div>" +
        "</div>");
      }
      /* Pago simulado del cliente: elige el método y el pedido queda
         marcado como pagado. En el sistema real el pago se haría en tienda
         o por el método elegido. */
      function openClientPay(folio) {
        var s = findSale(folio); if (!s || s.pagado) return;
        var total = saleTotal(s), saldo = total - (s.anticipo || 0);
        openModal(modalHead("Pagar pedido " + s.folio, "Pago simulado del prototipo: elige el método y el pedido queda marcado como pagado. En el sistema real el pago se haría en tienda o por el método que elijas.") +
          '<div class="kv" style="margin-bottom:14px">' +
          '<div class="row"><span class="k">Total del pedido</span><span class="v">' + fmt(total) + "</span></div>" +
          (s.anticipo ? '<div class="row"><span class="k">Anticipo ya pagado</span><span class="v">' + fmt(s.anticipo) + "</span></div>" : "") +
          '<div class="row"><span class="k">A pagar ahora</span><span class="v">' + fmt(saldo) + "</span></div></div>" +
          '<div class="field"><label for="payMethod">Método de pago</label><select id="payMethod"><option>Efectivo en tienda</option><option>Transferencia</option><option>Tarjeta en tienda</option></select></div>' +
          '<div class="mfoot"><button class="btn" onclick="closeModal()">Cancelar</button>' +
          '<button class="btn primary" onclick="confirmClientPay(\'' + s.folio + '\')">Confirmar pago de ' + fmt(saldo) + "</button></div>");
      }
      function confirmClientPay(folio) {
        var s = findSale(folio); if (!s) return;
        s.pagado = true;
        s.metodoPago = $("payMethod") ? $("payMethod").value : "Efectivo en tienda";
        saveState();
        closeModal();
        renderView(state.view); renderNav();
        toast("Pago registrado: pedido " + folio + " marcado como pagado (" + s.metodoPago + ").");
      }
      function viewClienteCalendario() {
        var list = mySales();
        /* El calendario del cliente abre en el mes de su pedido más
           reciente (Mariana: noviembre, donde están #1 y #3); el del
           personal abre en el mes actual (diciembre). Cada uno guarda
           su mes aparte para no pisarse. */
        if (state.calMonthCliente === null || state.calMonthCliente === undefined) {
          var latest = null;
          list.forEach(function (s) { if (!latest || s.fecha > latest) latest = s.fecha; });
          if (latest) { state.calMonthCliente = parseInt(latest.slice(5, 7), 10) - 1; state.calYearCliente = parseInt(latest.slice(0, 4), 10); }
          else { state.calMonthCliente = state.calMonth; state.calYearCliente = state.calYear; }
        }
        var savedM = state.calMonth, savedY = state.calYear;
        state.calMonth = state.calMonthCliente; state.calYear = state.calYearCliente;
        var grid = calendarGridHTML(list, "calNavCliente");
        state.calMonth = savedM; state.calYear = savedY;
        return clientPageHTML("cliente-calendario", "Mi calendario", '' +
        '<div class="screen-head"><div><div class="module-tag">Mi cuenta</div><h2>Mi calendario</h2>' +
        '<p>Tus pedidos marcados en su fecha a más tardar (fecha de entrega). Toca un día para ver qué pedidos llegan ese día.</p></div></div>' +
        '<div class="card" style="margin-bottom:16px">' + grid + "</div>" +
        calendarDayHTML(list, false) +
        '<h3 style="font-size:16px;margin:18px 0 10px">Próximos vencimientos</h3>' +
        '<p class="card-sub" style="margin-bottom:10px">Tus pedidos sin entregar, ordenados por su fecha a más tardar.</p>' +
        calendarUpcomingHTML(list, false));
      }

      /* ==================== PERSONALIZAR (cliente) ====================
         Vista previa de cómo se vería el producto con la personalización
         puesta en su lugar (texto y/o foto subida), con el tiempo estimado
         de entrega y el botón para pedirlo. */
      function persProduct() { var p = prod(state.persPid); return (p && !p.deleted) ? p : (activeProducts()[0] || products[0]); }
      function persIsPersonalized() {
        var p = persProduct();
        return p.personalizable && (state.persText.trim() !== "" || state.persImg !== null);
      }
      function setPersProduct(pid) {
        state.persPid = pid;
        var p = persProduct();
        state.persVid = ((p.variants || [])[0] || {}).vid || 1;
        var y = window.scrollY;
        renderView("cliente-personalizar"); renderNav();
        window.scrollTo(0, y);
      }
      function setPersPos(pos) { state.persPos = pos; paintPersPreview(); }
      function setPersText(v) { state.persText = v; paintPersPreview(); }
      function persImgFile(input) {
        if (input.files && input.files[0]) {
          var file = input.files[0];
          if (state.persImg) { try { URL.revokeObjectURL(state.persImg); } catch (e) {} }
          state.persImg = URL.createObjectURL(file);
          state.persImgName = file.name; state.persImgData = ""; state.persImgPending = true;
          var n = $("persImgName"); if (n) n.textContent = "Foto: " + file.name + " · procesando la miniatura…";
          imgRefThumb(file, function (data) {
            state.persImgData = data; state.persImgPending = false;
            var label = $("persImgName");
            if (label) label.textContent = "Foto: " + file.name + (data ? " · miniatura guardada con tu pedido." : " · solo se guardará el nombre: la imagen no cupo en la sesión.");
          });
          paintPersPreview();
        }
      }
      function persPosLabel() {
        return state.persPos === "arriba" ? "Arriba" : (state.persPos === "abajo" ? "Abajo" : "Portada · centro");
      }
      function paintPersPreview() {
        var wrap = $("persPreview"); if (!wrap) return;
        var oldOverlay = wrap.querySelector(".pers-overlay");
        var p = persProduct();
        var personalized = persIsPersonalized();
        var est = estimateDelivery(personalized);
        var overlay = "";
        /* La zona se muestra siempre que el producto sea personalizable
           (aunque aún no haya foto ni texto), con el marco punteado y la
           etiqueta "Tu foto va aquí", para que la foto se vea a la medida
           del producto y no como un cuadrito lateral. */
        if (p.personalizable) {
          var inner = "";
          if (state.persImg) inner += '<img class="pers-photo" src="' + state.persImg + '" alt="Tu foto" />';
          else inner += '<span class="pers-photo-label">Tu foto va aquí</span>';
          if (state.persText.trim()) inner += '<span class="pers-text">' + esc(state.persText.trim()) + "</span>";
          overlay = '<div class="pers-overlay pos-' + state.persPos + '">' + inner + "</div>";
        }
        var qty = Math.max(1, state.persQty || 1);
        var total = p.price * qty;
        wrap.innerHTML =
          '<div class="pers-stage">' +
            '<div class="pers-photo-wrap">' +
              (p.img ? prodImgTag(p, imgContain(p) ? "contain" : "") : '<div class="tile">' + esc(p.name.charAt(0)) + "</div>") +
              overlay +
            '</div>' +
          "</div>" +
          '<div class="kv">' +
            '<div class="row"><span class="k">Producto</span><span class="v">' + esc(p.name) + "</span></div>" +
            '<div class="row"><span class="k">Descripción</span><span class="v" style="text-align:left;font-weight:400">' + esc(p.desc || "—") + "</span></div>" +
            '<div class="row"><span class="k">Precio</span><span class="v">' + fmt(p.price) + " c/u</span></div>" +
            '<div class="row"><span class="k">Personalización</span><span class="v">' + (personalized ? "Sí · " + persPosLabel() : "Sin personalización") + "</span></div>" +
            '<div class="row"><span class="k">Tiempo estimado</span><span class="v">' + est.label + "</span></div>" +
            '<div class="row"><span class="k">Llegada aproximada</span><span class="v">' + fmtDMY(est.from) + " – " + fmtDMY(est.to) + "</span></div>" +
            '<div class="row"><span class="k">Cantidad</span><span class="v">' + qty + "</span></div>" +
            '<div class="row"><span class="k">Total</span><span class="v">' + fmt(total) + "</span></div>" +
          "</div>";
        if (oldOverlay && personalized) {
          var newOverlay = wrap.querySelector(".pers-overlay");
          if (newOverlay) {
            oldOverlay.innerHTML = newOverlay.innerHTML;
            newOverlay.replaceWith(oldOverlay);
            void oldOverlay.offsetWidth;
            oldOverlay.className = "pers-overlay pos-" + state.persPos;
          }
        }
        var est2 = $("persEstimate"); if (est2) est2.textContent = "Tiempo estimado de entrega: " + est.label + " · llegada aproximada entre " + fmtDMY(est.from) + " y " + fmtDMY(est.to) + ".";
      }
      function viewClientePersonalizar() {
        var p = persProduct();
        var prodOpts = activeProducts().map(function (x) {
          return '<option value="' + x.id + '"' + (x.id === p.id ? " selected" : "") + ">" + esc(x.sku) + " · " + esc(x.name) + " — " + fmt(x.price) + (x.personalizable ? " · Personalizable" : "") + "</option>";
        }).join("");
        var canPers = p.personalizable;
        return clientPageHTML("cliente-personalizar", "Personalizar", '' +
        '<div class="screen-head"><div><div class="module-tag">Mi cuenta</div><h2>Personalizar mi pedido</h2>' +
        '<p>Elige un producto, escribe tu nombre o frase y/o sube una foto, y mira cómo se vería antes de pedirlo. El tiempo de entrega es aproximado: producto normal 1 a 2 días, personalizado 3 a 5 días.</p></div></div>' +
        '<div class="detail-grid">' +
          '<div class="card"><h3>Vista previa</h3><p class="card-sub">Así se vería tu producto con la personalización puesta en su lugar.</p><div id="persPreview"></div></div>' +
          '<div class="card form-card"><h3>Tu personalización</h3><p class="card-sub">Elige el producto y cuéntanos cómo lo quieres.</p><div class="form-error" id="formError"></div>' +
            '<div class="field"><label for="persProduct">Producto</label><select id="persProduct" onchange="setPersProduct(parseInt(this.value,10))">' + prodOpts + "</select></div>" +
            '<div class="field"><label for="persVariant">Variante</label><select id="persVariant" onchange="state.persVid=parseInt(this.value,10)">' + (p.variants || []).map(function (v) { return '<option value="' + v.vid + '"' + (state.persVid === v.vid ? " selected" : "") + ">" + esc(v.label) + " — stock " + v.stock + "</option>"; }).join("") + "</select></div>" +
            (canPers ?
              '<div class="field"><label for="persText">Tu nombre o frase (se coloca en el producto)</label><input id="persText" type="text" placeholder="Ej. Sofía" value="' + esc(state.persText) + '" oninput="setPersText(this.value)" /></div>' +
              '<div class="field"><label for="persImg">Tu foto (opcional, se coloca en el producto)</label><input id="persImg" type="file" accept="image/*" onchange="persImgFile(this)" /><span class="muted" id="persImgName" style="font-size:14px">Sube una foto y aparecerá en la vista previa.</span></div>' +
              '<div class="field"><label for="persPos">¿Dónde va la personalización?</label><select id="persPos" onchange="setPersPos(this.value)">' +
                '<option value="centro"' + (state.persPos === "centro" ? " selected" : "") + ">Portada · centro</option>" +
                '<option value="arriba"' + (state.persPos === "arriba" ? " selected" : "") + ">Arriba</option>" +
                '<option value="abajo"' + (state.persPos === "abajo" ? " selected" : "") + ">Abajo</option></select></div>"
            : '<div class="demo-note" style="margin:0 0 14px">Este producto no se personaliza: se pide tal cual, con entrega estimada de 1 a 2 días.</div>') +
            '<div class="field"><label for="persQty">Cantidad</label><input id="persQty" type="number" min="1" value="' + Math.max(1, state.persQty || 1) + '" onchange="state.persQty=Math.max(1,parseInt(this.value,10)||1);paintPersPreview()" /></div>' +
            '<p class="muted" id="persEstimate" style="font-size:14px"></p>' +
            '<div class="card" style="margin-top:14px"><h3>Entrega y recogida</h3><p class="card-sub">Tu pedido se prepara en la tienda y lo recoges ahí.</p><p style="font-size:14px;margin:0">Av. José López Portillo 338, Parque Residencial Coacalco, Coacalco, Estado de México. <a href="' + sitePath("paginas/publicas/nosotros.html") + '">Ver ubicación</a></p></div>' +
            '<div class="form-foot" style="margin-top:16px"><a class="btn" href="' + sitePath("paginas/publicas/productos.html") + '">Ver catálogo</a><a class="btn" href="' + sitePath("paginas/cliente/carrito.html") + '">Ver carrito</a><button class="btn primary" onclick="clientOrder()">Agregar al carrito</button></div></div>' +
        "</div>");
      }
      /* "Agregar al carrito" (punto 1): el producto con su
         personalización se suma al carrito y se va al carrito para
         confirmar el pedido (ahí se crea UN solo pedido en Recibido). */
      function clientOrder() {
        if (state.persImgPending) { showError("Espera un momento: la miniatura de tu foto todavía se está procesando."); return; }
        var p = persProduct();
        var personalized = persIsPersonalized();
        var qty = Math.max(1, state.persQty || 1);
        var vid = state.persVid || ((p.variants || [])[0] || {}).vid;
        var pers = null;
        if (personalized) {
          pers = { text: state.persText.trim(), pos: persPosLabel(), hasImg: !!state.persImg, imgRef: state.persImgName || "", imgRefData: state.persImgData || "" };
        }
        if (!cartAdd(p.id, vid, qty, pers)) return;
        if (state.persImg) { try { URL.revokeObjectURL(state.persImg); } catch (e) {} }
        state.persText = ""; state.persImg = null; state.persImgName = ""; state.persImgData = ""; state.persQty = 1;
        window.location.href = sitePath("paginas/cliente/carrito.html");
      }
      function viewClienteCuenta() {
        var c = myClient();
        var a = myAccount();
        var mine = mySales();
        var total = 0; mine.forEach(function (s) { if (s.status !== "Cancelado") total += saleTotal(s); });
        return clientPageHTML("cliente-cuenta", "Mi cuenta", '' +
        '<div class="screen-head"><div><div class="module-tag">Mi cuenta</div><h2>Mi cuenta</h2>' +
        '<p>Tus datos, tu contraseña y tus derechos: descargar tus datos y consultar los términos.</p></div></div>' +
        '<div class="detail-grid">' +
          '<div class="card"><div class="chead" style="display:flex;gap:12px;align-items:center;margin-bottom:14px"><div class="avatar" style="background:var(--accent);color:var(--accent-ink)">' + initials(c ? c.name : "Cliente") + '</div><div><h3>' + esc(c ? c.name : "Cliente") + '</h3><span class="muted" style="font-size:14px">Cliente de Lumen</span></div></div><div class="kv">' +
            '<div class="row"><span class="k">Correo</span><span class="v">' + esc(a ? a.email : "—") + "</span></div>" +
            '<div class="row"><span class="k">Teléfono</span><span class="v">' + esc(c ? c.phone : "—") + "</span></div>" +
            '<div class="row"><span class="k">Red social</span><span class="v">' + esc(c ? c.social : "—") + "</span></div>" +
            '<div class="row"><span class="k">Pedidos</span><span class="v">' + mine.length + "</span></div>" +
            '<div class="row"><span class="k">Total comprado</span><span class="v">' + fmt(total) + "</span></div>" +
            "</div>" +
            '<h3 style="margin-top:18px">Mis datos</h3><p class="card-sub">Derechos del aviso de privacidad: descargar una copia de todos tus datos.</p>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" onclick="downloadClientData(' + (c ? c.id : 0) + ')">' + ICONS.download + ' Descargar mis datos</button></div>' +
            '<h3 style="margin-top:18px">Términos y condiciones</h3><p class="card-sub">Las reglas de uso y cómo cuidamos tus datos.</p>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn small" href="' + sitePath("paginas/publicas/terminos.html") + '">Términos y condiciones</a><a class="btn small" href="' + sitePath("paginas/publicas/privacidad.html") + '">Aviso de privacidad</a><a class="btn small" href="' + sitePath("paginas/publicas/cumplimiento.html") + '">Las 35 normas</a></div></div>' +
          '<div class="card form-card"><h3>Cambiar contraseña</h3><p class="card-sub">Cambia la contraseña de tu cuenta de cliente.</p><div class="form-error" id="formError"></div>' +
            '<div class="field"><label for="cpCurrent">Contraseña actual</label><input id="cpCurrent" type="password" autocomplete="current-password" /></div>' +
            '<div class="field"><label for="cpNew">Contraseña nueva</label><input id="cpNew" type="password" placeholder="Mínimo 6 caracteres" autocomplete="new-password" /></div>' +
            '<div class="field"><label for="cpNew2">Confirmar contraseña nueva</label><input id="cpNew2" type="password" placeholder="Repite la contraseña nueva" autocomplete="new-password" /></div>' +
            '<div class="form-foot"><button class="btn primary" onclick="changeMyPassword()">Guardar contraseña nueva</button></div></div>' +
        "</div>" +
        '<div style="margin-top:16px">' + prefSectionHTML() + '</div>' +
        '<div class="card" style="margin-top:16px"><h3>Mis favoritos</h3><p class="card-sub">Tus productos guardados: toca el corazón de un producto en el catálogo o en Modelos para agregarlo aquí.</p><div id="favList">' + favListHTML() + "</div></div>");
      }
      function changeMyPassword() {
        var a = myAccount(); if (!a) return;
        var cur = $("cpCurrent").value, nw = $("cpNew").value, nw2 = $("cpNew2").value;
        if (accountPass(a) !== cur) { showError("La contraseña actual no coincide."); return; }
        if (!nw || nw.length < 6) { showError("La contraseña nueva debe tener al menos 6 caracteres."); return; }
        if (nw !== nw2) { showError("La contraseña nueva y su confirmación no coinciden."); return; }
        setAccountPass(a.email, nw);
        $("cpCurrent").value = ""; $("cpNew").value = ""; $("cpNew2").value = "";
        toast("Contraseña actualizada.");
      }

      /* ==================== Acceso, registro y recuperación ========= */
      var DEMO_CREDS = {
        admin: { email: "ana.reyes@lumen.mx", pass: "lumen2026" },
        empleado: { email: "empleado@lumen.mx", pass: "empleado2026" },
        cliente: { email: "mariana.lopez@ejemplo.com", pass: "cliente2026" }
      };
      function prefillLogin(role) {
        var d = DEMO_CREDS[role] || DEMO_CREDS.admin;
        var e = $("loginEmail"), p = $("loginPass");
        if (e) e.value = d.email;
        if (p) p.value = d.pass;
      }
      function doLogin(email, pass) {
        var a = findAccount(email);
        if (!a || accountPass(a) !== pass) return null;
        return a;
      }
      /* Registro solo para clientes: crea el cliente y su cuenta, registra
         la aceptación de términos y entra como cliente. */
      function registerClient(name, email, phone, pass) {
        var id = state.nextClient++;
        clients.push({ id: id, name: name, phone: phone, social: "Registro en línea" });
        var acc = { email: email, pass: pass, rol: "cliente", name: name, clientId: id, fecha: fmtFecha(todayInput()) };
        registeredAccounts.push(acc);
        accounts.push(acc);
        termAcceptances.unshift({ name: name, email: email, fecha: fmtFecha(todayInput()) });
        saveState();
        return acc;
      }

      /* ==================== Sesión en sessionStorage (multipágina) ====================
         El prototipo es estático y no tiene servidor: la sesión, el rol, la
         elección de cookies, los avisos flash y las sub-vistas pendientes
         viven en sessionStorage, que se borra al cerrar la pestaña. Cada
         página lee estas claves al cargar. */
      var SESSION_KEY = "lumen_session", ROLE_KEY = "lumen_role", CLIENT_KEY = "lumen_client", COOKIES_KEY = "lumen_cookies";
      var REAL_ROLE_KEY = "lumen_real_role", PREVIEW_KEY = "lumen_preview";
      var FLASH_KEY = "lumen_flash", PENDING_KEY = "lumen_pending";
      /* Vistas públicas (sin sesión): el inicio, el catálogo, la empresa y
         el cumplimiento, que es para usuarios nuevos. Módulos del personal,
         vistas de cliente (mi cuenta) y páginas de acceso. Las páginas
         legales (privacidad, términos y cumplimiento) se pueden abrir
         sin sesión. */
      var PUBLIC_VIEWS = ["home", "productos", "modelos", "nosotros", "como-lo-manejamos", "cumplimiento", "404", "privacidad", "terminos"];
      var MODULE_VIEWS = ["panel", "catalogo", "inventario", "clientes", "pedidos", "reportes", "calendario", "proveedores", "usuarios", "basedatos"];
      var CLIENT_VIEWS = ["cliente-panel", "cliente-pedidos", "cliente-historial", "cliente-carrito", "cliente-calendario", "cliente-personalizar", "cliente-cuenta"];
      var LEGAL_VIEWS = ["privacidad", "terminos", "cumplimiento"];
      var AUTH_VIEWS = ["acceso", "registro", "recuperar"];
      /* Las páginas legales (privacidad, términos) son PÚBLICAS, no del
         sistema: se ven con la cabecera y el pie de la tienda, sin la
         barra lateral del personal (antes se abrían dentro del cascarón
         del sistema y un cliente o visitante veía el menú del personal
         con el nombre de la administradora). */
      var SYSTEM_VIEWS = MODULE_VIEWS.concat(CLIENT_VIEWS);
      function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
      function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
      function ssDel(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
      function loadSession() {
        state.loggedIn = ssGet(SESSION_KEY) === "1";
        var r = ssGet(ROLE_KEY);
        if (r === "admin" || r === "empleado" || r === "cliente") state.role = r;
        /* El rol real es el de la cuenta con la que se entró; la vista
           previa (solo admin -> empleado) se restaura si estaba activa. */
        var rr = ssGet(REAL_ROLE_KEY);
        state.realRole = (rr === "admin" || rr === "empleado" || rr === "cliente") ? rr : state.role;
        state.preview = state.realRole === "admin" && ssGet(PREVIEW_KEY) === "1";
        if (state.preview) state.role = "empleado";
        var cid = parseInt(ssGet(CLIENT_KEY) || "0", 10);
        state.clientId = (cid > 0 && clientById(cid)) ? cid : (state.role === "cliente" ? 1 : 0);
        var c = ssGet(COOKIES_KEY);
        if (c === "aceptadas" || c === "rechazadas") state.cookies = c;
      }
      function saveSession() { ssSet(SESSION_KEY, "1"); ssSet(ROLE_KEY, state.role); ssSet(REAL_ROLE_KEY, state.realRole || state.role); ssSet(PREVIEW_KEY, state.preview ? "1" : "0"); if (state.clientId) ssSet(CLIENT_KEY, String(state.clientId)); }
      function saveCookies() { if (state.cookies) ssSet(COOKIES_KEY, state.cookies); }
      function clearSession() { ssDel(SESSION_KEY); ssDel(ROLE_KEY); ssDel(CLIENT_KEY); ssDel(REAL_ROLE_KEY); ssDel(PREVIEW_KEY); state.loggedIn = false; state.role = "admin"; state.realRole = "admin"; state.preview = false; state.clientId = 0; }
      function setFlash(msg) { ssSet(FLASH_KEY, msg); }
      function takeFlash() { var m = ssGet(FLASH_KEY); if (m) ssDel(FLASH_KEY); return m; }
      function setPending(p) { ssSet(PENDING_KEY, JSON.stringify(p)); }
      function takePending() { var raw = ssGet(PENDING_KEY); if (!raw) return null; ssDel(PENDING_KEY); try { return JSON.parse(raw); } catch (e) { return null; } }
      function logout() { clearSession(); window.location.href = sitePath("paginas/acceso/acceso.html"); }

      /* Botón Entrar de las páginas públicas: si ya hay sesión, dice
         "Ir al sistema" (personal) o "Ir a mi cuenta" (cliente) y lleva a
         su vista. */
      function adjustEntrarButtons() {
        if (!state.loggedIn) return;
        var isClient = state.role === "cliente";
        var btns = document.querySelectorAll(".home-entrar, .hero-ghost");
        for (var i = 0; i < btns.length; i++) {
          btns[i].setAttribute("href", isClient ? sitePath("paginas/cliente/cliente.html") : sitePath("paginas/sistema/panel.html"));
          btns[i].textContent = isClient ? "Ir a mi cuenta" : "Ir al sistema";
        }
      }

      /* Franja de bienvenida del inicio: solo con sesión de cliente.
         "Hola, {nombre}", su pedido en curso (estado y fecha aproximada)
         y enlaces a Mis pedidos y Personalizar. Sin sesión queda oculta. */
      function paintClientWelcome() {
        var w = $("clientWelcome"); if (!w) return;
        if (!state.loggedIn || state.role !== "cliente") {
          w.innerHTML = "";
          w.classList.remove("show");
          document.body.classList.remove("show-welcome");
          return;
        }
        var c = myClient();
        var first = c ? c.name.split(" ")[0] : "cliente";
        var pending = mySales().filter(function (s) { return s.status !== "Entregado" && s.status !== "Cancelado"; });
        var next = pending.map(function (s) { return { s: s, d: saleDueDate(s) }; }).filter(function (x) { return x.d; }).sort(function (a, b) { return a.d - b.d; })[0];
        var orderTxt = next
          ? '<span class="ws-order">Tu pedido ' + next.s.folio + " está " + esc(next.s.status.toLowerCase()) + " · llega aprox. el " + fmtDMY(next.d) + ".</span>"
          : '<span class="ws-order">Sin pedidos en curso.</span>';
        w.innerHTML = '<div class="welcome-strip-inner"><strong>Hola, ' + esc(first) + "</strong>" + orderTxt +
          '<a href="' + sitePath("paginas/cliente/cliente-pedidos.html") + '">Mis pedidos</a>' +
          '<a href="' + sitePath("paginas/cliente/cliente-personalizar.html") + '">Personalizar</a></div>';
        w.removeAttribute("hidden");
        w.classList.add("show");
        document.body.classList.add("show-welcome");
      }

      /* Botones y atajos presentes en el cascarón de cada página. */
      function wireChrome() {
        var lb = $("logoutBtn");
        if (lb) { lb.innerHTML = ICONS.logout; lb.addEventListener("click", logout); }
        var bell = $("bellBtn");
        if (bell) bell.addEventListener("click", function () { window.location.href = sitePath("paginas/sistema/inventario.html"); });
        var mb = $("modalBackdrop");
        if (mb) mb.addEventListener("click", function (e) { if (e.target === this) closeModal(); });
        document.addEventListener("click", function (e) {
          if (!e.target || !e.target.closest || !e.target.closest(".account-wrap")) closeAccountMenu();
        });
        /* Escape cierra el modal; Tab con el modal abierto no sale de él. */
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { closeModal(); closeAccountMenu(); return; }
          if (e.key === "Tab") {
            var b = $("modalBackdrop");
            if (!b || !b.classList.contains("open")) return;
            var m = $("modalBox");
            var f = m ? m.querySelectorAll("button, input, select, textarea, a[href]") : [];
            if (!f.length) { e.preventDefault(); return; }
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          }
        });
      }

      /* ==================== Chrome inyectado (punto 6) ================
         El header, el pie, el banner de cookies, el botón de WhatsApp,
         el modal y el toast NO están duplicados en cada HTML: los inyecta
         app.js al cargar (injectChrome), según el tipo de página. Las
         páginas son cascarones con su contenido y el script. El contacto
         (WhatsApp, teléfono, Instagram) sale de CONFIG_CONTACTO. */
      var PUBLIC_LINKS = [
        [sitePath("index.html"), "home", "Inicio"],
        [sitePath("paginas/publicas/productos.html"), "productos", "Productos"],
        [sitePath("paginas/publicas/modelos.html"), "modelos", "Modelos"],
        [sitePath("paginas/publicas/nosotros.html"), "nosotros", "Nosotros"],
        [sitePath("paginas/publicas/como-lo-manejamos.html"), "como-lo-manejamos", "Cómo lo manejamos"]
      ];
      /* Control de tamaño de texto (punto 8): A− / A / A+ en la nav.
         Se guarda en sessionStorage y se aplica al cargar, cambiando el
         tamaño base del documento (el CSS usa rem). */
      function fontCtlHTML() {
        return '<div class="font-ctl" role="group" aria-label="Tamaño del texto">' +
          '<button type="button" onclick="setFontScale(-0.1)" aria-label="Texto más pequeño">A−</button>' +
          '<button type="button" onclick="resetFontScale()" aria-label="Tamaño de texto normal">A</button>' +
          '<button type="button" onclick="setFontScale(0.1)" aria-label="Texto más grande">A+</button></div>';
      }
      function fontScale() { if (state.loggedIn && state.role === "cliente") return prefFontScale(); var s = parseFloat(sessionStorage.getItem("lumen_font") || "1"); if (isNaN(s)) s = 1; return Math.min(1.3, Math.max(0.85, s)); }
      function applyFontScale() { try { document.documentElement.style.fontSize = Math.round(17 * fontScale()) + "px"; } catch (e) {} }
      function setFontScale(d) { if (state.loggedIn && state.role === "cliente") { var p = getPrefs(); p.font = fontLabelFor(prefFontScale() + d); savePrefs(p); } else { try { sessionStorage.setItem("lumen_font", String(fontScale() + d)); } catch (e) {} } applyFontScale(); }
      function resetFontScale() { if (state.loggedIn && state.role === "cliente") { var p = getPrefs(); p.font = "A"; savePrefs(p); } else { try { sessionStorage.setItem("lumen_font", "1"); } catch (e) {} } applyFontScale(); }
      /* Los enlaces y el botón flotante de contacto dicen solo
         "WhatsApp": el número es provisional (por confirmar) y no se
         muestra ahí. */
      function waLabel() { return "WhatsApp"; }
      var THEME_KEY = "lumen_theme";
      function currentTheme() { if (state.loggedIn && state.role === "cliente") return getPrefs().theme === "dark" ? "dark" : "light"; var t = null; try { t = sessionStorage.getItem(THEME_KEY); } catch (e) {} return t === "dark" ? "dark" : "light"; }
      function applyTheme() {
        var t = currentTheme();
        document.documentElement.setAttribute("data-theme", t);
        var b = $("themeToggle");
        if (b) { b.setAttribute("aria-label", t === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"); b.textContent = t === "dark" ? "☀" : "☾"; }
        var pt = $("prefTheme");
        if (pt) pt.value = t;
      }
      function toggleTheme() { var t = currentTheme() === "dark" ? "light" : "dark"; if (state.loggedIn && state.role === "cliente") { var p = getPrefs(); p.theme = t; savePrefs(p); } else { try { sessionStorage.setItem(THEME_KEY, t); } catch (e) {} } applyTheme(); }
      function accountMenuHTML() {
        var cu = currentUser();
        var links = [
          ["cliente-panel", "Mi panel"], ["cliente-pedidos", "Mis pedidos"], ["cliente-historial", "Historial de compras"],
          ["cliente-calendario", "Calendario"], ["cliente-personalizar", "Personalizar"], ["cliente-cuenta", "Mi cuenta"]
        ].map(function (l) { return '<a href="' + viewFile(l[0]) + '">' + l[1] + "</a>"; }).join("");
        return '<div class="account-wrap" onmouseleave="this.classList.remove(\'menu-off\')"><button class="account-btn" id="accountMenuBtn" type="button" aria-haspopup="true" aria-expanded="false" onclick="toggleAccountMenu(event)"><span class="avatar">' + esc(cu.initials) + '</span><span class="who">' + esc(cu.name) + '</span></button>' +
          '<div class="account-menu" id="accountMenu">' + links + '<button type="button" onclick="logout()">Cerrar sesión</button></div></div>';
      }
      function toggleAccountMenu(e) {
        if (e) e.stopPropagation();
        var m = $("accountMenu"), b = $("accountMenuBtn");
        if (!m || !b) return;
        var open = m.classList.toggle("open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
        /* Clic para cerrar: aunque el cursor siga sobre el botón, el
           :hover del CSS ya no lo reabre hasta salir del menú
           (menu-off se quita al salir con el ratón). Clic para abrir:
           quita menu-off para que el hover no lo vuelva a cerrar. */
        var wrap = (b.closest ? b.closest(".account-wrap") : null);
        if (wrap) {
          if (open) wrap.classList.remove("menu-off");
          else wrap.classList.add("menu-off");
        }
      }
      function closeAccountMenu() {
        var m = $("accountMenu"); if (m) m.classList.remove("open");
        var b = $("accountMenuBtn"); if (b) b.setAttribute("aria-expanded", "false");
      }
      function siteHeaderHTML(active) {
        var links = PUBLIC_LINKS.map(function (l) {
          return '<a href="' + l[0] + '" class="nav-link' + (l[1] === active ? " active" : "") + '" onclick="closeHomeMenu()">' + l[2] + "</a>";
        }).join("\n");
        var isClient = state.loggedIn && state.role === "cliente";
        var isStaff = state.loggedIn && state.role !== "cliente";
        var session = isClient ? accountMenuHTML()
          : isStaff ? '<a class="back-panel-link" href="' + sitePath("paginas/sistema/panel.html") + '">Mi panel</a>'
          : '<a class="btn primary home-entrar" href="' + sitePath("paginas/acceso/acceso.html") + '">Entrar</a>';
        return '<header class="site-header"><div class="site-header-inner">' +
          '<a class="wordmark home-logo" href="' + sitePath("index.html") + '">Lumen<span class="dot">.</span></a>' +
          '<button class="hamburger" id="hamburgerBtn" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="homeLinks" onclick="toggleHomeMenu()"><span></span><span></span><span></span></button>' +
          '<nav class="home-links nav-links" id="homeLinks" aria-label="Secciones de la tienda">' + links + "</nav>" +
          fontCtlHTML() +
          '<button id="themeToggle" type="button" onclick="toggleTheme()" aria-label="' + (currentTheme() === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro") + '">' + (currentTheme() === "dark" ? "☀" : "☾") + "</button>" +
          '<a class="cart-link" href="' + sitePath("paginas/cliente/carrito.html") + '" aria-label="Mi carrito">Carrito <span class="cart-count" id="navCartCount">0</span></a>' +
          session +
          "</div></header>";
      }
      function publicFooterHTML() {
        return '<footer class="home-footer"><div class="home-footer-inner">' +
          '<p class="footer-rights" style="margin:0">© 2026 Lumen — Papelería y diseño · ' + esc(CONFIG_CONTACTO.direccion) + ' · <a href="' + sitePath("paginas/publicas/privacidad.html") + '">Aviso de privacidad</a> · <a href="' + sitePath("paginas/publicas/terminos.html") + '">Términos y condiciones</a> · Todos los derechos reservados.</p></div></footer>';
      }
      function systemShellHTML(isClient) {
        /* Selector de rol (punto 5): SOLO para la administradora, como
           vista previa de Empleado. El empleado y el cliente no lo ven:
           su rol sale solo de su cuenta. */
        var roleSel = (isClient || state.realRole !== "admin") ? "" :
          '<div class="side-role"><label for="sideRoleSelect">Ver el sistema como</label>' +
          '<select id="sideRoleSelect" onchange="setRole(this.value)"><option value="admin">Administradora</option><option value="empleado">Empleado</option></select>' +
          '<p id="sideRoleNote">Vista previa: solo la administradora puede verse como Empleado. Tu rol real no cambia.</p></div>';
        var homeHref = isClient ? sitePath("paginas/cliente/cliente.html") : sitePath("paginas/sistema/panel.html");
        var bell = isClient ? "" : '<button class="icon-btn" id="bellBtn" aria-label="Ver alertas de stock"></button>';
        var cart = isClient ? '<a class="icon-btn cart-btn" id="cartBtn" href="' + sitePath("paginas/cliente/carrito.html") + '" aria-label="Mi carrito">' + ICONS["cliente-carrito"] + '<span class="cart-badge" id="cartBadge" style="display:none">0</span></a>' : "";
        var footerLinks = '<a href="' + sitePath("paginas/publicas/privacidad.html") + '">Aviso de privacidad</a> · <a href="' + sitePath("paginas/publicas/terminos.html") + '">Términos y condiciones</a>';
        return '<div class="shell"><aside class="sidebar">' +
          '<a class="wordmark" href="' + homeHref + '">Lumen<span class="dot">.</span></a>' +
          '<div class="tagline">Papelería y diseño · Coacalco</div>' +
          '<nav id="sideNav" aria-label="' + (isClient ? "Mi cuenta en Lumen" : "Módulos del sistema") + '"></nav>' +
          '<div class="spacer"></div>' + roleSel +
          '<div class="side-user"><div class="avatar" id="sideAvatar">AR</div><div class="who"><strong id="sideUserName">Ana Patricia Reyes Molina</strong><span id="sideUserRole">Encargada · Administradora</span></div>' +
          '<button class="logout-btn" id="logoutBtn" title="Cerrar sesión" aria-label="Cerrar sesión"></button></div>' +
          '</aside><div class="main"><header class="topbar">' +
          '<a class="brand-mini" href="' + homeHref + '">Lumen<span class="dot">.</span></a>' +
          '<h1 id="topTitle">Lumen</h1><div class="right">' +
          '<a class="btn primary small" id="topEntrarBtn" href="' + sitePath("paginas/acceso/acceso.html") + '" style="display:none">Entrar</a>' + fontCtlHTML() + cart + bell +
          '</div></header><main class="content" id="view"></main>' +
          '<footer class="app-footer"><p>© 2026 Lumen — Papelería y diseño · ' + esc(CONFIG_CONTACTO.direccion) + " · " + footerLinks + " · Todos los derechos reservados.</p></footer></div></div>" +
          '<nav class="bottom-nav" id="bottomNav" aria-label="' + (isClient ? "Mi cuenta en Lumen" : "Módulos del sistema") + '"></nav>';
      }
      function sharedChromeHTML() {
        return '<a class="wa-float" id="waFloat" href="' + WA_LINK + '" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de Lumen' + (CONFIG_CONTACTO.whatsappNota ? ", " + CONFIG_CONTACTO.whatsappNota : "") + '">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>' +
          '<span class="wa-txt">WhatsApp' + (CONFIG_CONTACTO.whatsappNota ? " <em>· " + CONFIG_CONTACTO.whatsappNota + "</em>" : "") + "</span></a>" +
          '<div class="cookie-strip" id="cookieBanner" role="region" aria-label="Aviso de cookies">' +
          "<p><strong>Cookies en Lumen.</strong> Solo usamos la cookie técnica de sesión. <a class=\"clink\" href=\"" + sitePath("paginas/publicas/privacidad.html") + "\">Ver el aviso de privacidad</a></p>" +
          '<div class="cfoot"><button class="btn primary" type="button" onclick="cookieChoice(\'aceptadas\')">Aceptar</button>' +
          '<button class="btn" type="button" onclick="cookieChoice(\'rechazadas\')">Rechazar</button></div></div>' +
          '<div class="modal-backdrop" id="modalBackdrop"><div class="modal" role="dialog" aria-modal="true" id="modalBox"></div></div>' +
          '<div id="toast" role="status" aria-live="polite"></div>';
      }
      /* Inyecta el chrome de la página (punto 6) y el enlace de salto
         (punto 5). Se llama al inicio del arranque, antes de las guardias,
         para que #view exista aunque la guardia redirija. */
      function injectChrome(view) {
        var body = document.body; if (!body) return;
        var skipTarget = (SYSTEM_VIEWS.indexOf(view) >= 0) ? "view" : (AUTH_VIEWS.indexOf(view) >= 0 ? "loginView" : "contenido");
        var skip = '<a class="skip-link" href="#' + skipTarget + '">Saltar al contenido</a>';
        if (PUBLIC_VIEWS.indexOf(view) >= 0) {
          body.insertAdjacentHTML("afterbegin", skip + siteHeaderHTML(view));
          body.insertAdjacentHTML("beforeend", publicFooterHTML() + sharedChromeHTML());
        } else if (CLIENT_VIEWS.indexOf(view) >= 0) {
          body.insertAdjacentHTML("afterbegin", skip + siteHeaderHTML(view) + '<div id="view"></div>');
          body.insertAdjacentHTML("beforeend", publicFooterHTML() + sharedChromeHTML());
        } else if (SYSTEM_VIEWS.indexOf(view) >= 0) {
          var isClient = CLIENT_VIEWS.indexOf(view) >= 0;
          body.insertAdjacentHTML("afterbegin", skip + systemShellHTML(isClient));
          body.insertAdjacentHTML("beforeend", sharedChromeHTML());
        } else {
          body.insertAdjacentHTML("afterbegin", skip);
          body.insertAdjacentHTML("beforeend", sharedChromeHTML());
        }
      }
      /* Aplica CONFIG_CONTACTO (punto 8) a los botones de contacto que
         viven en el contenido de cada página (Nosotros y la tarjeta de
         contacto): el pie y el flotante ya se construyen desde la
         constante en injectChrome. */
      function applyContact() {
        document.querySelectorAll("[data-contact='wa']").forEach(function (el) { el.href = WA_LINK; el.textContent = waLabel(); });
        document.querySelectorAll("[data-contact='whatsapp']").forEach(function (el) { el.href = WA_LINK; el.textContent = waLabel(); });
        document.querySelectorAll("[data-contact='mapa']").forEach(function (el) { el.href = MAPS_LINK; });
        document.querySelectorAll("[data-contact='ig']").forEach(function (el) {
          if (IG_LINK) { el.href = IG_LINK; el.textContent = "Instagram de Lumen"; }
          else { el.removeAttribute("href"); el.textContent = "Instagram de la tienda"; }
        });
      }


      var IMG_REF_MAX_PX = 320, IMG_REF_MAX_CHARS = 180000, IMG_REF_MAX_BYTES = 15 * 1024 * 1024;
      function imgRefThumb(file, done) {
        if (!file || !/^image\//.test(file.type || "") || file.size > IMG_REF_MAX_BYTES) { done(""); return; }
        var url = null, finished = false;
        function finish(data) { if (finished) return; finished = true; if (url) { try { URL.revokeObjectURL(url); } catch (e) {} } done(data || ""); }
        var timer = setTimeout(function () { finish(""); }, 8000);
        try {
          url = URL.createObjectURL(file);
          var img = new Image();
          img.onload = function () {
            clearTimeout(timer);
            try {
              var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
              var scale = Math.min(1, IMG_REF_MAX_PX / Math.max(w, h, 1));
              var canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(w * scale));
              canvas.height = Math.max(1, Math.round(h * scale));
              var ctx = canvas.getContext("2d");
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              var data = canvas.toDataURL("image/jpeg", 0.72);
              finish(data.length <= IMG_REF_MAX_CHARS ? data : "");
            } catch (e) { finish(""); }
          };
          img.onerror = function () { clearTimeout(timer); finish(""); };
          img.src = url;
        } catch (e) { clearTimeout(timer); finish(""); }
      }
      function imgRefHTML(s) {
        if (!s || (!s.imgRef && !s.imgRefData)) return "";
        var html = '<h3 style="margin-top:18px">Imagen de referencia</h3>';
        if (s.imgRefData) html += '<img src="' + esc(s.imgRefData) + '" alt="Imagen de referencia del pedido" style="display:block;max-width:320px;width:100%;height:auto;border-radius:8px;margin-top:8px" />';
        if (s.imgRef) html += '<p style="margin:6px 0 0;font-size:14px">Archivo: ' + esc(s.imgRef) + "</p>";
        if (s.imgRef && !s.imgRefData) html += '<p class="muted" style="margin:4px 0 0;font-size:14px">Se guardó el nombre del archivo; la miniatura no cupo en el almacenamiento de la sesión.</p>';
        return html;
      }
      function stripImgRefData(list) {
        return (list || []).map(function (item) {
          var copy = {}; for (var k in item) copy[k] = item[k];
          if (copy.imgRefData) copy.imgRefData = "";
          if (copy.pers && copy.pers.imgRefData) { var pers = {}; for (var j in copy.pers) pers[j] = copy.pers[j]; pers.imgRefData = ""; copy.pers = pers; }
          return copy;
        });
      }
      function saleReportDate(s) {
        if (s.fechaEntrega) { var d = parseISODate(s.fechaEntrega); if (d) return d; }
        if (s.fecha) { var f = parseISODate(s.fecha); if (f) return f; }
        if (s.entrega) { var e = parseDMY(s.entrega); if (e) return e; }
        return null;
      }
      function daySalesData() {
        var map = {}, order = [];
        deliveredSales().forEach(function (s) {
          var d = saleReportDate(s); if (!d) return;
          var k = dateKey(d);
          if (!map[k]) { map[k] = { key: k, label: fmtDMY(d), amount: 0 }; order.push(map[k]); }
          map[k].amount += saleTotal(s);
        });
        return order.sort(function (a, b) { return a.key < b.key ? -1 : (a.key > b.key ? 1 : 0); });
      }

      /* ==================== Arranque por página ====================
         Cada página declara su vista en <body data-view="...">. Al cargar,
         app.js lee esa vista y: en páginas públicas pinta su contenido;
         en acceso/registro/recuperar prepara sus formularios; en páginas
         del sistema aplica las guardias de sesión y de rol y renderiza
         la vista. */
      (function boot() {
        /* Primero los datos de la sesión (clientes registrados, pedidos
           nuevos, contraseñas...), y luego la sesión en sí: loadSession
           valida el clientId contra la lista de clientes, así que la lista
           ya tiene que estar restaurada. Sin este orden, un cliente
           registrado volvía a verse como la demo (Mariana). */
        loadState();
        loadSession();
        var view = pageKey() || "home";
        state.view = view;
        /* Chrome inyectado (punto 6), contacto desde CONFIG_CONTACTO
           (punto 8) y contador del carrito: antes de las guardias para
           que #view exista aunque la guardia redirija. */
        injectChrome(view);
        applyFontScale();
        applyTheme();
        applyContact();
        renderCartBadge();
        var flash = takeFlash();
        var pending = takePending();

        /* Acceso: valida las credenciales contra las cuentas demo y las
           registradas en la sesión. Al cambiar el rol se prellenan las
           credenciales demo de ese rol para probar con un solo clic. El
           rol lo decide la cuenta, no el selector: el selector solo
           prellena. El cliente entra a su cuenta; el personal, al panel. */
        var loginForm = $("loginForm");
        if (loginForm) {
          var lr = $("loginRole");
          if (lr) {
            lr.value = state.role;
            lr.addEventListener("change", function () { prefillLogin(lr.value); clearError(); });
            prefillLogin(lr.value);
          }
          loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var btn = loginForm.querySelector("button[type='submit']");
            setLoading(btn, "Entrando…");
            setTimeout(function () {
            var email = $("loginEmail").value.trim().toLowerCase();
            var pass = $("loginPass").value;
            var acc = doLogin(email, pass);
            if (!acc) { clearLoading(btn); showError("Correo o contraseña incorrectos. Revisa los datos o regístrate si aún no tienes cuenta."); return; }
            state.role = acc.rol;
            state.realRole = acc.rol;
            state.preview = false;
            state.clientId = acc.clientId || 0;
            state.loggedIn = true;
            var dest;
            if (acc.rol === "cliente") {
              setFlash("Hola, " + acc.name.split(" ")[0] + ".");
              if (pending && pending.action === "confirmCart") dest = sitePath("paginas/cliente/carrito.html");
              else if (pending && pending.view && CLIENT_VIEWS.indexOf(pending.view) >= 0) dest = viewFile(pending.view) + (pending.query || "");
              else dest = sitePath("index.html");
            } else dest = sitePath("paginas/sistema/panel.html");
            saveSession();
            window.location.href = dest;
            }, 300);
          });
        }

        /* Registro (solo clientes): valida, crea la cuenta y entra como
           cliente. Los empleados y administradores no se registran solos:
           sus cuentas las crea la administradora en Usuarios. */
        var regForm = $("regForm");
        if (regForm) {
          /* Aceptación obligatoria (punto 1): el botón de registro
             empieza deshabilitado y solo se activa al marcar la casilla
             de aceptación de los términos. Sin aceptar no se puede crear
             la cuenta. */
          var rgSubmit = $("rgSubmit"), rgTerms = $("rgTerms");
          function syncRgSubmit() { if (rgSubmit) rgSubmit.disabled = !(rgTerms && rgTerms.checked); }
          if (rgTerms) rgTerms.addEventListener("change", syncRgSubmit);
          syncRgSubmit();
          regForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var btn = regForm.querySelector("button[type='submit']");
            setLoading(btn, "Creando cuenta…");
            setTimeout(function () {
            var name = $("rgName").value.trim();
            var email = $("rgEmail").value.trim().toLowerCase();
            var phone = $("rgPhone").value.trim();
            var pass = $("rgPass").value;
            var pass2 = $("rgPass2").value;
            if (!name || !email || !phone) { clearLoading(btn); showError("Completa tu nombre, tu correo y tu teléfono."); return; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { clearLoading(btn); showError("Escribe un correo válido, por ejemplo nombre@correo.com."); return; }
            if (findAccount(email)) { clearLoading(btn); showError("Ese correo ya tiene una cuenta. Inicia sesión o recupera tu contraseña."); return; }
            if (!pass || pass.length < 6) { clearLoading(btn); showError("La contraseña debe tener al menos 6 caracteres."); return; }
            if (pass !== pass2) { clearLoading(btn); showError("La contraseña y su confirmación no coinciden."); return; }
            if (!$("rgTerms").checked) { clearLoading(btn); showError("Para crear tu cuenta acepta los términos y condiciones."); return; }
            var acc = registerClient(name, email, phone, pass);
            state.role = "cliente";
            state.realRole = "cliente";
            state.preview = false;
            state.clientId = acc.clientId;
            state.loggedIn = true;
            saveSession();
            setFlash("Hola, " + name.split(" ")[0] + ". Tu cuenta está lista.");
            var regDest = sitePath("index.html");
            if (pending && pending.action === "confirmCart") regDest = sitePath("paginas/cliente/carrito.html");
            else if (pending && pending.view && CLIENT_VIEWS.indexOf(pending.view) >= 0) regDest = viewFile(pending.view) + (pending.query || "");
            window.location.href = regDest;
            }, 300);
          });
        }

        /* Recuperación de contraseña (flujo de prototipo, sin correo):
           primero el correo; si tiene cuenta, se pide la contraseña nueva
           y se guarda. */
        var recForm = $("recForm");
        if (recForm) {
          recForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var btn = recForm.querySelector("button[type='submit']");
            setLoading(btn, "Buscando cuenta…");
            setTimeout(function () {
            var step2 = $("recStep2");
            var email = $("rcEmail").value.trim().toLowerCase();
            if (step2 && step2.style.display === "none") {
              var acc = findAccount(email);
              if (!acc) { clearLoading(btn); showError("No hay ninguna cuenta con ese correo. Revisa el correo o regístrate."); return; }
              clearError();
              step2.style.display = "";
              $("rcEmail").disabled = true;
              clearLoading(btn);
              $("recSubmit").textContent = "Guardar contraseña nueva";
              $("rcPass").focus();
              return;
            }
            var np = $("rcPass").value, np2 = $("rcPass2").value;
            if (!np || np.length < 6) { clearLoading(btn); showError("La contraseña nueva debe tener al menos 6 caracteres."); return; }
            if (np !== np2) { clearLoading(btn); showError("La contraseña nueva y su confirmación no coinciden."); return; }
            setAccountPass(email, np);
            setFlash("Contraseña actualizada. Entra con tu correo y tu contraseña nueva.");
            window.location.href = sitePath("paginas/acceso/acceso.html");
            }, 300);
          });
        }

        /* Páginas públicas: el contenido principal ya viene escrito en el
           HTML (punto 2); JS solo agrega comportamiento (filtros,
           buscador, carrito). Se pintan solo los contenedores que
           vengan vacíos. El Aviso de privacidad se pinta en #view
           (su HTML no trae el texto en el archivo). */
        if (PUBLIC_VIEWS.indexOf(view) >= 0) {
          if ($("homeProductGrid")) paintHomeProducts();
          if ($("homeModelos")) paintHomeModelos();
          if (view === "privacidad") { var pv = $("view"); if (pv) pv.innerHTML = viewPrivacidad(); }
          paintFavStates();
          if (view === "cumplimiento") paintHomeCumplimiento();
          if (view === "home") paintClientWelcome();
          wireReveal();
          adjustEntrarButtons();
          showCookieBanner();
          updateWaVisibility();
          if (flash) toast(flash);
          wireChrome();
          return;
        }
        /* Acceso, registro y recuperación: páginas para visitantes.
           El logo "Lumen." lleva al inicio si no hay sesión; si hay
           sesión de personal, a su panel; si hay sesión de cliente,
           al inicio de la tienda. */
        if (AUTH_VIEWS.indexOf(view) >= 0) {
          var authLogo = $("authLogo");
          if (authLogo) {
            authLogo.href = (state.loggedIn && state.role !== "cliente")
              ? sitePath("paginas/sistema/panel.html")
              : sitePath("index.html");
          }
          showCookieBanner();
          updateWaVisibility();
          if (flash) toast(flash);
          wireChrome();
          return;
        }

        /* Páginas del sistema (módulos del personal y vista de cliente).
           Las páginas legales ya no están aquí: son públicas. */
        if (SYSTEM_VIEWS.indexOf(view) >= 0) {
          /* Guardia de sesión: los módulos del personal y la vista de
             cliente exigen sesión. El carrito es la excepción: se
             puede ver sin sesión (como en una tienda en línea) y solo
             al confirmar el pedido pide entrar o registrarse. */
          if (!state.loggedIn && view !== "cliente-carrito" && MODULE_VIEWS.concat(CLIENT_VIEWS).indexOf(view) >= 0) {
            if (CLIENT_VIEWS.indexOf(view) >= 0) {
              var bpq = "";
              try { bpq = window.location.search || ""; } catch (e) { bpq = ""; }
              setPending({ view: view, query: bpq });
              setFlash("Inicia sesión con tu cuenta de cliente para entrar a tu cuenta (o regístrate si aún no tienes).");
            } else {
              setFlash("Inicia sesión para entrar al sistema.");
            }
            window.location.replace(sitePath("paginas/acceso/acceso.html"));
            return;
          }
          /* Guardia de rol: el cliente no entra a los módulos del personal;
             el personal no entra a la vista de cliente; el empleado no
             entra a usuarios ni base de datos. */
          if (state.loggedIn && CLIENT_VIEWS.indexOf(view) >= 0 && state.role !== "cliente") {
            setFlash("Esa vista es de cliente. Estás viendo el sistema como " + (state.role === "admin" ? "administradora" : "empleado") + ".");
            window.location.replace(sitePath("paginas/sistema/panel.html"));
            return;
          }
          if (state.loggedIn && MODULE_VIEWS.indexOf(view) >= 0 && state.role === "cliente") {
            setFlash("Esa vista es del personal de la tienda. Estás en tu cuenta de cliente.");
            window.location.replace(sitePath("index.html"));
            return;
          }
          if (state.loggedIn && state.role !== "admin" && ADMIN_ONLY_VIEWS.indexOf(parentOf(view)) >= 0) {
            setFlash("Tu rol de empleado no permite entrar a ese módulo: solo lo ve la administradora.");
            window.location.replace(sitePath("paginas/sistema/panel.html"));
            return;
          }
          if (!state.loggedIn) document.body.classList.add("no-session");
          /* La página Personalizar puede venir con ?pid=N desde el
             catálogo o desde Modelos: preselecciona ese producto en la
             vista previa. Sin ?pid, queda el producto por defecto. */
          if (view === "cliente-personalizar") {
            var qpid = 0;
            try { qpid = parseInt(new URLSearchParams(window.location.search).get("pid") || "0", 10); } catch (e) { qpid = 0; }
            if (qpid && prod(qpid)) state.persPid = qpid;
          }
          /* Sub-vista pendiente (se pidió desde otro módulo): se reabre
             en la página de su módulo con los datos ya elegidos. */
          if (pending && IN_PLACE_VIEWS.indexOf(pending.view) >= 0 && parentOf(pending.view) === view) {
            if (pending.detailPid) state.detailPid = pending.detailPid;
            if (pending.detailCid) state.detailCid = pending.detailCid;
            if (pending.detailFolio) state.detailFolio = pending.detailFolio;
            if (pending.movPid) state.movPid = pending.movPid;
            if (pending.newSale) {
              state.cart = [];
              state.pedStep = 1;
              state.pedDraft = { clientId: (pending.pedClient && clientById(pending.pedClient)) ? pending.pedClient : (clients.length ? clients[0].id : 1), type: pending.pedType || "Personalizado", anticipo: 0, entrega: "", personalizacion: "", imgRef: "", imgRefData: "", imgRefPending: false };
            } else if (pending.pedStep) { state.pedStep = pending.pedStep; }
            renderView(pending.view);
            renderNav();
          } else {
            renderView(view);
            renderNav();
          }
          showCookieBanner();
          updateWaVisibility();
          if (flash) toast(flash);
          wireChrome();
          return;
        }
        wireChrome();
      })();
