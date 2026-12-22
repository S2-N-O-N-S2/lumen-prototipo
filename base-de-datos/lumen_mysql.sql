-- ============================================================================
--  Base de datos de Lumen para MySQL Server 8.0+
--  Proyecto de Lumen (Grupo 3711) — papelería en Coacalco
--
--  Cómo se usa:
--    MySQL Workbench: abrir el programa, conectarse al servidor,
--    Archivo -> Abrir script SQL, elegir este archivo y pulsar el rayo
--    (o Ctrl+Mayús+Intro) para ejecutarlo todo.
--    Por terminal:  mysql -u root -p < lumen_mysql.sql
--
--  Es la conversión a MySQL del esquema PostgreSQL del equipo
--  (lumen_schema.sql): SERIAL -> INT AUTO_INCREMENT,
--  NUMERIC(10,2) -> DECIMAL(10,2). Los CHECK se respetan en MySQL 8.0.16+.
--  Los datos son los de ejemplo del documento y del prototipo.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS lumen
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_spanish_ci;
USE lumen;

-- ----------------------------------------------------------------------------
-- Tablas (10)
-- ----------------------------------------------------------------------------

CREATE TABLE categoria (
  id_categoria INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE,
  descripcion TEXT
) ENGINE=InnoDB;

CREATE TABLE proveedor (
  id_proveedor INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  telefono VARCHAR(20),
  correo VARCHAR(120)
) ENGINE=InnoDB;

CREATE TABLE producto (
  id_producto INT AUTO_INCREMENT PRIMARY KEY,
  id_categoria INT NOT NULL,
  id_proveedor INT,
  nombre VARCHAR(120) NOT NULL,
  descripcion TEXT,
  sku VARCHAR(40) NOT NULL UNIQUE,
  precio DECIMAL(10,2) NOT NULL CHECK (precio >= 0),
  imagen_url VARCHAR(255),
  es_personalizable BOOLEAN NOT NULL DEFAULT FALSE,
  FOREIGN KEY (id_categoria) REFERENCES categoria (id_categoria),
  FOREIGN KEY (id_proveedor) REFERENCES proveedor (id_proveedor)
) ENGINE=InnoDB;

CREATE TABLE variante_producto (
  id_variante INT AUTO_INCREMENT PRIMARY KEY,
  id_producto INT NOT NULL,
  talla VARCHAR(20),
  color VARCHAR(40),
  stock_actual INT NOT NULL DEFAULT 0 CHECK (stock_actual >= 0),
  stock_minimo INT NOT NULL DEFAULT 0 CHECK (stock_minimo >= 0),
  FOREIGN KEY (id_producto) REFERENCES producto (id_producto) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE cliente (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  telefono VARCHAR(20),
  red_social VARCHAR(80)
) ENGINE=InnoDB;

CREATE TABLE usuario (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL CHECK (rol IN ('administradora', 'empleado', 'cliente')),
  id_cliente INT,
  FOREIGN KEY (id_cliente) REFERENCES cliente (id_cliente)
) ENGINE=InnoDB;

CREATE TABLE venta (
  id_venta INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente INT NOT NULL,
  id_usuario INT NOT NULL,
  tipo VARCHAR(20) DEFAULT 'normal' CHECK (tipo IN ('normal', 'personalizado')),
  estado VARCHAR(20) DEFAULT 'recibido'
    CHECK (estado IN ('recibido', 'en_diseno', 'aprobado', 'en_produccion',
                      'listo', 'entregado', 'cancelado')),
  detalle_personalizacion TEXT,
  imagen_referencia_url VARCHAR(255),
  fecha_entrega DATE,
  anticipo DECIMAL(10,2) DEFAULT 0 CHECK (anticipo >= 0),
  total DECIMAL(10,2) DEFAULT 0 CHECK (total >= 0),
  pagado BOOLEAN NOT NULL DEFAULT FALSE,
  metodo_pago VARCHAR(20),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_cliente) REFERENCES cliente (id_cliente),
  FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
) ENGINE=InnoDB;

CREATE TABLE detalle_venta (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_venta INT NOT NULL,
  id_variante INT NOT NULL,
  cantidad INT NOT NULL CHECK (cantidad > 0),
  precio_unitario DECIMAL(10,2) NOT NULL CHECK (precio_unitario >= 0),
  FOREIGN KEY (id_venta) REFERENCES venta (id_venta) ON DELETE CASCADE,
  FOREIGN KEY (id_variante) REFERENCES variante_producto (id_variante)
) ENGINE=InnoDB;

CREATE TABLE movimiento_inventario (
  id_movimiento INT AUTO_INCREMENT PRIMARY KEY,
  id_variante INT NOT NULL,
  id_usuario INT NOT NULL,
  tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('entrada', 'salida')),
  cantidad INT NOT NULL CHECK (cantidad > 0),
  motivo VARCHAR(120),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_variante) REFERENCES variante_producto (id_variante),
  FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
) ENGINE=InnoDB;

CREATE TABLE aceptacion_terminos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- Índices (6)
-- ----------------------------------------------------------------------------

CREATE INDEX idx_producto_categoria ON producto (id_categoria);
CREATE INDEX idx_variante_producto ON variante_producto (id_producto);
CREATE INDEX idx_venta_cliente ON venta (id_cliente);
CREATE INDEX idx_detalle_venta ON detalle_venta (id_venta);
CREATE INDEX idx_movimiento_variante ON movimiento_inventario (id_variante);
CREATE INDEX idx_aceptacion_usuario ON aceptacion_terminos (id_usuario);

-- ----------------------------------------------------------------------------
-- Datos de ejemplo (los mismos del documento y del prototipo)
-- ----------------------------------------------------------------------------

INSERT INTO categoria (id_categoria, nombre, descripcion) VALUES
  (1, 'Agendas', NULL),
  (2, 'Stickers', NULL),
  (3, 'Sets', NULL),
  (4, 'Temporada', NULL),
  (5, 'Escritura', NULL);

-- Proveedores de ejemplo (datos de ejemplo, como el resto del archivo):
-- 1 Papelería Mayorista del Centro (agendas y plumas), 2 Distribuidora
-- Kawaii MX (stickers), 3 Papelería y Diseño del Valle (sets y washi).
-- Los correos usan el dominio .example porque son de ejemplo.
INSERT INTO proveedor (id_proveedor, nombre, telefono, correo) VALUES
  (1, 'Papelería Mayorista del Centro', '55 1234 5678', 'ventas@mayoristacentro.example'),
  (2, 'Distribuidora Kawaii MX',        '55 8765 4321', 'contacto@kawaii.example'),
  (3, 'Papelería y Diseño del Valle',   '55 2468 1357', 'hola@valle.example');

INSERT INTO producto (id_producto, id_categoria, id_proveedor, nombre, descripcion, sku, precio, imagen_url, es_personalizable) VALUES
  (1, 1, 1, 'Agenda 2026 Floral',   'Agenda anual con portada floral y separadores por mes, para organizar todo el año. Se puede personalizar con tu nombre o tu foto en la portada.', 'AG-001',  189.00, 'imagenes/ag-001.jpg',  TRUE),
  (2, 1, 1, 'Agenda 2026 Minimal',  'Agenda anual de diseño limpio, con espacio para planear el día a día sin distracciones.', 'AG-002',  169.00, 'imagenes/ag-002.jpg',  FALSE),
  (3, 2, 2, 'Stickers Kawaii x12',  'Planilla con 12 stickers kawaii para decorar agendas, libretas y laptops.', 'ST-001',   45.00, 'imagenes/st-001.jpg',  FALSE),
  (4, 2, 2, 'Stickers Frases x12',  'Planilla con 12 stickers de frases motivadoras para acompañar tu día.', 'ST-002',   45.00, 'imagenes/st-002.jpg',  FALSE),
  (5, 3, 3, 'Set Papelería Rosa',   'Set completo en tonos rosas con libreta, lapicera, plumas y notas adhesivas. Se puede personalizar.', 'SET-001', 249.00, 'imagenes/set-001.jpg',  TRUE),
  (6, 3, 3, 'Set Papelería Azul',   'Set completo en tonos azules con libreta, lapicera, plumas y notas adhesivas.', 'SET-002', 249.00, 'imagenes/set-002.jpg',  FALSE),
  (7, 5, 1, 'Pluma gel pastel',     'Pluma de gel de tinta suave en tonos pastel, ideal para escribir y decorar tus apuntes.', 'PL-001',   25.00, 'imagenes/pl-001.jpg',  FALSE),
  (8, 4, 3, 'Washi tape flores',    'Rollo de washi tape con diseños florales para decorar agendas, libretas y regalos.', 'WT-001',   35.00, 'imagenes/wt-001.jpg',  FALSE),
  -- 7 productos nuevos de ejemplo (como los del prototipo) para completar
  -- 3 por categoría en Modelos. Su imagen es la ilustración SVG de su
  -- categoría; no tienen pedidos, así que las ventas entregadas no cambian.
  (9, 1, 1, 'Agenda 2026 Pastel',   'Agenda anual en tonos pastel para organizar todo el año. Se puede personalizar con tu nombre o tu foto en la portada.', 'AG-003',  179.00, 'imagenes/cat-agendas.svg',   TRUE),
  (10, 2, 2, 'Stickers Flores x12', 'Planilla con 12 stickers de flores para decorar agendas, libretas y laptops.', 'ST-003',   45.00, 'imagenes/cat-stickers.svg', FALSE),
  (11, 3, 3, 'Set Papelería Verde', 'Set completo en tonos verdes con libreta, lapicera, plumas y notas adhesivas. Se puede personalizar.', 'SET-003', 249.00, 'imagenes/cat-sets.svg',     TRUE),
  (12, 4, 3, 'Washi tape pastel',   'Cinta decorativa en tonos pastel para decorar agendas, libretas y tarjetas.', 'WT-002',   35.00, 'imagenes/cat-temporada.svg', FALSE),
  (13, 4, 3, 'Washi tape estrellas','Cinta decorativa con estrellas para decorar agendas, libretas y tarjetas.', 'WT-003',   35.00, 'imagenes/cat-temporada.svg', FALSE),
  (14, 5, 1, 'Pluma gel negra',     'Pluma de gel de tinta negra con trazo suave para escribir todos los días.', 'PL-002',   25.00, 'imagenes/cat-escritura.svg', FALSE),
  (15, 5, 1, 'Pluma gel azul',      'Pluma de gel de tinta azul con trazo suave para escribir todos los días.', 'PL-003',   25.00, 'imagenes/cat-escritura.svg', FALSE);

-- Variantes: una por producto, salvo la Agenda 2026 Floral, que tiene dos
-- (Rosa y Azul); el stock de la agenda sigue siendo 10 (6 + 4) y su
-- mínimo 5 (3 + 2). El stock es el actual, después de las ventas entregadas.
-- La alerta de stock mínimo (RF04) se evalúa POR VARIANTE.
-- Los 7 productos nuevos tienen una sola variante "Única", como los demás
-- de su categoría, con su stock y su mínimo.
INSERT INTO variante_producto (id_variante, id_producto, talla, color, stock_actual, stock_minimo) VALUES
  (1, 1, NULL, 'Rosa',  6,  3),
  (2, 2, NULL, NULL,    8,  5),
  (3, 3, NULL, NULL,   17, 10),
  (4, 4, NULL, NULL,   13, 10),
  (5, 5, NULL, NULL,    5,  3),
  (6, 6, NULL, NULL,    4,  3),
  (7, 7, NULL, NULL,   26, 10),
  (8, 8, NULL, NULL,    2,  5),
  (9, 1, NULL, 'Azul',  4,  2),
  (10, 9, NULL, NULL,   10,  5),
  (11, 10, NULL, NULL,  18, 10),
  (12, 11, NULL, NULL,   5,  3),
  (13, 12, NULL, NULL,   8,  5),
  (14, 13, NULL, NULL,   6,  5),
  (15, 14, NULL, NULL,  25, 10),
  (16, 15, NULL, NULL,  25, 10);

INSERT INTO cliente (id_cliente, nombre, telefono, red_social) VALUES
  (1, 'Mariana López',  '5512345678', 'Instagram @mariana.lopez'),
  (2, 'Sofía Ramírez',  '5598765432', 'WhatsApp');

-- La contraseña NUNCA se guarda en texto claro: en el sistema real se guarda
-- solo su hash bcrypt. Aquí va un marcador; las contraseñas de demostración
-- de la página son lumen2026 (ana.reyes@lumen.mx), empleado2026
-- (empleado@lumen.mx) y cliente2026 (mariana.lopez@ejemplo.com).
-- En el sistema real, la cuenta de cliente también vive en esta tabla
-- (rol 'cliente'); en el prototipo vive solo en sessionStorage.
INSERT INTO usuario (id_usuario, nombre, correo, password_hash, rol, id_cliente) VALUES
  (1, 'Ana Patricia Reyes Molina', 'ana.reyes@lumen.mx',       'CAMBIAR_POR_HASH_BCRYPT', 'administradora', NULL),
  (2, 'Mariana López',             'mariana.lopez@ejemplo.com', 'CAMBIAR_POR_HASH_BCRYPT', 'cliente',        1),
  (3, 'Empleado',                  'empleado@lumen.mx',         'CAMBIAR_POR_HASH_BCRYPT', 'empleado',       NULL);

-- Las fechas de venta son las fechas de entrega del documento (ejemplo).
-- El pedido #4 (en producción) vence el 10/12/2026: fecha posterior a hoy
-- (07/12/2026), así que no queda vencido.
INSERT INTO venta (id_venta, id_cliente, id_usuario, tipo, estado, detalle_personalizacion, imagen_referencia_url, fecha_entrega, anticipo, total, pagado, metodo_pago, fecha) VALUES
  (1, 1, 1, 'personalizado', 'entregado',     'Personalización en la agenda, según la solicitud de la clienta.', NULL,                    '2026-11-20', 100.00, 513.00, TRUE,  NULL, '2026-11-20 10:00:00'),
  (2, 2, 1, 'normal',        'entregado',     NULL,                                                            NULL,                    '2026-11-21',   0.00, 349.00, TRUE,  NULL, '2026-11-21 10:00:00'),
  (3, 1, 1, 'normal',        'entregado',     NULL,                                                            NULL,                    '2026-11-22',   0.00, 125.00, TRUE,  NULL, '2026-11-22 10:00:00'),
  (4, 2, 1, 'personalizado', 'en_produccion', 'nombre ''Sofía'' en portada, flores rosas',                    'agenda_floral_sofia.jpg', '2026-12-10', 120.00, 259.00, FALSE, NULL, '2026-11-23 10:00:00');

INSERT INTO detalle_venta (id_detalle, id_venta, id_variante, cantidad, precio_unitario) VALUES
  (1, 1, 1, 2, 189.00),
  (2, 1, 3, 3,  45.00),
  (3, 2, 5, 1, 249.00),
  (4, 2, 7, 4,  25.00),
  (5, 3, 8, 1,  35.00),
  (6, 3, 4, 2,  45.00),
  (7, 4, 2, 1, 169.00),
  (8, 4, 3, 2,  45.00);

-- Salidas de inventario de los pedidos entregados (#1 a #3).
INSERT INTO movimiento_inventario (id_movimiento, id_variante, id_usuario, tipo, cantidad, motivo, fecha) VALUES
  (1, 1, 1, 'salida', 2, 'Pedido #1 entregado', '2026-11-20 10:00:00'),
  (2, 3, 1, 'salida', 3, 'Pedido #1 entregado', '2026-11-20 10:00:00'),
  (3, 5, 1, 'salida', 1, 'Pedido #2 entregado', '2026-11-21 10:00:00'),
  (4, 7, 1, 'salida', 4, 'Pedido #2 entregado', '2026-11-21 10:00:00'),
  (5, 8, 1, 'salida', 1, 'Pedido #3 entregado', '2026-11-22 10:00:00'),
  (6, 4, 1, 'salida', 2, 'Pedido #3 entregado', '2026-11-22 10:00:00');

INSERT INTO aceptacion_terminos (id, id_usuario, fecha) VALUES
  (1, 1, '2026-12-07 10:00:00'),
  (2, 2, '2026-12-07 10:00:00');

-- ----------------------------------------------------------------------------
-- Comprobación (RF04): la alerta de stock mínimo debe dispararse para el
-- Washi tape flores (stock 2, mínimo 5). Ventas entregadas: $987, 13 unidades.
-- ----------------------------------------------------------------------------
SELECT p.sku, p.nombre, v.stock_actual, v.stock_minimo
  FROM producto p JOIN variante_producto v ON v.id_producto = p.id_producto
  WHERE v.stock_actual <= v.stock_minimo;

SELECT COUNT(*) AS ventas_entregadas, SUM(total) AS ingresos, '13 unidades' AS unidades
  FROM venta WHERE estado = 'entregado';
