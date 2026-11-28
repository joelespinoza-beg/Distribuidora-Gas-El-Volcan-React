# Distribuidora Gas El Volcán - Frontend React

Proyecto académico desarrollado para el caso semestral de **DSY1104 · Desarrollo Full Stack II**.

## Integrantes

- Benjamin Gutierrez
- Nicolas Ibañez
- Joel Espinoza

## Descripción

Aplicación web para la Distribuidora de Gas El Volcán, ubicada en Chillán. Permite consultar productos, gestionar el carrito, crear pedidos, hacer seguimiento y administrar usuarios, productos, pedidos y entregas según el rol del usuario.

## Tecnologías

- React 19
- Vite 8
- React Router DOM 7
- Bootstrap 5 y React Bootstrap
- Axios
- JavaScript ES Modules
- Vitest
- Testing Library y Jest DOM
- Oxc/Oxlint

## Requisitos

- Node.js y npm
- Backend disponible con API REST
- Archivo `.env` configurado con la URL del backend

## Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

Por defecto, el cliente Axios utiliza:

```text
http://localhost:3000/api/v1
```

Si el backend está alojado en otro servidor, cambia `.env`:

```env
VITE_API_BASE_URL=http://TU-IP-O-DOMINIO:3000/api/v1
```

La configuración debe reiniciar el servidor de Vite después de modificarse.

## Comandos disponibles

```bash
npm run dev       # Iniciar servidor de desarrollo
npm run build     # Generar versión de producción
npm run preview   # Probar la versión compilada
npm run test      # Ejecutar pruebas en modo interactivo
npm run test:run  # Ejecutar todas las pruebas una vez
npm run test:cov  # Generar reporte de cobertura
npm run lint      # Ejecutar el analizador Oxc/Oxlint
```

## Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── atoms/
│   │   ├── Boton.jsx
│   │   ├── ContadorCantidad.jsx
│   │   ├── Precio.jsx
│   │   ├── RutaProtegida.jsx
│   │   └── Selector.jsx
│   ├── molecules/
│   │   ├── CampoFormulario.jsx
│   │   ├── CampoSelector.jsx
│   │   ├── FilaPedido.jsx
│   │   ├── ItemPedido.jsx
│   │   └── SelectorTipoClient.jsx
│   ├── organisms/
│   │   ├── CatalogoGas.jsx
│   │   ├── Footer.jsx
│   │   ├── Formularios.jsx
│   │   ├── ListaPedidosDelDia.jsx
│   │   ├── Navbar.jsx
│   │   ├── TablaProductos.jsx
│   │   └── SeguimientoPedido.jsx
│   └── templates/
│       ├── PlantillaAdmin.jsx
│       └── PlantillaPublica.jsx
├── context/
│   ├── AutenticacionContext.jsx
│   ├── CarritoContext.jsx
│   ├── PedidosContext.jsx
│   └── ProductosContext.jsx
├── data/
│   ├── articulosBlog.js
│   ├── cilindros.js
│   ├── productos.js
│   └── repartidores.js
├── hooks/
│   ├── useAutenticacion.js
│   └── useTituloPagina.js
├── pages/
│   ├── AdminProductos.jsx
│   ├── AdminUsuarios.jsx
│   ├── Blog.jsx
│   ├── Carrito.jsx
│   ├── Catalogo.jsx
│   ├── Categorias.jsx
│   ├── Checkout.jsx
│   ├── Inicio.jsx
│   ├── Login.jsx
│   ├── NoEncontrada.jsx
│   ├── Nosotros.jsx
│   ├── NuevoPedido.jsx
│   ├── Ofertas.jsx
│   ├── Operadora.jsx
│   ├── PedidoConfirmadoONoRealizado.jsx
│   ├── Producto.jsx
│   ├── Registro.jsx
│   ├── Repartidor.jsx
│   └── SeguimientoPedido.jsx
├── services/
│   ├── api.js
│   ├── carritoService.js
│   ├── pedidoService.js
│   ├── productoService.js
│   └── usuarioService.js
├── utils/
│   ├── precios.js
│   └── validaciones.js
├── App.jsx
├── index.css
├── main.jsx
└── setupTests.js
```

Las pruebas unitarias utilizan los nombres `*.test.js` y `*.test.jsx` y se encuentran junto a los archivos que prueban.

## Direcciones y repositorios para la presentación EP3

| Recurso | Dirección |
|---|---|
| Frontend desplegado | [http://3.232.53.196/](http://3.232.53.196/) |
| Inicio de sesión | [http://3.232.53.196/login](http://3.232.53.196/login) |
| API REST (base) | [http://3.227.14.44:3000/api/v1](http://3.227.14.44:3000/api/v1) |
| Salud de la API | [http://3.227.14.44:3000/api/v1/health](http://3.227.14.44:3000/api/v1/health) |
| Login de la API | `POST http://3.227.14.44:3000/api/v1/auth/login` |
| Swagger UI | [http://3.227.14.44:3000/api-docs](http://3.227.14.44:3000/api-docs) |
| Swagger: crear usuario | [POST `/api/v1/usuarios`](http://3.227.14.44:3000/api-docs/#/Usuarios/post_api_v1_usuarios) |
| OpenAPI JSON | [http://3.227.14.44:3000/api-docs.json](http://3.227.14.44:3000/api-docs.json) |
| Repositorio frontend | [Distribuidora-Gas-El-Volcan-React](https://github.com/joelespinoza-beg/Distribuidora-Gas-El-Volcan-React) |
| Repositorio backend | [Distribuidora-gas-el-volcan-backend](https://github.com/joelespinoza-beg/Distribuidora-gas-el-volcan-backend) |
| ERS compartido | [Carpeta ERS en Google Drive](https://drive.google.com/drive/folders/1gQgQNAdRC82WPKbCPvOgrOTeHvAdklCW?usp=drive_link) |

Las IP públicas pueden cambiar. Confírmenlas y prueben los enlaces desde otro equipo antes del turno. Para la presentación, dejen el frontend y el backend ejecutándose, preparen cuentas de prueba para los roles que mostrarán y no guarden sus contraseñas ni tokens en este repositorio.

### Endpoints de autenticación y usuarios para la demostración

| Método | Ruta | Acceso |
|---|---|---|
| `POST` | `/api/v1/auth/login` | Público; devuelve el JWT |
| `POST` | `/api/v1/auth/register` | Registro público |
| `GET` | `/api/v1/auth/me` | JWT |
| `GET`, `POST` | `/api/v1/usuarios` | JWT; solo `ADMIN` |
| `GET` | `/api/v1/usuarios/roles` | JWT; solo `ADMIN` |
| `GET` | `/api/v1/usuarios/{id}` | JWT; `ADMIN` o titular |
| `PUT`, `PATCH` | `/api/v1/usuarios/{id}` | JWT; `ADMIN` o titular, sin cambiar el rol |
| `DELETE` | `/api/v1/usuarios/{id}` | JWT; solo `ADMIN`, desactiva la cuenta |
| `PATCH` | `/api/v1/usuarios/{id}/rol` | JWT; solo `ADMIN` |
| `GET`, `PATCH` | `/api/v1/clientes/me` | JWT; perfil propio del cliente |

Los esquemas de entrada, parámetros y respuestas HTTP completos están en Swagger. Las operaciones protegidas requieren el token en `Authorization: Bearer <token>`.

### Preparación de la demostración

- Abrir directamente el frontend y Swagger; no depender de entrar a la consola de AWS durante la exposición.
- Demostrar inicio de sesión con JWT, persistencia al recargar y acceso permitido/denegado según sesión y rol.
- Mostrar el CRUD de usuarios en el frontend y relacionar una operación con su endpoint y persistencia.
- En Swagger, recorrer el login y las operaciones de usuarios; explicar método, ruta, campos, permisos y respuestas, y probar una operación protegida con un token de prueba.

### Entrega en el AVA

- Publicar los dos enlaces de repositorio anteriores y entregar un ZIP de cada proyecto sin `node_modules`, `dist` ni otras carpetas generadas de compilación.
- Adjuntar el ERS terminado, el manual de usuario con capturas por rol, la documentación de la API y el documento de integración con modelo de datos, endpoints y evidencia/resultados de pruebas.

## Rutas públicas

| Ruta | Vista |
|---|---|
| `/` | Página de inicio |
| `/catalogo` | Catálogo de productos |
| `/categorias` | Categorías |
| `/ofertas` | Ofertas |
| `/producto/:id` | Detalle de producto |
| `/nosotros` | Información de la distribuidora |
| `/blog` | Blog |
| `/login` | Inicio de sesión |
| `/registro` | Creación de cuenta |
| `/carrito` | Carrito de compras |
| `/checkout` | Confirmación del pedido |
| `/pedido/nuevo` | Formulario de solicitud |
| `/pedido/resultado/:id` | Resultado del pedido |
| `/seguimiento` | Buscar o seguir un pedido |
| `/seguimiento/:id` | Detalle de seguimiento |

## Rutas protegidas por rol

| Ruta | Roles permitidos | Vista |
|---|---|---|
| `/perfil` | Todos los usuarios autenticados | Perfil y datos del cliente |
| `/operadora` | `OPERADORA`, `ADMIN` | Gestión de pedidos |
| `/repartidor` | `REPARTIDOR`, `ADMIN` | Entregas asignadas |
| `/admin/productos` | `ADMIN` | CRUD de productos |
| `/admin/usuarios` | `ADMIN` | Gestión de usuarios |

Las rutas protegidas usan `RutaProtegida`. Si no existe una sesión válida, redirigen al inicio de sesión. Si el rol no está autorizado, muestran acceso denegado.

## Conexión con el backend

La instancia central de Axios está definida en `src/services/api.js`.

Características:

- URL configurable mediante `VITE_API_BASE_URL`.
- Timeout configurado de 10 segundos.
- Agregado automático del JWT Bearer desde `localStorage`.
- Normalización de errores devueltos por la API.

Los servicios del frontend consumen estos grupos de endpoints:

| Servicio | Endpoints principales |
|---|---|
| Autenticación | `/auth/register`, `/auth/login`, `/auth/me` |
| Usuarios | `/usuarios` |
| Productos | `/productos` |
| Pedidos | `/pedidos` |

El backend debe habilitar CORS para el origen de Vite, normalmente `http://localhost:5173`, y el puerto configurado por el servidor backend.

## Autenticación

- El token de acceso se guarda en `localStorage` con la clave `gas-el-volcan-access-token`.
- Axios agrega el token como `Authorization: Bearer <token>` a las solicitudes protegidas.
- `AutenticacionContext` restaura la sesión consultando el perfil al recargar la página.
- `RutaProtegida` controla el acceso según usuario autenticado y rol.

## Pruebas

Las pruebas cubren componentes, contextos, páginas, servicios y utilidades:

```bash
npm run test:run
npm run test:cov
```

## Material complementario

- [ERS versión 1 (Google Drive)](https://drive.google.com/drive/folders/1gQgQNAdRC82WPKbCPvOgrOTeHvAdklCW?usp=drive_link)
