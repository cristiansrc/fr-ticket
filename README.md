# fr-ticket - Portal Publico de Venta de Boletas

Portal publico para compradores finales del ecosistema **Ticket Blockchain Portal**. Permite explorar eventos, comprar boletas y recibir NFTs en blockchain (Polygon).

## Stack Tecnologico

| Tecnologia | Version | Uso |
|------------|---------|-----|
| Next.js | 15.x | Framework React con App Router |
| React | 19.x | Libreria de UI |
| TypeScript | 5.7.x | Tipado estatico |
| Tailwind CSS | 4.x | Estilos utility-first |
| React Hook Form | 7.x | Gestion de formularios |
| Zod | 3.x | Validacion de schemas |
| Axios | 1.x | HTTP client |
| Mercado Pago SDK | 0.0.22 | Integracion de pagos |
| QRCode.react | 4.x | Generacion de codigos QR |
| Embla Carousel | 8.x | Carrusel de imagenes |
| FontAwesome | 6.x | Iconos |

## Arquitectura

```
src/
├── app/                    # Next.js App Router (paginas)
│   ├── page.tsx            # Home - Catalogo de eventos
│   ├── events/[id]/        # Detalle de evento
│   ├── login/              # Login de usuarios
│   ├── register/           # Registro de usuarios
│   ├── checkout/           # Checkout y pago
│   ├── my-tickets/         # Mis boletas (auth requerida)
│   ├── profile/            # Perfil de usuario
│   ├── layout.tsx          # Layout principal con Header/Footer
│   ├── providers.tsx       # AuthProvider y otros contextos
│   └── not-found.tsx       # Pagina 404
├── components/             # Componentes reutilizables
│   ├── auth/               # LoginForm, RegisterForm
│   ├── events/             # EventCard, EventDetail
│   ├── checkout/           # CheckoutForm, SeatSelector
│   ├── tickets/            # TicketCard, QRDisplay
│   ├── profile/            # ProfileForm
│   ├── layout/             # Header, Footer, Navbar
│   └── ui/                 # Spinner, Alert, Button, etc.
├── services/               # Servicios de API
│   ├── api-client.ts       # Axios client con interceptors JWT
│   ├── auth.service.ts     # Login, registro, session
│   ├── events.service.ts   # Catalogo, detalle evento
│   ├── purchase.service.ts # Checkout
│   ├── tickets.service.ts  # Mis boletas, QR
│   └── profile.service.ts  # Perfil de usuario
├── contexts/               # React contexts
│   └── AuthContext.tsx     # Contexto de autenticacion
├── hooks/                  # Custom hooks
│   ├── useAuth.ts          # Hook de autenticacion
│   ├── useEvents.ts        # Hook de eventos
│   ├── useCheckout.ts      # Hook de checkout
│   └── useTickets.ts       # Hook de boletas
├── types/                  # TypeScript interfaces
└── utils/                  # Utilidades
```

## Funcionalidades

### Publicas (sin autenticacion)
- **Catalogo de eventos**: Lista de eventos disponibles con filtros
- **Detalle de evento**: Informacion completa, galeria de imagenes, seleccion de ubicacion y cantidad de boletas

### Autenticadas (requieren login)
- **Login/Registro**: Autenticacion via Keycloak (JWT)
- **Checkout**: Flujo de compra con integracion Mercado Pago
- **Mis Boletas**: Visualizacion de tickets comprados con QR dinamico
- **Perfil de usuario**: Ver y actualizar datos personales

## Integracion con Backend

El portal se comunica con el **API Gateway** (`http://localhost:8180`) que enruta las peticiones a los microservicios:

| Servicio | Rutas usadas | Auth |
|----------|-------------|------|
| ms-ticket-user | `/v1/ms-ticket-user/auth/**` | Publica (login/registro) |
| ms-ticket-management | `/v1/ms-ticket-management/events/**` | Publica (catalogo) |
| ms-ticket-management | `/v1/ms-ticket-management/purchase/**` | JWT requerida |
| ms-ticket-management | `/v1/ms-ticket-management/users/*/tickets/**` | JWT requerida |
| ms-ticket-payment | `/v1/ms-ticket-payment/payment/**` | JWT requerida |

## Inicio Rapido

### Desarrollo local

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Iniciar servidor de desarrollo
npm run dev
```

El portal estara disponible en `http://localhost:3000`.

### Docker

```bash
# Construir imagen
docker build -t fr-ticket .

# Ejecutar contenedor
docker run -p 3000:3000 fr-ticket
```

## Scripts Disponibles

| Comando | Descripcion |
|---------|-------------|
| `npm run dev` | Iniciar servidor de desarrollo (puerto 3000) |
| `npm run build` | Construir para produccion |
| `npm start` | Iniciar servidor de produccion |
| `npm run lint` | Ejecutar linter |
| `npm run typecheck` | Verificacion de tipos TypeScript |

## Variables de Entorno

| Variable | Default | Descripcion |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8180` | URL del API Gateway |
| `NEXT_PUBLIC_MP_PUBLIC_KEY` | *(requerido)* | Public key de Mercado Pago |

## Flujo de Compra

```
1. Explorar catalogo → GET /events (publico)
2. Ver detalle evento → GET /events/{id} (publico)
3. Seleccionar ubicacion y cantidad
4. Login/Registro → POST /auth/login o POST /auth/register
5. Checkout → POST /purchase/checkout (JWT)
   ├── Cobra via Mercado Pago
   ├── Genera wallet en Polygon
   ├── Mintea NFT de la boleta
   └── Genera QR dinamico
6. Ver mis boletas → GET /users/{id}/tickets (JWT)
7. Validar en puerta → GET /tickets/qr/{orderId} (JWT)
```

## Estado

✅ **Operativo** - Portal funcional con catalogo, autenticacion, checkout y gestion de boletas.
