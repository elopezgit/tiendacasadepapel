-- ============================================================
-- LIBRERÍA CASA DE PAPEL - Script SQL para Supabase
-- Ejecutar completo en Supabase SQL Editor
-- ============================================================

-- ===================== TABLAS =====================

-- 1. Categorías
CREATE TABLE IF NOT EXISTS categorias (
  id_categoria  BIGSERIAL PRIMARY KEY,
  nombre        TEXT NOT NULL,
  descripcion   TEXT,
  estado        BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Subcategorías
CREATE TABLE IF NOT EXISTS subcategorias (
  id_subcategoria BIGSERIAL PRIMARY KEY,
  id_categoria    BIGINT REFERENCES categorias(id_categoria) ON DELETE CASCADE,
  nombre          TEXT NOT NULL,
  descripcion     TEXT,
  estado          BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Productos
CREATE TABLE IF NOT EXISTS productos (
  id_producto       BIGSERIAL PRIMARY KEY,
  id_categoria      BIGINT REFERENCES categorias(id_categoria) ON DELETE SET NULL,
  id_subcategoria   BIGINT REFERENCES subcategorias(id_subcategoria) ON DELETE SET NULL,
  titulo            TEXT NOT NULL,
  descripcion       TEXT,
  precio            NUMERIC(10,2) NOT NULL DEFAULT 0,
  stock             INTEGER,
  foto_url          TEXT,
  destacado         BOOLEAN NOT NULL DEFAULT false,
  estado            BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Clientes
CREATE TABLE IF NOT EXISTS clientes (
  id_cliente      BIGSERIAL PRIMARY KEY,
  nombre_apellido TEXT NOT NULL,
  telefono        TEXT NOT NULL,
  email           TEXT,
  direccion       TEXT,
  fecha_creacion  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Pedidos
CREATE TABLE IF NOT EXISTS pedidos (
  id_pedido             BIGSERIAL PRIMARY KEY,
  numero_ticket         TEXT NOT NULL UNIQUE,
  id_cliente            BIGINT REFERENCES clientes(id_cliente) ON DELETE SET NULL,
  fecha_pedido          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  forma_entrega         TEXT NOT NULL DEFAULT 'Retiro en local',
  forma_pago            TEXT NOT NULL DEFAULT 'Efectivo',
  direccion_entrega     TEXT,
  observaciones_cliente TEXT,
  observaciones_internas TEXT,
  subtotal              NUMERIC(10,2) NOT NULL DEFAULT 0,
  total                 NUMERIC(10,2) NOT NULL DEFAULT 0,
  estado_pedido         TEXT NOT NULL DEFAULT 'Pendiente',
  fecha_actualizacion   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT estado_pedido_check CHECK (estado_pedido IN ('Pendiente','En preparación','Enviado','Finalizado','Cancelado'))
);

-- 6. Detalle de pedido
CREATE TABLE IF NOT EXISTS pedido_detalle (
  id_pedido_detalle BIGSERIAL PRIMARY KEY,
  id_pedido         BIGINT REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
  id_producto       BIGINT REFERENCES productos(id_producto) ON DELETE SET NULL,
  titulo_producto   TEXT NOT NULL,
  precio_unitario   NUMERIC(10,2) NOT NULL,
  cantidad          INTEGER NOT NULL DEFAULT 1,
  subtotal          NUMERIC(10,2) NOT NULL
);

-- 7. Usuarios admin
CREATE TABLE IF NOT EXISTS usuarios_admin (
  id_usuario     BIGSERIAL PRIMARY KEY,
  usuario        TEXT NOT NULL UNIQUE,
  clave          TEXT NOT NULL,
  nombre         TEXT,
  estado         BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===================== RLS: deshabilitar para desarrollo =====================
-- Nota: En producción configurar políticas apropiadas
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE subcategorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedido_detalle ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuarios_admin ENABLE ROW LEVEL SECURITY;

-- Políticas de acceso público (anon) para lectura
CREATE POLICY "Lectura pública categorias" ON categorias FOR SELECT USING (true);
CREATE POLICY "Lectura pública subcategorias" ON subcategorias FOR SELECT USING (true);
CREATE POLICY "Lectura pública productos" ON productos FOR SELECT USING (true);
CREATE POLICY "Insertar clientes" ON clientes FOR INSERT WITH CHECK (true);
CREATE POLICY "Actualizar clientes" ON clientes FOR UPDATE USING (true);
CREATE POLICY "Leer clientes" ON clientes FOR SELECT USING (true);
CREATE POLICY "Insertar pedidos" ON pedidos FOR INSERT WITH CHECK (true);
CREATE POLICY "Leer pedidos" ON pedidos FOR SELECT USING (true);
CREATE POLICY "Actualizar pedidos" ON pedidos FOR UPDATE USING (true);
CREATE POLICY "Insertar detalle" ON pedido_detalle FOR INSERT WITH CHECK (true);
CREATE POLICY "Leer detalle" ON pedido_detalle FOR SELECT USING (true);

-- Políticas admin (acceso total desde anon key - simplificado para MVP)
CREATE POLICY "Admin categorias all" ON categorias FOR ALL USING (true);
CREATE POLICY "Admin subcategorias all" ON subcategorias FOR ALL USING (true);
CREATE POLICY "Admin productos all" ON productos FOR ALL USING (true);

-- ===================== USUARIO ADMIN =====================
INSERT INTO usuarios_admin (usuario, clave, nombre, estado)
VALUES ('admin', '123456', 'Administrador', true)
ON CONFLICT (usuario) DO NOTHING;

-- ===================== CATEGORÍAS INICIALES =====================
INSERT INTO categorias (nombre, descripcion, estado) VALUES
  ('Librería escolar', 'Todo para el colegio', true),
  ('Papelería', 'Resmas, sobres, cartulinas y más', true),
  ('Arte y dibujo', 'Materiales para artistas', true),
  ('Oficina', 'Organización y escritorio', true),
  ('Tecnología', 'Accesorios tecnológicos', true),
  ('Regalería', 'Regalos y artículos especiales', true),
  ('Mochilas y cartucheras', 'Accesorios escolares', true),
  ('Libros', 'Literatura, educación y más', true)
ON CONFLICT DO NOTHING;

-- ===================== SUBCATEGORÍAS INICIALES =====================
-- Librería escolar (id: 1)
INSERT INTO subcategorias (id_categoria, nombre, estado)
SELECT id_categoria, sub, true FROM categorias, (VALUES
  ('Cuadernos'),('Carpetas'),('Hojas'),('Útiles escolares'),('Lapiceras y lápices')
) AS t(sub) WHERE nombre = 'Librería escolar';

-- Papelería (id: 2)
INSERT INTO subcategorias (id_categoria, nombre, estado)
SELECT id_categoria, sub, true FROM categorias, (VALUES
  ('Resmas'),('Sobres'),('Folios'),('Cartulinas'),('Afiches')
) AS t(sub) WHERE nombre = 'Papelería';

-- Arte y dibujo (id: 3)
INSERT INTO subcategorias (id_categoria, nombre, estado)
SELECT id_categoria, sub, true FROM categorias, (VALUES
  ('Acrílicos'),('Pinceles'),('Lápices de colores'),('Marcadores'),('Blocks de dibujo')
) AS t(sub) WHERE nombre = 'Arte y dibujo';

-- Oficina (id: 4)
INSERT INTO subcategorias (id_categoria, nombre, estado)
SELECT id_categoria, sub, true FROM categorias, (VALUES
  ('Biblioratos'),('Clips'),('Abrochadoras'),('Carpetas colgantes'),('Notas adhesivas')
) AS t(sub) WHERE nombre = 'Oficina';

-- Tecnología (id: 5)
INSERT INTO subcategorias (id_categoria, nombre, estado)
SELECT id_categoria, sub, true FROM categorias, (VALUES
  ('Pendrives'),('Auriculares'),('Cables'),('Calculadoras'),('Accesorios')
) AS t(sub) WHERE nombre = 'Tecnología';

-- Regalería (id: 6)
INSERT INTO subcategorias (id_categoria, nombre, estado)
SELECT id_categoria, sub, true FROM categorias, (VALUES
  ('Agendas'),('Tazas'),('Llaveros'),('Stickers'),('Tarjetas')
) AS t(sub) WHERE nombre = 'Regalería';

-- ===================== PRODUCTOS DE EJEMPLO =====================
INSERT INTO productos (id_categoria, id_subcategoria, titulo, descripcion, precio, stock, destacado, estado)
SELECT c.id_categoria, s.id_subcategoria, p.titulo, p.descripcion, p.precio, p.stock, p.destacado, true
FROM (VALUES
  ('Librería escolar', 'Cuadernos',       'Cuaderno A4 tapa dura 200 hojas',   'Cuaderno rayado, tapa dura plastificada, ideal para uso escolar y universitario.', 1850.00, 50, true),
  ('Librería escolar', 'Cuadernos',       'Cuaderno espiral A5 100 hojas',      'Cuaderno con espiral lateral, hojas rayadas de 90g.', 950.00, 80, false),
  ('Librería escolar', 'Lapiceras y lápices', 'Set lapiceras BIC x12',          'Pack de 12 lapiceras punta media en colores surtidos.', 1200.00, 30, true),
  ('Librería escolar', 'Lapiceras y lápices', 'Lápiz negro HB x6',              'Caja de 6 lápices grafito HB, ideales para dibujo técnico.', 650.00, 60, false),
  ('Librería escolar', 'Carpetas',        'Carpeta 3 anillos A4',               'Carpeta resistente con 3 anillos, lomo de 5cm, colores surtidos.', 2200.00, 25, false),
  ('Papelería',        'Resmas',          'Resma A4 75g 500 hojas',             'Papel blanco de alta calidad para impresora, 75g/m².', 3800.00, 40, true),
  ('Papelería',        'Cartulinas',      'Pack cartulinas de colores x10',     'Cartulinas de colores surtidos, tamaño A4, 180g.', 890.00, 70, false),
  ('Arte y dibujo',    'Lápices de colores', 'Lápices de colores x24 Faber',   'Set de 24 lápices de colores premium, mina suave y brillante.', 2800.00, 20, true),
  ('Arte y dibujo',    'Marcadores',      'Marcadores Sharpie x12 colores',     'Set de 12 marcadores permanentes punta fina, colores intensos.', 3200.00, 15, true),
  ('Arte y dibujo',    'Acrílicos',       'Set acrílicos 12 colores 20ml',      'Pinturas acrílicas de alta pigmentación para lienzo y cartón.', 4500.00, 12, false),
  ('Oficina',          'Notas adhesivas', 'Post-it 3M x100 hojas',              'Notas adhesivas reutilizables, colores pastel, 76x76mm.', 750.00, 100, false),
  ('Oficina',          'Abrochadoras',    'Abrochadora metálica + 1000 broches','Abrochadora resistente con carga incluida, capacidad 20 hojas.', 1980.00, 18, true),
  ('Tecnología',       'Calculadoras',    'Calculadora científica Casio fx-82',  'Calculadora científica con 240 funciones, pantalla LCD de 2 líneas.', 5800.00, 10, true),
  ('Tecnología',       'Pendrives',       'Pendrive 32GB USB 3.0',              'Pendrive compacto de alta velocidad, compatible con PC y notebook.', 3500.00, 25, false),
  ('Regalería',        'Agendas',         'Agenda 2025 tapa dura A5',           'Agenda anual con semana a la vista, tapa dura y cinta marcapáginas.', 3200.00, 20, true)
) AS p(cat, subcat, titulo, descripcion, precio, stock, destacado)
JOIN categorias c ON c.nombre = p.cat
JOIN subcategorias s ON s.nombre = p.subcat AND s.id_categoria = c.id_categoria
ON CONFLICT DO NOTHING;
