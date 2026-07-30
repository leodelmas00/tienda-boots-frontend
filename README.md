# tienda-boots-frontend

## Resumen del proyecto

**TiendaBoots** es el frontend de una tienda online especializada en la venta de botas. La aplicación permite a los usuarios registrarse, iniciar sesión, explorar productos con filtros avanzados, gestionar un carrito de compras, finalizar pedidos y, en el caso de los administradores, gestionar productos y pedidos desde un panel de administración.

El frontend se comunica con un backend API (ubicado en `localhost:3001`) mediante peticiones HTTP REST. La autenticación se maneja mediante cookies JWT.

**Estructura del repositorio:** El proyecto se encuentra dentro de la carpeta `tiendaboots-front/` como una aplicación Vite + React independiente. Por lo tanto al momento de hacer `pnpm dev` es importante posicionarse dentro de esta. `cd tiendaboots-front`

## Arquitectura general

```
tiendaboots-frontend/
├── tiendaboots-front/          ← Aplicación React (Vite)
│   ├── src/
│   │   ├── main.jsx            ← Entry point, envuelve App en AuthProvider
│   │   ├── App.jsx             ← Router principal (BrowserRouter)
│   │   ├── context/            ← Context API (autenticación)
│   │   ├── services/           ← Capa de servicios HTTP (fetch)
│   │   ├── hooks/              ← Custom hooks (useProductos)
│   │   ├── components/         ← Componentes reutilizables (Navbar, Footer, Cards, Admin)
│   │   ├── pages/              ← Páginas/rutas de la aplicación
│   │   ├── styles/             ← Estilos globales (CSS custom properties)
│   │   └── assets/             ← Imágenes estáticas (logo, hero, placeholder)
│   ├── .env                    ← Variables de entorno (VITE_API_URL)
│   ├── vite.config.js          ← Configuración de Vite + proxy al backend
│   ├── eslint.config.js        ← Configuración ESLint
│   ├── package.json            ← Dependencias y scripts
│   └── index.html              ← HTML de entrada
```

## Base de datos, APIs

### API Backend

El frontend se comunica con un backend REST en `http://localhost:3001`. **No se incluye en este repositorio.**

#### Endpoints utilizados

| Método | Endpoint | Descripción | Auth |
|---|---|---|---|
| `POST` | `/api/login` | Iniciar sesión | No |
| `POST` | `/api/register` | Registrar usuario | No |
| `POST` | `/api/logout` | Cerrar sesión | Cookie JWT |
| `GET` | `/api/me` | Obtener usuario actual | Cookie JWT |
| `PUT` | `/api/profile` | Actualizar perfil (FormData) | Cookie JWT |
| `GET` | `/api/productos` | Listar productos (con filtros) | Cookie JWT |
| `GET` | `/api/productos/:id` | Obtener producto por ID | Cookie JWT |
| `POST` | `/api/productos` | Crear producto (admin) | Cookie JWT |
| `PUT` | `/api/productos/:id` | Actualizar producto (admin) | Cookie JWT |
| `DELETE` | `/api/productos/:id` | Eliminar producto (admin) | Cookie JWT |
| `POST` | `/api/pedidos` | Crear pedido | Cookie JWT |
| `GET` | `/api/pedidos` | Obtener pedidos del usuario | Cookie JWT |
| `GET` | `/api/pedidos/admin` | Obtener todos los pedidos (admin) | Cookie JWT |
| `PUT` | `/api/pedidos/:id/estado` | Actualizar estado de pedido (admin) | Cookie JWT |


## Notas
- Proyecto hecho con React 19 + Vite
- Usa React Router DOM para navegación
- Estilos con Bootstrap + CSS personalizado
- Requiere Node.js instalado
- El backend de este proyecto esta aqui: https://github.com/leodelmas00/tienda-boots-api

## Instrucciones para instalar y ejecutar

### Prerrequisitos

- Node.js >= 18 (recomendado: LTS)
- pnpm
- Backend API corriendo en `http://localhost:3001` (repositorio separado)

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd tienda-boots-frontend

# Navegar a la carpeta del frontend
cd tiendaboots-front

# Instalar dependencias
pnpm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173` (puerto por defecto de Vite).
