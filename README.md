# 📚 Librería Casa de Papel — Sucursal Digital

Sistema web completo para librería con tienda pública y backoffice administrativo.

## 🛠️ Stack

- **Frontend:** React + Vite
- **Base de datos / API:** Supabase
- **Estilos:** CSS vanilla con variables
- **Routing:** React Router DOM
- **Hosting:** Netlify

---

## ⚡ Inicio rápido

### 1. Clonar e instalar
```bash
git clone https://github.com/TU_USUARIO/tienda-digital.git
cd tienda-digital
npm install
```

### 2. Configurar Supabase

1. Ir a [supabase.com](https://supabase.com) → Crear proyecto nuevo
2. En el panel ir a **SQL Editor** → pegar y ejecutar `supabase_script.sql`
3. En **Project Settings → API** copiar:
   - `Project URL`
   - `anon public key`

### 3. Configurar variables de entorno
```bash
# Editar el archivo .env con tus datos reales:
VITE_SUPABASE_URL=https://XXXX.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJ...
```

### 4. Correr en desarrollo
```bash
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173)

---

## 🔗 URLs del sistema

| URL | Descripción |
|-----|-------------|
| `/` | Tienda pública |
| `/confirmacion/:id` | Confirmación de pedido |
| `/admin/login` | Login del backoffice |
| `/admin` | Dashboard |
| `/admin/categorias` | Gestión de categorías |
| `/admin/subcategorias` | Gestión de subcategorías |
| `/admin/productos` | Gestión de productos |
| `/admin/pedidos` | Gestión de pedidos |

## 🔑 Credenciales admin

```
Usuario: admin
Clave:   123456
```

---

## 📁 Estructura del proyecto

```
src/
  components/
    AdminSidebar.jsx      # Navegación del backoffice
    CarritoSidebar.jsx    # Drawer del carrito
    CheckoutModal.jsx     # Modal de finalización de pedido
    Navbar.jsx            # Barra de navegación pública
    ProductoCard.jsx      # Card de producto
  context/
    AuthContext.jsx       # Autenticación del admin
    CarritoContext.jsx    # Estado del carrito (localStorage)
  pages/
    tienda/
      Home.jsx            # Página principal con catálogo
      ConfirmacionPedido.jsx  # Pantalla de éxito
    admin/
      Login.jsx           # Login admin
      Dashboard.jsx       # Panel con estadísticas
      AdminCategorias.jsx # CRUD categorías
      AdminSubcategorias.jsx # CRUD subcategorías
      AdminProductos.jsx  # CRUD productos
      AdminPedidos.jsx    # Lista de pedidos
      AdminDetallePedido.jsx # Detalle + cambio de estado
  services/
    supabaseClient.js     # Inicialización Supabase
    categoriasService.js  # CRUD categorías
    subcategoriasService.js # CRUD subcategorías
    productosService.js   # CRUD productos
    clientesService.js    # Upsert cliente
    pedidosService.js     # Pedidos + dashboard
  styles/
    variables.css         # Design tokens
  index.css               # Estilos globales
```

---

## 🗄️ Modelo de base de datos

```
categorias
  └── subcategorias (FK: id_categoria)
        └── productos (FK: id_categoria, id_subcategoria)

clientes
  └── pedidos (FK: id_cliente)
        └── pedido_detalle (FK: id_pedido, id_producto)

usuarios_admin
```

---

## 🚀 Subir a GitHub

```bash
# Inicializar repo (si no existe)
git init
git add .
git commit -m "feat: Librería Casa de Papel - versión inicial"

# Conectar con GitHub
git remote add origin https://github.com/TU_USUARIO/tienda-digital.git
git branch -M main
git push -u origin main
```

---

## 🌐 Publicar en Netlify

### Opción A: Drag & Drop
1. Ejecutar `npm run build`
2. Ir a [netlify.com](https://netlify.com) → Drag & drop la carpeta `dist/`

### Opción B: Conectar GitHub (recomendado)
1. En Netlify → **New site from Git**
2. Seleccionar el repositorio
3. Configurar:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. En **Site settings → Environment variables** agregar:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Hacer Deploy

> El archivo `netlify.toml` ya está configurado para el ruteo SPA.

---

## ✅ Criterios QA cubiertos

- [x] Carrito vacío bloquea checkout
- [x] Nombre y teléfono son obligatorios
- [x] Dirección obligatoria si elige "Envío a domicilio"
- [x] Imagen por defecto si el producto no tiene foto
- [x] Categorías/productos inactivos no se muestran en la tienda
- [x] Total del carrito coincide con el detalle guardado
- [x] Número de ticket único (CDP-YYMMDD-XXXX)
- [x] Carrito persiste en localStorage
- [x] Carrito se limpia al confirmar el pedido
- [x] Detalle histórico con título y precio guardados (no elimina al borrar producto)
- [x] Diseño mobile-first responsive

---

## 📱 Flujo de pedido

1. Cliente navega categorías y productos
2. Agrega productos al carrito
3. Completa datos personales
4. Elige forma de entrega y pago
5. Confirma pedido → se genera ticket `CDP-YYMMDD-XXXX`
6. Pantalla de confirmación con opción de enviar por WhatsApp
7. El pedido aparece en el backoffice como **Pendiente**
