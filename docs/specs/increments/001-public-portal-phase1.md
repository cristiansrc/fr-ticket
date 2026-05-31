# Increment 001: Public Portal Phase 1

**Status:** `validated-not-executed`
**Created:** 2026-05-27
**Parent:** Master Spec del workspace Ticket Blockchain Portal
**Impact:** Crea el frontend publico `fr-ticket` desde cero (greenfield dentro del workspace)

---

## 1. Objetivo

Crear el portal publico de venta de boletas (`fr-ticket`) que permita a los usuarios finales (rol CUSTOMER):
- Explorar el catalogo de eventos publicados
- Ver detalle de eventos con ubicaciones y precios
- Registrarse e iniciar sesion
- Comprar boletas mediante Mercado Pago
- Ver su perfil y editar datos
- Ver sus boletas compradas con QR dinamico

**Fuera de alcance (fase 2+):**
- PKCE directo contra Keycloak (se usa login via ms-ticket-user en fase 1)
- Busqueda avanzada de eventos
- Filtros por categoria en el catalogo
- Compartir boletas
- Historial de compras pasadas
- Notificaciones push/email

---

## 2. Arquitectura del Frontend

### 2.1 Stack Tecnologico

| Componente | Tecnologia | Version | Justificacion |
|------------|------------|---------|---------------|
| Framework | Next.js | 15.x (App Router) | SSR para SEO del catalogo, consistente con admin |
| UI Library | React | 19.x | Estable, ecosistema maduro |
| Lenguaje | TypeScript | 5.x | Type safety obligatorio |
| Estilos | Tailwind CSS | v4 | Consistente con admin, reemplaza Bootstrap 3 |
| Iconos | Font Awesome | 6.x (via CDN o npm) | Mismos iconos que los templates HTML |
| Fuente | Open Sans | Google Fonts | Misma fuente que los templates |
| HTTP Client | Axios | 1.x | Interceptors para auth, manejo de errores |
| Formularios | React Hook Form + Zod | Latest | Validacion tipada, consistente con admin |
| Estado global | React Context + useReducer | Built-in | Suficiente para auth y session |
| QR Generator | qrcode.react | Latest | Generar QR visual en frontend |
| Mercado Pago | @mercadopago/sdk-react | Latest | Tokenizacion de tarjetas |
| Imagenes | Next.js Image | Built-in | Optimizacion automatica |

### 2.2 Estrategia de Reutilizacion de Componentes

**Regla obligatoria:** Todo elemento visual que aparezca en **2 o mas pantallas** DEBE extraerse como componente reutilizable independiente. Ninguna pagina debe duplicar markup de otro componente.

#### Componentes Globales (se usan en TODAS las pantallas)

| Componente | Ruta del archivo | Donde se usa | Notas |
|------------|-----------------|--------------|-------|
| `Header` | `components/layout/Header.tsx` | **Todas las paginas** via `app/layout.tsx` | Contiene top-header + main-header + nav |
| `Footer` | `components/layout/Footer.tsx` | **Todas las paginas** via `app/layout.tsx` | Contiene top-footer + main-footer |
| `AuthNav` | `components/layout/AuthNav.tsx` | Dentro de `Header` | Muestra Sign In/Sign Up o menu usuario |

El `app/layout.tsx` envuelve TODAS las paginas con Header y Footer. Las paginas individuales solo renderizan su contenido especifico entre ambos.

```
┌─────────────────────────────────────┐
│           Header (global)           │  ← components/layout/Header.tsx
├─────────────────────────────────────┤
│                                     │
│     Contenido de la pagina          │  ← app/[ruta]/page.tsx
│     (cada pagina tiene el suyo)     │
│                                     │
├─────────────────────────────────────┤
│           Footer (global)           │  ← components/layout/Footer.tsx
└─────────────────────────────────────┘
```

#### Componentes Reutilizables por Dominio

| Componente | Ruta del archivo | Donde se reutiliza |
|------------|-----------------|-------------------|
| `EventCard` | `components/events/EventCard.tsx` | Home (lista), busquedas, recomendados |
| `EventHero` | `components/events/EventHero.tsx` | Detalle evento, checkout review |
| `EventGallery` | `components/events/EventGallery.tsx` | Detalle evento |
| `LocationSelector` | `components/events/LocationSelector.tsx` | Detalle evento, checkout |
| `EventSchedule` | `components/events/EventSchedule.tsx` | Home (seccion schedule) |
| `LoginForm` | `components/auth/LoginForm.tsx` | Pagina /login, modal en checkout |
| `RegisterForm` | `components/auth/RegisterForm.tsx` | Pagina /register |
| `OrderSummary` | `components/checkout/OrderSummary.tsx` | Checkout review, confirmacion |
| `PaymentForm` | `components/checkout/PaymentForm.tsx` | Checkout payment |
| `CheckoutSteps` | `components/checkout/CheckoutSteps.tsx` | Todo el flujo de checkout |
| `TicketCard` | `components/tickets/TicketCard.tsx` | Lista mis boletas |
| `TicketDetail` | `components/tickets/TicketDetail.tsx` | Detalle boleta, confirmacion |
| `QRDisplay` | `components/tickets/QRDisplay.tsx` | Detalle boleta, confirmacion |
| `ProfileForm` | `components/profile/ProfileForm.tsx` | Pagina /profile |

#### Componentes UI Base (atomicos, reutilizables en cualquier lugar)

| Componente | Ruta del archivo | Donde se reutiliza |
|------------|-----------------|-------------------|
| `Button` | `components/ui/Button.tsx` | TODOS los formularios y acciones |
| `Input` | `components/ui/Input.tsx` | TODOS los formularios |
| `Select` | `components/ui/Select.tsx` | Formularios con dropdowns |
| `Alert` | `components/ui/Alert.tsx` | Mensajes de error/exito en cualquier pagina |
| `Spinner` | `components/ui/Spinner.tsx` | Loading states en cualquier operacion async |
| `Badge` | `components/ui/Badge.tsx` | Estados (blockchain, status, etc.) |
| `Modal` | `components/ui/Modal.tsx` | Dialogos, confirmaciones |
| `Toast` | `components/ui/Toast.tsx` | Notificaciones temporales |

#### Reglas de Reutilizacion

1. **DRY estricto:** Si un bloque de JSX se repite en 2+ paginas → extraer a componente
2. **Props tipadas:** Todo componente recibe datos via props con interfaces TypeScript
3. **Sin logica de pagina:** Los componentes reutilizables NO hacen fetch de datos; reciben datos via props
4. **Los services/hooks son compartidos:** `services/*.ts` y `hooks/*.ts` se importan desde cualquier pagina o componente
5. **El layout.tsx es el punto unico:** Header y Footer se definen UNA sola vez en `app/layout.tsx`
6. **Las paginas son delgadas:** Cada `page.tsx` solo orquesta hooks + servicios + componentes

### 2.3 Arquitectura de Capas (Clean Patterns)

```
fr-ticket/
├── src/
│   ├── app/                    # Next.js App Router (rutas = pantallas)
│   │   ├── layout.tsx          # Layout raiz (Header + Footer globales)
│   │   ├── page.tsx            # Home / Catalogo
│   │   ├── events/
│   │   │   └── [id]/
│   │   │       ├── page.tsx    # Detalle evento + ubicaciones
│   │   │       └── loading.tsx
│   │   ├── login/
│   │   │   └── page.tsx        # Login
│   │   ├── register/
│   │   │   └── page.tsx        # Registro
│   │   ├── checkout/
│   │   │   ├── [orderId]/
│   │   │   │   └── page.tsx    # Review orden + pago
│   │   │   └── success/
│   │   │       └── page.tsx    # Confirmacion de compra
│   │   ├── profile/
│   │   │   └── page.tsx        # Perfil de usuario
│   │   ├── my-tickets/
│   │   │   ├── page.tsx        # Lista de boletas
│   │   │   └── [orderId]/
│   │   │       └── page.tsx    # Detalle boleta + QR
│   │   └── not-found.tsx       # 404
│   │
│   ├── components/             # Componentes de UI reutilizables
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Header con nav (reutiliza estilo top-header + main-header)
│   │   │   ├── Footer.tsx      # Footer (reutiliza estilo site-footer)
│   │   │   └── AuthNav.tsx     # Links Sign In/Sign Up o menu usuario
│   │   ├── events/
│   │   │   ├── EventCard.tsx   # Card de evento para catalogo
│   │   │   ├── EventHero.tsx   # Header de detalle evento
│   │   │   ├── EventGallery.tsx # Galeria de imagenes (flexslider)
│   │   │   ├── LocationSelector.tsx # Selector de ubicaciones
│   │   │   └── EventSchedule.tsx # Lista de eventos tipo schedule
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx   # Formulario login
│   │   │   └── RegisterForm.tsx # Formulario registro
│   │   ├── checkout/
│   │   │   ├── OrderSummary.tsx # Resumen de orden
│   │   │   ├── PaymentForm.tsx  # Formulario pago (Mercado Pago)
│   │   │   └── CheckoutSteps.tsx # Stepper de checkout
│   │   ├── tickets/
│   │   │   ├── TicketCard.tsx  # Card de boleta en lista
│   │   │   ├── TicketDetail.tsx # Detalle de boleta
│   │   │   └── QRDisplay.tsx   # Componente QR dinamico
│   │   ├── profile/
│   │   │   └── ProfileForm.tsx # Formulario editar perfil
│   │   └── ui/                 # Componentes atomicos reutilizables
│   │       ├── Button.tsx      # Botones con variantes (primary, secondary, danger)
│   │       ├── Input.tsx       # Inputs de texto, email, password
│   │       ├── Select.tsx      # Dropdowns
│   │       ├── Alert.tsx       # Mensajes de error/exito/info
│   │       ├── Spinner.tsx     # Loading states
│   │       ├── Badge.tsx       # Badges de estado
│   │       ├── Modal.tsx       # Dialogos modales
│   │       └── Toast.tsx       # Notificaciones temporales
│   │
│   ├── services/               # Capa de API (aislada de componentes)
│   │   ├── api-client.ts       # Configuracion Axios (baseURL, interceptors)
│   │   ├── auth.service.ts     # Login, register, logout
│   │   ├── events.service.ts   # Listar eventos, detalle
│   │   ├── purchase.service.ts # Checkout
│   │   ├── profile.service.ts  # GET/PUT /me
│   │   └── tickets.service.ts  # Mis boletas, QR
│   │
│   ├── hooks/                  # Custom hooks
│   │   ├── useAuth.ts          # Estado de autenticacion
│   │   ├── useEvents.ts        # Fetch eventos
│   │   ├── useTickets.ts       # Fetch boletas
│   │   └── useCheckout.ts      # Logica de checkout
│   │
│   ├── contexts/               # React Contexts
│   │   └── AuthContext.tsx     # Proveedor de auth global
│   │
│   ├── types/                  # TypeScript interfaces
│   │   ├── api.types.ts        # Tipos de request/response API
│   │   ├── event.types.ts      # Event, EventDetail, Location, EventStatus
│   │   ├── user.types.ts       # UserResponse, LoginRequest, etc.
│   │   ├── ticket.types.ts     # UserTicket, QRResponse
│   │   └── checkout.types.ts   # CheckoutRequest, CheckoutResponse
│   │
│   ├── utils/                  # Utilidades puras
│   │   ├── formatters.ts       # Fechas, monedas
│   │   ├── validators.ts       # Validaciones con Zod
│   │   └── constants.ts        # URLs, enums, config
│   │
│   └── styles/                 # Estilos globales
│       ├── globals.css         # Tailwind directives + custom CSS
│       └── myticket-theme.css  # Variables CSS que replican colores del template
│
├── public/                     # Assets estaticos
│   ├── images/                 # Logo, placeholders, iconos
│   └── fonts/                  # Fuentes locales si aplica
│
├── .env.local                  # Variables de entorno (no commitear)
├── .env.example                # Template de variables
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── Dockerfile
```

### 2.4 Patrones de Separation of Concerns

| Capa | Responsabilidad | Ejemplo |
|------|----------------|---------|
| **Components** | Solo presentacion y UI | `EventCard.tsx` recibe props, renderiza |
| **Hooks** | Logica de estado y efectos | `useAuth.ts` maneja login state |
| **Services** | Llamadas a API y transformaciones | `events.service.ts` llama al Gateway |
| **Types** | Interfaces TypeScript | `EventDetail`, `CheckoutRequest` |
| **Contexts** | Estado global compartido | `AuthContext` provee user/session |

---

## 3. Mapeo de Pantallas a Rutas y APIs

### 3.1 Rutas del Portal

| Ruta Next.js | Pantalla | Auth Requerida | API Gateway | HTML de Referencia |
|--------------|----------|----------------|-------------|-------------------|
| `/` | Home / Catalogo | No | `GET /v1/ms-ticket-management/events` | `homepage-1.html` |
| `/events/[id]` | Detalle Evento | No | `GET /v1/ms-ticket-management/events/{id}` | `event-single.html` |
| `/login` | Login | No (redirige a home si ya logueado) | `POST /v1/ms-ticket-user/auth/login` | Nueva (basada en estilos) |
| `/register` | Registro | No (redirige a home si ya logueado) | `POST /v1/ms-ticket-user/auth/register` | Nueva (basada en estilos) |
| `/checkout/[orderId]` | Review Orden + Pago | Si | `POST /v1/ms-ticket-management/purchase/checkout` | `order-review.html` + `payment-method.html` |
| `/checkout/success` | Confirmacion Compra | Si | N/A (pagina estatica post-compra) | `download-your-ticket.html` |
| `/profile` | Perfil Usuario | Si | `GET /v1/ms-ticket-user/me`, `PUT /v1/ms-ticket-user/me` | Nueva (basada en estilos) |
| `/my-tickets` | Mis Boletas | Si | `GET /v1/ms-ticket-management/users/tickets` | Nueva (basada en estilos) |
| `/my-tickets/[orderId]` | Detalle Boleta + QR | Si | `GET /v1/ms-ticket-management/tickets/qr/{orderId}` | Nueva (basada en estilos) |
| `/not-found` | 404 | No | N/A | `404.html` |

### 3.2 Flujo de Navegacion

```
[Home /] ──click evento──▶ [Detalle /events/:id]
                                │
                                │ click "Comprar Boletas"
                                ▼
                    ┌───────────────────────┐
                    │ ¿Usuario logueado?    │
                    └───────────┬───────────┘
                          No    │    Si
                    ┌───────────▼───────────┐
                    │                       │
                    ▼                       ▼
            [Login /login]          [Checkout /checkout/:orderId]
            [Register /register]    - Review orden
                    │               - Formulario pago (MP)
                    │ login exitoso │ - Confirmar
                    ▼               ▼
            [Detalle /events/:id]  [Success /checkout/success]
                    │                       │
                    └───────────────────────┘
                                          │
                                          ▼
                                  [Mis Boletas /my-tickets]
                                          │
                                          ▼
                                  [Detalle /my-tickets/:orderId]
                                          │
                                          ▼
                                  [QR Dinamico + Download]

[Header] ──click perfil──▶ [Perfil /profile]
[Header] ──click mis boletas──▶ [Mis Boletas /my-tickets]
```

---

## 4. Contratos de Integracion con Gateway

### 4.1 Configuracion del API Client

**Base URL:** `http://localhost:8180` (variable `NEXT_PUBLIC_API_URL`)

**Interceptors:**
- **Request:** Agregar header `Authorization: Bearer {access_token}` si existe token en session
- **Response:** Si `401`, limpiar session y redirigir a `/login`

**Timeout:** 15s para catalogo, 30s para checkout, 10s para auth

### 4.2 Endpoints Utilizados por el Portal

#### Auth (Publico)

| Metodo | Gateway Path | Servicio | Uso en Portal |
|--------|-------------|----------|---------------|
| `POST` | `/v1/ms-ticket-user/auth/login` | ms-ticket-user | Login form |
| `POST` | `/v1/ms-ticket-user/auth/register` | ms-ticket-user | Register form |

#### Auth (Requiere JWT)

| Metodo | Gateway Path | Servicio | Uso en Portal |
|--------|-------------|----------|---------------|
| `GET` | `/v1/ms-ticket-user/me` | ms-ticket-user | Cargar perfil en /profile |
| `PUT` | `/v1/ms-ticket-user/me` | ms-ticket-user | Actualizar perfil |

#### Catalogo (Publico)

| Metodo | Gateway Path | Servicio | Uso en Portal |
|--------|-------------|----------|---------------|
| `GET` | `/v1/ms-ticket-management/events` | ms-ticket-management | Home page |
| `GET` | `/v1/ms-ticket-management/events/{eventId}` | ms-ticket-management | Detalle evento |

#### Compra (Requiere JWT)

| Metodo | Gateway Path | Servicio | Uso en Portal |
|--------|-------------|----------|---------------|
| `POST` | `/v1/ms-ticket-management/purchase/checkout` | ms-ticket-management | Confirmar compra |

#### Boletas (Requiere JWT)

| Metodo | Gateway Path | Servicio | Uso en Portal |
|--------|-------------|----------|---------------|
| `GET` | `/v1/ms-ticket-management/users/tickets` | ms-ticket-management | Lista mis boletas |
| `GET` | `/v1/ms-ticket-management/tickets/qr/{orderId}` | ms-ticket-management | QR de boleta |

### 4.3 Tipos TypeScript Derivados de OpenAPI

```typescript
// === AUTH ===
interface LoginRequest {
  username: string;  // email
  password: string;
}

interface LoginResponse {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  token_type: string; // "Bearer"
}

interface UserRegistrationRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  document_type: 'CC' | 'CE' | 'PASSPORT' | 'NIT';
  document_number: string;
}

interface UserResponse {
  id: string; // UUID
  email: string;
  first_name: string;
  last_name: string;
  document_type: string;
  document_number: string;
  status: 'ACTIVE' | 'INACTIVE';
  roles: string[];
}

interface UpdateProfileRequest {
  first_name?: string;
  last_name?: string;
  current_password?: string;
  new_password?: string;
}

// === EVENTS ===
type EventStatus = 'DRAFT' | 'PUBLISHED' | 'CANCELLED';

interface ImageAsset {
  id: string;
  url: string;
  thumbnail_url: string;
}

interface Location {
  id: string;
  name: string;
  price: number;
  stock: number;
}

interface Event {
  id: string;
  name: string;
  venue_name: string;
  status: EventStatus;
  short_description: string;
  long_description: string;
  date: string; // ISO date-time
  main_image: ImageAsset;
  gallery_images: ImageAsset[];
}

interface EventDetail extends Event {
  locations: Location[];
}

// === PURCHASE ===
interface CheckoutRequest {
  event_id: string;
  location_id: string;
  mp_token: string; // Token de Mercado Pago
  payer_email: string;
}

interface CheckoutResponse {
  transaction_id: string; // UUID
  status: string; // "SUCCESS"
  nft_tx_hash: string;
}

// === TICKETS ===
interface UserTicket {
  ticket_id: string;
  order_id: string; // UUID
  event_name: string;
  venue_name: string;
  location_name: string;
  is_upcoming: boolean;
  event_date: string; // ISO date-time
  nft_token_id: string;
  blockchain_status: 'PENDING' | 'CONFIRMED' | 'FAILED';
}

interface QRResponse {
  order_id: string;
  qr_data: string;
  qr_base64: string;
}

// === ERROR ===
interface ApiErrorResponse {
  code: number;
  message: string;
  timestamp: string;
  details: string;
}
```

### 4.4 Utilidades de Negocio

```typescript
// Determinar si un evento ya paso basado en su fecha
function isEventPast(eventDate: string): boolean {
  return new Date(eventDate) < new Date();
}

// Determinar si una ubicacion esta disponible
function isLocationAvailable(location: Location): boolean {
  return location.stock > 0;
}

// Determinar si se puede comprar un evento
function canPurchaseEvent(event: EventDetail): boolean {
  return !isEventPast(event.date) && 
         event.status === 'PUBLISHED' &&
         event.locations.some(loc => loc.stock > 0);
}
```

**Nota:** La comparacion de fechas se hace en el frontend. El backend ya filtra por status PUBLISHED en `GET /events`, pero el frontend debe adicionalmente filtrar eventos pasados comparando `event.date` con la fecha actual.

---

## 5. Flujos de Usuario Detallados

### 5.1 Flujo: Explorar Catalogo (Publico)

```
1. Usuario navega a /
2. GET /v1/ms-ticket-management/events (sin auth)
3. Se muestran eventos con status PUBLISHED
4. Cada evento muestra: imagen principal, nombre, venue, fecha, short_description
5. Usuario hace click en un evento
6. Navega a /events/[id]
```

**Acceptance Criteria:**
- AC-1.1: La pagina home carga eventos con status PUBLISHED ordenados por fecha descendente
- AC-1.2: Se filtran automaticamente los eventos cuya fecha (`event.date`) es anterior a la fecha actual. Los eventos pasados NO se muestran en el catalogo ni en ninguna lista del portal
- AC-1.3: Cada card de evento muestra imagen, nombre, venue, fecha y boton "Get Ticket"
- AC-1.4: Si no hay eventos disponibles (todos pasados o no hay publicados), se muestra mensaje "No hay eventos disponibles"
- AC-1.5: El header muestra links "Sign In" / "Sign Up" si no hay session activa
- AC-1.6: El header muestra nombre de usuario y menu dropdown si hay session activa

### 5.2 Flujo: Ver Detalle de Evento (Publico)

```
1. Usuario navega a /events/[id]
2. GET /v1/ms-ticket-management/events/{id} (sin auth)
3. Se muestra: imagen principal, galeria, nombre, venue, fecha, descripcion larga
4. Se muestran ubicaciones disponibles con nombre, precio y stock
5. Usuario selecciona una ubicacion y cantidad de boletas
6. Click en "Comprar Boletas"
```

**Acceptance Criteria:**
- AC-2.1: Se muestra imagen principal con galeria de imagenes (carrusel)
- AC-2.2: Se muestra nombre del evento, venue, fecha y descripcion
- AC-2.3: Se listan ubicaciones con nombre, precio y stock disponible
- AC-2.4: **Evento pasado:** Si `event.date` es anterior a la fecha actual, se muestra un banner de aviso "Este evento ya se realizo" en la parte superior de la pagina. El boton "Comprar Boletas" se muestra deshabilitado con texto "Evento finalizado". Las ubicaciones se muestran en modo solo lectura (sin selector de cantidad)
- AC-2.5: **Stock agotado:** Las ubicaciones con `stock = 0` se muestran con etiqueta "Agotado", estan deshabilitadas para seleccion y no permiten elegir cantidad
- AC-2.6: Ubicaciones con stock > 0 son seleccionables. El usuario puede seleccionar cantidad de boletas (max = stock disponible)
- AC-2.7: Se calcula el precio total = precio_unitario * cantidad
- AC-2.8: Boton "Comprar Boletas" habilitado solo cuando: evento NO ha pasado + hay ubicacion con stock > 0 seleccionada + cantidad > 0
- AC-2.9: Si un usuario llega a un evento pasado desde un buscador (URL directa), ve el banner "Este evento ya se realizo" y no puede iniciar compra

### 5.3 Flujo: Login

```
1. Usuario navega a /login o intenta comprar sin session
2. Ingresa email y password
3. POST /v1/ms-ticket-user/auth/login
4. Si exito: guardar access_token, refresh_token, expires_in en session
5. Redirigir a la pagina que intento acceder (o / si vino directo)
6. Si error: mostrar mensaje de error
```

**Acceptance Criteria:**
- AC-3.1: Formulario con campos email y password
- AC-3.2: Validacion: email requerido y formato valido, password requerido
- AC-3.3: Si login exitoso, guardar token en cookie httpOnly o sessionStorage
- AC-3.4: Si login exitoso, redirigir a pagina anterior o /
- AC-3.5: Si credenciales invalidas (401), mostrar "Email o contraseña incorrectos"
- AC-3.6: Link "¿No tienes cuenta? Registrate" que lleva a /register
- AC-3.7: Si usuario ya logueado intenta acceder a /login, redirigir a /

### 5.4 Flujo: Registro

```
1. Usuario navega a /register
2. Completa formulario: email, password, confirmar password, nombre, apellido, tipo documento, numero documento
3. POST /v1/ms-ticket-user/auth/register
4. Si exito (201): redirigir a /login con mensaje "Registro exitoso, inicia sesion"
5. Si error (409): mostrar "El email ya esta registrado"
6. Si error (400): mostrar errores de validacion campo por campo
```

**Acceptance Criteria:**
- AC-4.1: Formulario con todos los campos requeridos por UserRegistrationRequest
- AC-4.2: Validacion: email formato valido, password minimo 8 caracteres, password = confirmar password
- AC-4.3: document_type es dropdown con opciones: CC, CE, PASSPORT, NIT
- AC-4.4: Si registro exitoso, redirigir a /login con mensaje de exito
- AC-4.5: Si email duplicado (409), mostrar error especifico
- AC-4.6: Link "¿Ya tienes cuenta? Inicia sesion" que lleva a /login

### 5.5 Flujo: Checkout (Compra)

```
1. Usuario en /events/[id] selecciona ubicacion y cantidad
   - Validacion frontend: evento NO ha pasado (event.date >= ahora)
   - Validacion frontend: ubicacion tiene stock > 0
2. Si no tiene session → redirigir a /login con return_url
3. Despues de login, volver a /events/[id] con seleccion preservada
4. Click "Comprar Boletas" → navegar a /checkout/[orderId]
   (orderId se genera temporalmente en el frontend como identificador de la seleccion)
5. Se muestra resumen de orden: evento, ubicacion, cantidad, precio total
6. Formulario de pago con Mercado Pago SDK:
   - Nombre en tarjeta
   - Numero de tarjeta
   - CVV
   - Mes/Año expiracion
   - Cuotas (si aplica)
7. MP SDK genera mp_token
8. POST /v1/ms-ticket-management/purchase/checkout con:
   { event_id, location_id, mp_token, payer_email }
9. Si exito (200): redirigir a /checkout/success
10. Si error (409 stock): mostrar "No hay stock disponible"
11. Si error (400): mostrar errores de validacion
```

**Acceptance Criteria:**
- AC-5.1: Pagina de checkout requiere autenticacion (redirect a /login si no hay session)
- AC-5.2: Se muestra resumen de orden con evento, ubicacion, cantidad y precio total
- AC-5.3: Formulario de pago integrado con Mercado Pago SDK
- AC-5.4: Validacion de campos de tarjeta antes de enviar
- AC-5.5: Spinner de carga mientras se procesa el checkout
- AC-5.6: Si checkout exitoso, redirigir a /checkout/success
- AC-5.7: Si stock insuficiente (409), mostrar error y volver a detalle evento
- AC-5.8: El payer_email se pre-llena con el email del usuario logueado
- AC-5.9: Boton "Cancelar" que vuelve al detalle del evento
- AC-5.10: Validacion de seguridad: si el evento ya paso al momento de enviar checkout, rechazar y mostrar "Este evento ya se realizo"
- AC-5.11: Validacion de seguridad: si la ubicacion seleccionada tiene stock = 0 al momento de enviar, rechazar y mostrar "Ubicacion agotada"

### 5.6 Flujo: Confirmacion de Compra

```
1. Usuario redirigido a /checkout/success despues de checkout exitoso
2. Se muestra mensaje de confirmacion con datos de la compra
3. Boton "Ver mis Boletas" que lleva a /my-tickets
4. Boton "Descargar Boleta" (si aplica)
```

**Acceptance Criteria:**
- AC-6.1: Se muestra mensaje "Compra exitosa" con nombre del evento
- AC-6.2: Se muestra resumen: evento, ubicacion, cantidad, transaction_id
- AC-6.3: Boton "Ver mis Boletas" navega a /my-tickets
- AC-6.4: Boton "Volver al inicio" navega a /

### 5.7 Flujo: Perfil de Usuario

```
1. Usuario navega a /profile (requiere auth)
2. GET /v1/ms-ticket-user/me para cargar datos actuales
3. Se muestran campos editables: first_name, last_name
4. Opcion para cambiar contraseña: current_password + new_password + confirmar
5. PUT /v1/ms-ticket-user/me con campos modificados
6. Si exito: mostrar mensaje "Perfil actualizado"
```

**Acceptance Criteria:**
- AC-7.1: Pagina requiere autenticacion
- AC-7.2: Se cargan datos actuales del usuario al entrar
- AC-7.3: Campos editables: first_name, last_name (solo lectura: email, documento)
- AC-7.4: Seccion para cambiar contraseña (opcional, requiere current_password)
- AC-7.5: Validacion: new_password minimo 8 caracteres, debe coincidir con confirmar
- AC-7.6: Si update exitoso, mostrar mensaje de confirmacion
- AC-7.7: Si current_password incorrecta, mostrar error

### 5.8 Flujo: Mis Boletas

```
1. Usuario navega a /my-tickets (requiere auth)
2. GET /v1/ms-ticket-management/users/tickets
3. Se listan boletas con: evento, venue, ubicacion, fecha, estado blockchain
4. Cada boleta tiene link a detalle /my-tickets/[orderId]
5. Filtro visual: boletas proximas vs pasadas (is_upcoming)
```

**Acceptance Criteria:**
- AC-8.1: Pagina requiere autenticacion
- AC-8.2: Se listan todas las boletas del usuario
- AC-8.3: Cada tarjeta muestra: nombre evento, venue, ubicacion, fecha, estado blockchain
- AC-8.4: Boletas de eventos futuros se muestran primero
- AC-8.5: Estado blockchain se muestra con badge: PENDING (amarillo), CONFIRMED (verde), FAILED (rojo)
- AC-8.6: Click en boleta navega a /my-tickets/[orderId]
- AC-8.7: Si no hay boletas, mostrar "No tienes boletas compradas"

### 5.9 Flujo: Detalle de Boleta + QR

```
1. Usuario navega a /my-tickets/[orderId] (requiere auth)
2. GET /v1/ms-ticket-management/tickets/qr/{orderId}
3. Se muestra detalle de la boleta: evento, venue, ubicacion, fecha
4. Se muestra QR dinamico (qr_base64 de la respuesta)
5. El QR se refresca cada 30 segundos (llamando de nuevo al endpoint)
6. Boton "Descargar QR" para guardar imagen
```

**Acceptance Criteria:**
- AC-9.1: Pagina requiere autenticacion
- AC-9.2: Se muestra detalle completo de la boleta
- AC-9.3: QR se genera desde qr_base64 de la respuesta API
- AC-9.4: QR se refresca automaticamente cada 30 segundos
- AC-9.5: Se muestra countdown visual para proximo refresh del QR
- AC-9.6: Boton "Descargar QR" guarda la imagen como PNG
- AC-9.7: Se muestra nft_token_id y blockchain_status

---

## 6. Estrategia de UI: HTML Templates → React + Tailwind

### 6.1 Principios de Migracion Visual

| Elemento del Template | Equivalente en React + Tailwind |
|-----------------------|--------------------------------|
| `container` (Bootstrap) | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` |
| `row` + `col-md-*` | CSS Grid o Flexbox con Tailwind |
| `btn`, `btn-primary` | Componente `Button` con variantes Tailwind |
| `form-control` | Componente `Input` con estilos Tailwind |
| `navbar`, `nav` | Componente `Header` con Tailwind |
| `card` | Componente `EventCard` con Tailwind |
| `table` | Tablas con Tailwind (`divide-y`, `border`) |
| Font Awesome icons | Mantener Font Awesome via npm `@fortawesome/react-fontawesome` |
| Google Fonts Open Sans | Mantener via `next/font/google` |
| Flexslider (jQuery) | Reemplazar con `embla-carousel-react` o componente custom |
| Bootstrap Select | Reemplazar con componente `Select` custom |

### 6.2 Paleta de Colores (extraida de los templates)

Los templates usan una paleta oscura con acentos. Se definiran variables CSS en `myticket-theme.css`:

```css
:root {
  --color-primary: #e74c3c;      /* Rojo/acento principal */
  --color-primary-dark: #c0392b;
  --color-dark: #1a1a2e;         /* Fondo oscuro header/footer */
  --color-dark-light: #16213e;
  --color-text: #333333;
  --color-text-light: #666666;
  --color-text-white: #ffffff;
  --color-bg-light: #f8f9fa;
  --color-border: #e0e0e0;
  --color-success: #27ae60;
  --color-warning: #f39c12;
  --color-error: #e74c3c;
}
```

### 6.3 Componentes Layout Clave

**Header (replica de `top-header` + `main-header`):**
- Top bar: telefono, email, links Sign In/Sign Up (o menu usuario si logueado)
- Main bar: logo, navegacion (Schedule, Concerts, Sports, etc.), carrito
- Header fijo al hacer scroll (`fixed top-0 z-50`)
- Menu hamburguesa en mobile

**Footer (replica de `site-footer`):**
- Top footer: logo + copyright
- Main footer: About, Support, Social links, Dashboard link
- Mismas columnas y estructura que el template

---

## 7. Auth y Session Management

### 7.1 Estrategia de Session (Fase 1)

| Aspecto | Decision |
|---------|----------|
| Token storage | `sessionStorage` (se pierde al cerrar tab, mas seguro que localStorage) |
| Token type | `access_token` del LoginResponse |
| Refresh | No se implementa refresh automatico en fase 1 (el token expira, usuario re-login) |
| Auth check | `useAuth` hook lee sessionStorage y valida existencia de token |
| Protected routes | Server component verifica token o client component redirige |
| Logout | Limpiar sessionStorage + redirigir a / |

### 7.2 AuthContext

```typescript
interface AuthContextType {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: UserRegistrationRequest) => Promise<void>;
  logout: () => void;
  updateProfile: (data: UpdateProfileRequest) => Promise<void>;
}
```

### 7.3 Protected Route Pattern

```typescript
// Middleware o wrapper que verifica auth
// Si no hay token → redirigir a /login con ?returnUrl=
// Si hay token → permitir acceso
```

---

## 8. Mercado Pago Integration

### 8.1 SDK Frontend

| Aspecto | Decision |
|---------|----------|
| Package | `@mercadopago/sdk-react` |
| Tokenizacion | `CardPayment` component o `initMercadoPago` + `createCardToken` |
| Public Key | `NEXT_PUBLIC_MP_PUBLIC_KEY` (variable de entorno) |
| Flujo | Usuario llena datos de tarjeta → SDK genera token → token se envia en checkout |

### 8.2 PaymentForm Component

- Campos: nombre en tarjeta, numero, CVV, mes, año, cuotas
- Validacion en tiempo real del SDK de MP
- Al enviar: generar `mp_token` y pasarlo al servicio de checkout

---

## 9. Variables de Entorno

```env
# .env.example
NEXT_PUBLIC_API_URL=http://localhost:8180
NEXT_PUBLIC_MP_PUBLIC_KEY=TEST-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

---

## 10. Docker Service (para docker-compose.yml)

Se agregara el siguiente servicio al `docker-compose.yml` del workspace:

```yaml
fr-ticket:
  build:
    context: ./projects/fr-ticket
    dockerfile: Dockerfile
  container_name: ticket-fr-portal
  environment:
    NEXT_PUBLIC_API_URL: ${NEXT_PUBLIC_API_URL:-http://localhost:8180}
    NEXT_PUBLIC_MP_PUBLIC_KEY: ${MP_PUBLIC_KEY:-}
    NODE_ENV: production
  ports:
    - "${PORTAL_EXTERNAL_PORT:-3000}:3000"
  networks:
    - ticket-network
  depends_on:
    gateway-ticket:
      condition: service_healthy
  deploy:
    resources:
      limits:
        memory: 512M
```

---

## 11. Decomposition Contract

### 11.1 Canonical Paths

| Path | Description |
|------|-------------|
| `/` | Home page |
| `/events/[id]` | Event detail |
| `/login` | Login page |
| `/register` | Register page |
| `/checkout/[orderId]` | Checkout review + payment |
| `/checkout/success` | Purchase confirmation |
| `/profile` | User profile |
| `/my-tickets` | User tickets list |
| `/my-tickets/[orderId]` | Ticket detail + QR |

### 11.2 Canonical DTO/Schema Names

- `LoginRequest`, `LoginResponse`, `UserRegistrationRequest`, `UserResponse`, `UpdateProfileRequest`
- `Event`, `EventDetail`, `Location`, `EventStatus`, `ImageAsset`
- `CheckoutRequest`, `CheckoutResponse`
- `UserTicket`, `QRResponse`
- `ApiErrorResponse`

### 11.3 Allowed Task Order

1. Setup del proyecto (Next.js, Tailwind, estructura)
2. Componentes base de UI (Button, Input, Select, Alert, Spinner)
3. Layout components (Header, Footer, AuthNav)
4. API client + types + services
5. Auth context + hooks
6. Home page + EventCard
7. Event detail page + LocationSelector
8. Login page + Register page
9. Checkout flow (review + payment + success)
10. Profile page
11. My tickets page + ticket detail + QR
12. Dockerfile + docker-compose integration
13. Responsive adjustments + testing

### 11.4 Forbidden Stale Terms

| Termino prohibido | Termino correcto | Nota |
|-------------------|-----------------|------|
| "Liferay" | "Keycloak" o "JWT de Keycloak" | Liferay se elimino del proyecto. Solo se usa Keycloak para auth |
| "seat_id" | "location_id" | El portal usa locations, no seats individuales |
| "Bootstrap" | "Tailwind CSS" | Se reimplementa UI con Tailwind |
| "jQuery" | "React hooks" | Sin jQuery en el portal |
| "Flexslider" | "embla-carousel-react" o componente custom | Reemplazo del carrusel jQuery |
| "liferay_user_id" | "user_id" o "userId" | El campo del JWT es `local_user_id` de Keycloak |

### 11.5 Authoritative Files

| Artefacto | Ruta |
|-----------|------|
| OpenAPI ms-ticket-user | `projects/ms-ticket-user/src/main/resources/openapi.yaml` |
| OpenAPI ms-ticket-management | `projects/ms-ticket-management/src/main/resources/openapi.yaml` |
| Integration Map | `docs/architecture/integration-map.md` |
| Context Map | `docs/architecture/context-map.md` |
| HTML Templates | `projects/fr-ticket/html/publish/` |
| This spec | `projects/fr-ticket/docs/specs/increments/001-public-portal-phase1.md` |
| Shared context | `projects/fr-ticket/docs/specs/.working/public-portal-phase1-sdd-context.md` |

---

## 12. Criterios de Aceptacion Globales

| ID | Criterio | Verificacion |
|----|----------|-------------|
| GA-1 | El portal se ejecuta en puerto 3000 | `docker compose up` + acceder a localhost:3000 |
| GA-2 | El header se muestra en todas las paginas con estilo consistente | Inspeccion visual |
| GA-3 | El footer se muestra en todas las paginas con estilo consistente | Inspeccion visual |
| GA-4 | El catalogo de eventos carga desde el Gateway | Network tab: GET a /v1/ms-ticket-management/events |
| GA-5 | Login funciona con credenciales validas | Login con comprador/Comprador123! |
| GA-6 | Registro crea usuario en Keycloak | Login despues de registro |
| GA-7 | Checkout procesa pago exitosamente | Network tab: POST a /purchase/checkout con 200 |
| GA-8 | Mis boletas muestra boletas compradas | Inspeccion visual despues de compra |
| GA-9 | QR dinamico se refresca cada 30s | Observar countdown y cambio de QR |
| GA-10 | Perfil permite editar nombre | PUT /me con nuevos valores |
| GA-11 | Rutas protegidas redirigen a login sin auth | Acceder a /profile sin token |
| GA-12 | UI es responsive (mobile, tablet, desktop) | Resize browser |
| GA-13 | La interfaz visual conserva el estilo de los templates myticket | Comparacion visual con HTML originals |
| GA-14 | Dockerfile funciona y construye imagen | `docker build` exitoso |
| GA-15 | Servicio agregado al docker-compose.yml | `docker compose up` incluye fr-ticket |
| GA-16 | Eventos pasados NO se muestran en el home ni en ninguna lista | Verificar que eventos con `date` < hoy no aparecen |
| GA-17 | Evento pasado via URL directa muestra banner "Este evento ya se realizo" | Acceder directamente a /events/[id] de evento pasado |
| GA-18 | Evento pasado NO permite comprar boletas (boton deshabilitado) | Intentar comprar en evento pasado |
| GA-19 | Ubicaciones con stock = 0 se muestran como "Agotado" y no son seleccionables | Verificar ubicacion agotada en detalle de evento |

---

## 13. Estrategia de Test

| Tipo | Herramienta | Cobertura minima |
|------|-------------|-----------------|
| Unit tests | Vitest + React Testing Library | 80% services, hooks, utils |
| Integration tests | Playwright | Flujos criticos: login, checkout, mis boletas |
| E2E tests | Playwright | Flujo completo: explorar → login → comprar → ver boleta |

**Exclusiones de cobertura:** Componentes de UI puros, layouts, types

---

## 14. Observabilidad

| Signal | Implementacion |
|--------|---------------|
| Logs | `console.log` en desarrollo, structured logs en produccion |
| Error tracking | Capturar errores de API y mostrar Alert components |
| Loading states | Spinner component en todas las operaciones async |
| Network errors | Interceptor de Axios captura errores y muestra toast |

---

## 15. Notas de Implementacion

1. **No modificar** los archivos HTML originales; se usan solo como referencia visual
2. **No modificar** los OpenAPI specs de los microservicios (son fuente de verdad)
3. **No modificar** el Gateway ni los microservicios
4. **No crear** nuevos endpoints; el portal consume los existentes via Gateway
5. **Conservar** la paleta de colores, tipografia y estructura visual de los templates
6. **Font Awesome** se mantiene para iconos (mismos iconos que los templates)
7. **Open Sans** se mantiene como fuente principal
8. **El logo** se toma de `html/publish/images/logo.png` o se reemplaza con uno nuevo
9. **Reutilizacion obligatoria:** Header y Footer se definen UNA sola vez en `app/layout.tsx` y se renderizan automaticamente en TODAS las paginas. Ninguna pagina importa Header o Footer directamente.
10. **DRY estricto:** Todo elemento visual que aparezca en 2+ pantallas DEBE ser un componente reutilizable en `components/`. Prohibido duplicar markup entre paginas.
11. **Componentes atomicos primero:** Los componentes de `components/ui/` (Button, Input, Alert, Spinner, Badge, Modal, Toast) se crean antes que las paginas y se reutilizan en todos los formularios y acciones.
12. **Las paginas son delgadas:** Cada `page.tsx` solo orquesta hooks + servicios + componentes. No contiene logica de negocio ni markup duplicado.
13. **Eventos pasados:** El frontend filtra eventos pasados comparando `event.date` con la fecha actual usando la utilidad `isEventPast()`. Los eventos pasados no se muestran en el catalogo. Si un usuario llega via URL directa a un evento pasado, ve un banner "Este evento ya se realizo" y no puede comprar.
14. **Stock agotado:** Las ubicaciones con `stock = 0` se muestran como "Agotado" y estan deshabilitadas para seleccion.
15. **Referencias a Liferay en OpenAPI (para limpieza futura del backend):** El termino "Liferay" aparece en los siguientes archivos del backend que el equipo debe limpiar en una tarea separada:
    - `ms-ticket-management/openapi.yaml`: Descripcion del security scheme, ejemplo de error 401
    - `ms-ticket-payment/openapi.yaml`: Descripcion general, campo `liferay_user_id` en `PaymentRequest` y `PaymentStatus`
    - `ms-ticket-cripto/openapi.yaml`: `authorizationUrl` en security scheme
    Estas referencias NO afectan al frontend porque el portal usa exclusivamente Keycloak via el Gateway.
