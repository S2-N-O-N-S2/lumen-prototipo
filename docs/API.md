# API REST de Lumen — preparación para el backend

Documento de diseño de la API que haría falta para que el prototipo
multipágina de Lumen (SPA con API REST, Propuesta 1 del Proyecto de
Lumen: React + Vite + TypeScript, Node.js + Express, Prisma con MySQL)
se convierta en el sistema real. No es código que funcione todavía: es
el contrato que el backend debe cumplir, con los mismos datos y reglas
del prototipo.

Base: `/api/v1`. Todas las respuestas son JSON con la forma:

```json
{ "ok": true, "data": { ... } }
```

Errores: `{ "ok": false, "error": { "codigo": "NO_AUTORIZADO", "mensaje": "…" } }`
con el código HTTP que toca (400, 401, 403, 404, 409, 500).

## Autenticación

La sesión usa JWT en cookie httpOnly. El login devuelve el token; el
front lo manda en cada llamada. El rol del usuario viene del token, no
del front.

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| POST | `/auth/login` | `{ "email": "ana.reyes@lumen.mx", "password": "lumen2026" }` | `{ "token": "…", "usuario": { "id": 1, "nombre": "Ana Patricia Reyes Molina", "rol": "administradora" } }` | Público |
| POST | `/auth/registro` | `{ "nombre": "Mariana López", "email": "mariana.lopez@ejemplo.com", "telefono": "5512345678", "password": "cliente2026" }` | `{ "usuario": { "id": 2, "nombre": "Mariana López", "rol": "cliente", "id_cliente": 1 } }` (201) | Público |
| POST | `/auth/recuperar` | `{ "email": "mariana.lopez@ejemplo.com", "password": "nueva" }` | `{ "mensaje": "Contraseña actualizada" }` | Público |
| POST | `/auth/logout` | — | `{ "mensaje": "Sesión cerrada" }` | Cualquier rol |

Notas:
- El registro es SOLO para clientes. Las cuentas de administradora y
  empleado las crea la administradora (ver `/usuarios`).
- Al registrarse hay que marcar la casilla de aceptación de los
  términos y condiciones y el aviso de privacidad; sin marcarla no se
  crea la cuenta y la aceptación queda registrada en
  `aceptacion_terminos`. Al crear un usuario en `/usuarios` pasa lo
  mismo. No hay puerta de términos al entrar: el login no pide
  aceptar nada, entra directo con la sesión.
- La recuperación en el sistema real envía un enlace por correo; en el
  prototipo el cambio se hace en pantalla y es simulado.
- Tras entrar, el cliente vuelve al inicio con su bienvenida y el
  personal a su panel. Si un visitante confirma el carrito sin sesión,
  se le pide entrar o registrarse y al entrar vuelve al carrito con
  sus artículos conservados (pedido pendiente `confirmCart`).

### Contraseñas — bcrypt

La tabla `usuario` guarda `password_hash`, nunca la contraseña en claro.
En `base-de-datos/lumen_mysql.sql` el hash es el placeholder
`'CAMBIAR_POR_HASH_BCRYPT'` y hay que sustituirlo por el hash real con
**bcrypt** (coste 12) al crear cada usuario, por ejemplo en Node.js:

```js
const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('lumen2026', 12);
```

En el login, el backend compara con `bcrypt.compare(password, hash)` y
nunca devuelve el hash al front.

> **Solo demo (prototipo, sin servidor):** las contraseñas de las cuentas
> de prueba son `lumen2026` (administradora), `empleado2026` (empleado) y
> `cliente2026` (cliente Mariana López). Están en el código del prototipo
> en el bloque marcado `SOLO DEMO` de `js/app.js` para poder navegar sin
> servidor. **No van en el sistema real**: ahí cada usuario tiene su
> propia contraseña con su hash bcrypt.

## Productos

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/productos` | Query: `?categoria=Agendas&busqueda=agenda` | Lista de productos con su categoría, precio, descripción (1–2 frases), si es personalizable y su proveedor | Cualquier rol |
| GET | `/productos/:id` | — | Producto con su descripción y sus variantes (stock y stock mínimo por variante) | Cualquier rol |
| POST | `/productos` | `{ "nombre": "Agenda 2027 Floral", "sku": "AG-004", "descripcion": "Agenda anual con portada floral y separadores por mes.", "precio": 199, "id_categoria": 1, "personalizable": true, "id_proveedor": 1 }` | Producto creado (201) | Administradora |
| PUT | `/productos/:id` | Mismos campos que POST | Producto actualizado | Administradora |
| DELETE | `/productos/:id` | — | `{ "mensaje": "Producto eliminado" }` | Administradora |
| PUT | `/productos/:id/proveedor` | `{ "id_proveedor": 2 }` | Producto con su proveedor actualizado | Administradora |

## Variantes de producto

Cada producto tiene una o más variantes (color o modelo) con su propio
stock y stock mínimo. La alerta de stock mínimo (RF04) es POR VARIANTE:
dispara cuando `stock_actual <= stock_minimo` de esa variante. El stock
de un producto es la suma de sus variantes.

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/productos/:id/variantes` | — | Lista de variantes: `{ "id": 9, "color": "Azul", "stock_actual": 4, "stock_minimo": 2 }` | Cualquier rol |
| POST | `/productos/:id/variantes` | `{ "color": "Verde", "stock_actual": 10, "stock_minimo": 3 }` | Variante creada (201) | Administradora |
| PUT | `/variantes/:id` | `{ "stock_actual": 6, "stock_minimo": 3 }` | Variante actualizada | Administradora |
| DELETE | `/variantes/:id` | — | `{ "mensaje": "Variante eliminada" }`. No se puede eliminar la última variante de un producto (409) | Administradora |

## Proveedores

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/proveedores` | — | Lista de proveedores con los productos que surten | Administradora |
| POST | `/proveedores` | `{ "nombre": "Papelería Mayorista del Centro", "telefono": "5512345678", "correo": "ventas@mayoristacentro.example" }` | Proveedor creado (201) | Administradora |
| PUT | `/proveedores/:id` | Mismos campos que POST | Proveedor actualizado | Administradora |
| DELETE | `/proveedores/:id` | — | `{ "mensaje": "Proveedor eliminado" }`. Los productos que surtía quedan sin proveedor asignado | Administradora |

## Clientes

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/clientes` | Query: `?busqueda=mariana` | Lista de clientes (nombre, teléfono, red social, fecha de registro) | Administradora, empleado |
| GET | `/clientes/:id` | — | Cliente con sus pedidos (incluye historial de compras) | Administradora, empleado; el cliente solo ve su propio perfil |
| PUT | `/clientes/:id` | `{ "nombre": "…", "telefono": "…", "red_social": "…" }` | Cliente actualizado | Administradora, empleado |
| DELETE | `/clientes/:id` | — | `{ "mensaje": "Cliente eliminado" }`. No elimina sus pedidos (quedan en el historial y se muestran con el cliente como "Cliente eliminado"); borra solo su teléfono y su red social | Administradora |

## Pedidos (ventas)

Estados: `recibido`, `en_diseno`, `aprobado`, `en_produccion`, `listo`,
`entregado`, `cancelado`. El stock se descuenta SOLO al entregar el
pedido (no al crearlo ni al confirmarlo); al cancelar se devuelve solo si
ya se había descontado y solo entonces se registra el movimiento de
entrada; si no se había descontado, la cancelación no registra ningún
movimiento de inventario. Un pedido entregado o cancelado no se puede
editar (RF14). Cada pedido trae `pagado` (boolean) y `metodo_pago`
(efectivo en tienda, transferencia o tarjeta en tienda).

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/pedidos` | Query: `?estado=en_produccion&cliente=1` | Lista de pedidos con cliente, artículos, total, anticipo, saldo, pagado y método de pago | Administradora, empleado |
| GET | `/pedidos/:id` | — | Pedido con su línea de tiempo de estados y su personalización | Administradora, empleado; el cliente solo ve sus pedidos |
| POST | `/pedidos` | `{ "id_cliente": 1, "tipo": "personalizado", "articulos": [{ "id_variante": 1, "cantidad": 2 }], "anticipo": 100, "fecha_entrega": "2026-12-10", "personalizacion": { "texto": "Sofía", "posicion": "abajo" }, "metodo_pago": "Efectivo en tienda" }` | Pedido creado en `recibido` (201), con `pagado: false` hasta que se pague el total | Cliente (sus pedidos), administradora, empleado |
| PUT | `/pedidos/:id/estado` | `{ "estado": "en_produccion" }` | Pedido con su estado actualizado (valida la transición: no se puede pasar de `entregado` o `cancelado` a otro estado) | Administradora, empleado |
| PUT | `/pedidos/:id/cancelar` | `{ "motivo": "El cliente lo pidió" }` | Pedido en `cancelado` (el cliente solo si está en `recibido` o `en_diseno`; el personal antes de `listo`); si el pedido ya había descontado stock, lo devuelve y registra el movimiento de entrada; si no lo había descontado, no se registra ningún movimiento de inventario | Cliente (su pedido), administradora, empleado |
| PUT | `/pedidos/:id/entregar` | — | Pedido en `entregado`: descuenta el stock de cada variante y registra los movimientos. Si el pedido no está pagado, el front muestra una confirmación que advierte el saldo pendiente; la entrega no se bloquea | Administradora, empleado |
| GET | `/pedidos/mis-pedidos` | — | Pedidos del cliente que inició sesión, con su anticipo y saldo | Cliente |
| GET | `/pedidos/historial` | — | Pedidos ENTREGADOS del cliente: fecha, productos, cantidades, total y estado | Cliente |

Anticipo: en pedidos personalizados se captura el anticipo al crear el
pedido; el saldo pendiente es `total − anticipo`. El anticipo se muestra
en Mis pedidos, en Pedidos y en la exportación CSV de reportes.

Cada pedido guarda el `contacto` preferido del cliente en ese momento
(WhatsApp o Instagram): por ahí se le avisa cuando su pedido está listo.

## Preferencias y favoritos del cliente

Las preferencias viven por cuenta de cliente: categorías favoritas
(que reordenan Productos y los destacados de Mi panel, con esas
categorías primero), productos favoritos (corazón en Productos y
Modelos), tamaño del texto, tema (claro/oscuro) y contacto preferido.
En el prototipo se guardan en `sessionStorage` bajo la clave
`lumen_prefs_<correo>` y se aplican al momento, sin recargar. En el
sistema real van en su propia tabla (`preferencia_cliente`, con
`id_usuario` como FK) o como columnas JSON en `usuario`.

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/clientes/me/preferencias` | — | `{ "categorias_favoritas": ["Escritura"], "favoritos": [7], "tamano_texto": "A", "tema": "claro", "contacto": "WhatsApp" }` | Cliente |
| PUT | `/clientes/me/preferencias` | `{ "categorias_favoritas": ["Escritura"], "tamano_texto": "A+", "tema": "oscuro", "contacto": "Instagram" }` | Preferencias actualizadas | Cliente |
| POST | `/clientes/me/favoritos/:id_producto` | — | `{ "favoritos": [7] }` (201) | Cliente |
| DELETE | `/clientes/me/favoritos/:id_producto` | — | `{ "favoritos": [] }` | Cliente |
| GET | `/clientes/me/favoritos` | — | Lista de productos favoritos del cliente | Cliente |

Las secciones de Modelos mantienen su orden fijo (Agendas, Stickers,
Sets, Temporada, Escritura): las favoritas solo reordenan Productos
y los destacados de Mi panel.

## Inventario

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/inventario` | — | Stock por variante (producto · variante, stock actual, stock mínimo, alerta RF04) | Administradora, empleado |
| GET | `/inventario/alertas` | — | Variantes con `stock_actual <= stock_minimo` | Administradora, empleado |
| GET | `/inventario/movimientos` | Query: `?id_variante=8` | Movimientos: entrada/salida, cantidad, motivo y fecha (incluye los de cancelación que devolvieron stock; si la cancelación no había descontado stock, no hay movimiento) | Administradora, empleado |
| POST | `/inventario/movimientos` | `{ "id_variante": 8, "tipo": "entrada", "cantidad": 5, "motivo": "Compra a proveedor" }` | Movimiento registrado y stock de la variante actualizado | Administradora, empleado |

## Reportes

Los reportes cuentan SOLO las ventas entregadas; los pedidos cancelados
no suman (ni en ingresos ni en unidades).

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/reportes/ventas` | Query: `?desde=2026-11-20&hasta=2026-12-07` | `{ "ingresos": 987, "unidades": 13, "ventas_entregadas": 3, "por_categoria": { "Agendas": 378, "Stickers": 225, "Sets": 249, "Escritura": 100, "Temporada": 35 } }` | Administradora, empleado |
| GET | `/reportes/ventas.csv` | Mismos filtros | Archivo CSV con la lista de TODOS los pedidos (no solo los entregados): columnas Pedido, Cliente, Tipo, Estado, Anticipo (MXN), Saldo (MXN), Entrega, Total (MXN); luego un resumen (ventas entregadas en MXN y en cantidad, unidades vendidas) y una sección de productos más vendidos (Producto, SKU, Unidades, Importe). Los campos con comas o comillas van entre comillas dobles | Administradora, empleado |
| GET | `/reportes/inventario.csv` | — | CSV del inventario por variante | Administradora, empleado |
| GET | `/reportes/clientes.csv` | — | CSV de clientes | Administradora, empleado |

## Usuarios

| Método | Ruta | Cuerpo (request) | Respuesta | Rol |
|---|---|---|---|---|
| GET | `/usuarios` | — | Lista de usuarios del sistema (administradora, empleados y cliente; cada usuario trae su `id_cliente` cuando su cuenta está ligada a un registro de cliente, o null) | Administradora |
| POST | `/usuarios` | `{ "nombre": "…", "email": "…", "rol": "empleado", "password": "…", "id_cliente": null }` | Usuario creado con su hash bcrypt (201). `id_cliente` solo se usa para cuentas de cliente | Administradora |
| PUT | `/usuarios/:id` | `{ "nombre": "…", "rol": "empleado" }` | Usuario actualizado | Administradora |
| DELETE | `/usuarios/:id` | — | `{ "mensaje": "Usuario eliminado" }` | Administradora |

## Tablas que usa la API

Las 10 tablas de `base-de-datos/lumen_mysql.sql`: `categoria`,
`proveedor`, `producto`, `variante_producto`, `cliente`, `usuario`,
`venta`, `detalle_venta`, `movimiento_inventario`,
`aceptacion_terminos` (6 índices).
El rol `cliente` ya está en el CHECK de `usuario.rol`, así que la
cuenta del cliente vive en la misma tabla que la del personal.
La tabla `usuario` tiene `id_cliente` (nullable, FK a `cliente`)
para ligar la cuenta de cliente con su registro; `venta` tiene
`pagado` (BOOLEAN, por defecto false) y `metodo_pago` (VARCHAR(20),
null). La tabla `producto` tiene `descripcion` (TEXT, nullable):
1–2 frases por producto que se muestran en Productos, Modelos,
Catálogo, el detalle del producto, el carrito y Personalizar.
