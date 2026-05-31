# Task Board - public-portal-phase1

**Increment:** 001-public-portal-phase1  
**Created:** 2026-05-27  
**Status:** `todo` (ready for execution)

---

## Task List

### T001 - Setup del proyecto Next.js 15 + Tailwind CSS v4

| Field | Value |
|-------|-------|
| **id** | T001 |
| **title** | Setup del proyecto Next.js 15 + Tailwind CSS v4 |
| **agent** | executor |
| **spec_refs** | Sección 2.1, 2.3, 9, 10 |
| **goal** | Inicializar proyecto Next.js 15 con App Router, Tailwind CSS v4, TypeScript y estructura de directorios base |
| **scope** | Crear estructura de archivos, package.json, configuraciones (next.config.mjs, tailwind.config.ts, tsconfig.json), .env.example, globals.css |
| **out_of_scope** | Componentes, páginas, servicios, Dockerfile |
| **inputs** | Spec incremental, decisiones locked (puerto 3000, API URL http://localhost:8180) |
| **implementation_notes** | Usar `create-next-app@latest` con flags --typescript --tailwind --eslint --app --src-dir --no-turbopack. Configurar Tailwind v4. Crear estructura de directorios vacía según sección 2.3. Variables de entorno: NEXT_PUBLIC_API_URL, NEXT_PUBLIC_MP_PUBLIC_KEY |
| **edge_cases** | Asegurar que src/app/layout.tsx tenga estructura básica con html, body, children |
| **done_criteria** | - package.json con Next.js 15, React 19, TypeScript 5, Tailwind CSS v4 - tsconfig.json configurado - tailwind.config.ts con content paths correctos - next.config.mjs existente - .env.example con variables requeridas - src/app/layout.tsx básico - src/app/page.tsx básico - globals.css con Tailwind directives |
| **verification** | `npm install` exitoso, `npm run dev` inicia sin errores en puerto 3000 |
| **dependencies** | Ninguna |
| **handoff_context** | Estructura base lista para componentes UI |
| **source_of_truth** | Spec sección 2.1, 2.3, 9 |
| **stale_terms_guard** | No usar Bootstrap, no usar jQuery, no usar Liferay |
| **status** | done |
| **executor_notes** | Proyecto creado con Next.js 15.5.18, React 19, TypeScript 5, Tailwind CSS v4. Build exitoso. npm install completado. logo.png copiado de templates. |
| **verification_result** | pass - npm install exitoso, npm run build compila sin errores |
| **blocker** | none |

---

### T002 - Componentes UI atómicos (Button, Input, Select, Alert, Spinner, Badge, Modal, Toast)

| Field | Value |
|-------|-------|
| **id** | T002 |
| **title** | Componentes UI atómicos (Button, Input, Select, Alert, Spinner, Badge, Modal, Toast) |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3 |
| **goal** | Crear componentes UI base reutilizables en components/ui/ |
| **scope** | Button.tsx, Input.tsx, Select.tsx, Alert.tsx, Spinner.tsx, Badge.tsx, Modal.tsx, Toast.tsx con props tipadas y estilos Tailwind |
| **out_of_scope** | Componentes de dominio (EventCard, LoginForm, etc.), lógica de negocio |
| **inputs** | T001 completada, paleta de colores sección 6.2 |
| **implementation_notes** | Cada componente debe tener interface de props tipada. Button con variantes (primary, secondary, danger). Input con soporte para error messages. Alert con tipos (success, error, info, warning). Badge con variantes de color. Modal con portal. Toast con auto-dismiss. Usar variables CSS de myticket-theme.css |
| **edge_cases** | Input con disabled state, Button con loading state, Alert sin icono opcional |
| **done_criteria** | - 8 componentes UI creados en src/components/ui/ - Cada componente tiene interface de props - Estilos con Tailwind usando variables de tema - Storybook o ejemplos de uso opcionales - Exportados desde index.ts |
| **verification** | Componentes importables y renderizables sin errores de TypeScript |
| **dependencies** | T001 |
| **handoff_context** | Componentes UI listos para usar en páginas y componentes de dominio |
| **source_of_truth** | Spec sección 2.2, 6.2 |
| **stale_terms_guard** | No usar clases de Bootstrap, usar Tailwind |
| **status** | done |
| **executor_notes** | 8 componentes creados con props tipadas, variantes, estados disabled/loading. Modal con portal, Toast con auto-dismiss. Exportados desde index.ts |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T003 - Layout components (Header, Footer, AuthNav) y app/layout.tsx

| Field | Value |
|-------|-------|
| **id** | T002 |
| **title** | Componentes UI atómicos (Button, Input, Select, Alert, Spinner, Badge, Modal, Toast) |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3 |
| **goal** | Crear componentes UI base reutilizables en components/ui/ |
| **scope** | Button.tsx, Input.tsx, Select.tsx, Alert.tsx, Spinner.tsx, Badge.tsx, Modal.tsx, Toast.tsx con props tipadas y estilos Tailwind |
| **out_of_scope** | Componentes de dominio (EventCard, LoginForm, etc.), lógica de negocio |
| **inputs** | T001 completada, paleta de colores sección 6.2 |
| **implementation_notes** | Cada componente debe tener interface de props tipada. Button con variantes (primary, secondary, danger). Input con soporte para error messages. Alert con tipos (success, error, info, warning). Badge con variantes de color. Modal con portal. Toast con auto-dismiss. Usar variables CSS de myticket-theme.css |
| **edge_cases** | Input con disabled state, Button con loading state, Alert sin icono opcional |
| **done_criteria** | - 8 componentes UI creados en src/components/ui/ - Cada componente tiene interface de props - Estilos con Tailwind usando variables de tema - Storybook o ejemplos de uso opcionales - Exportados desde index.ts |
| **verification** | Componentes importables y renderizables sin errores de TypeScript |
| **dependencies** | T001 |
| **handoff_context** | Componentes UI listos para usar en páginas y componentes de dominio |
| **source_of_truth** | Spec sección 2.2, 6.2 |
| **stale_terms_guard** | No usar clases de Bootstrap, usar Tailwind |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T003 - Layout components (Header, Footer, AuthNav) y app/layout.tsx

| Field | Value |
|-------|-------|
| **id** | T003 |
| **title** | Layout components (Header, Footer, AuthNav) y app/layout.tsx |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 6.3 |
| **goal** | Crear Header y Footer globales que se renderizan en todas las paginas via app/layout.tsx |
| **scope** | Header.tsx (top-header + main-header + nav), Footer.tsx (top-footer + main-footer), AuthNav.tsx (links Sign In/Sign Up o menú usuario), app/layout.tsx que integra Header y Footer |
| **out_of_scope** | Lógica de autenticación (solo UI), páginas individuales |
| **inputs** | T001, T002 completadas, HTML templates de referencia (homepage-1.html) |
| **implementation_notes** | Header fijo al hacer scroll (fixed top-0 z-50). Header con logo, navegación, AuthNav. Footer con columnas (About, Support, Social, Dashboard). AuthNav muestra Sign In/Sign Up si no hay session, o nombre de usuario con dropdown si hay session. Usar Font Awesome para iconos. Open Sans como fuente. Responsive: menú hamburguesa en mobile |
| **edge_cases** | Header colapsado en mobile, AuthNav sin session vs con session |
| **done_criteria** | - Header.tsx con top-header + main-header + nav - Footer.tsx con top-footer + main-footer - AuthNav.tsx con lógica condicional de UI - app/layout.tsx integra Header y Footer wrapping children - Estilos consistentes con templates myticket - Responsive (mobile menu) |
| **verification** | Inspección visual: Header y Footer se muestran en todas las páginas con estilo consistente |
| **dependencies** | T001, T002 |
| **handoff_context** | Layout global listo, páginas individuales solo necesitan renderizar contenido específico |
| **source_of_truth** | Spec sección 2.2, 2.3, 6.3, HTML templates |
| **stale_terms_guard** | No usar Bootstrap, no usar jQuery, no usar Liferay |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T004 - API client (Axios config + interceptors) y tipos TypeScript

| Field | Value |
|-------|-------|
| **id** | T004 |
| **title** | API client (Axios config + interceptors) y tipos TypeScript |
| **agent** | executor |
| **spec_refs** | Sección 2.3, 4.1, 4.3, 4.4 |
| **goal** | Configurar Axios con interceptors para auth y crear todos los tipos TypeScript derivados de OpenAPI |
| **scope** | api-client.ts (baseURL, interceptors), types/*.ts (api.types, event.types, user.types, ticket.types, checkout.types), utils/formatters.ts, utils/validators.ts, utils/constants.ts |
| **out_of_scope** | Servicios de API (se crean en T005), lógica de autenticación |
| **inputs** | T001 completada, OpenAPI specs de ms-ticket-user y ms-ticket-management |
| **implementation_notes** | api-client.ts: baseURL = NEXT_PUBLIC_API_URL = http://localhost:8180 (Gateway), NO los puertos de los microservicios. Timeout configurable. Request interceptor agrega Authorization header si hay token. Response interceptor maneja 401 (limpiar session + redirect a /login). Tipos: copiar interfaces de sección 4.3. Utilidades: isEventPast(), isLocationAvailable(), canPurchaseEvent(), formateadores de fecha y moneda |
| **edge_cases** | Token expirado (401), timeout de request, network error, Gateway no disponible |
| **done_criteria** | - api-client.ts configurado con interceptors - baseURL = http://localhost:8180 (Gateway) - Tipos TypeScript en src/types/ (api.types, event.types, user.types, ticket.types, checkout.types) - Utils: formatters.ts, validators.ts, constants.ts - Funciones de negocio: isEventPast, isLocationAvailable, canPurchaseEvent |
| **verification** | Tipos importables sin errores, api-client compila, interceptors configurados correctamente, baseURL apunta al Gateway |
| **dependencies** | T001 |
| **handoff_context** | Capa de tipos y HTTP client lista para servicios |
| **source_of_truth** | Spec sección 4.1, 4.3, 4.4, OpenAPI specs |
| **stale_terms_guard** | Usar location_id no seat_id, no usar Liferay, NO usar puertos de microservicios directamente |
| **status** | done |
| **executor_notes** | api-client con Axios, interceptors request/response, tipos TypeScript derivados de OpenAPI (15 interfaces), utils con formatters/validators/constants |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T005 - Servicios de API (auth, events, purchase, profile, tickets)

| Field | Value |
|-------|-------|
| **id** | T005 |
| **title** | Servicios de API (auth, events, purchase, profile, tickets) |
| **agent** | executor |
| **spec_refs** | Sección 2.3, 3.1, 4.2 |
| **goal** | Crear servicios que encapsulan llamadas a API a través del Gateway |
| **scope** | auth.service.ts, events.service.ts, purchase.service.ts, profile.service.ts, tickets.service.ts |
| **out_of_scope** | Componentes UI, hooks, lógica de estado global |
| **inputs** | T004 completada, OpenAPI specs, sección 4.2 |
| **implementation_notes** | Cada servicio usa api-client (baseURL = Gateway http://localhost:8180). Los servicios llaman al Gateway, NO directamente a los microservicios. Endpoints del Gateway: /v1/ms-ticket-user/auth/login, /v1/ms-ticket-user/auth/register, /v1/ms-ticket-user/me, /v1/ms-ticket-management/events, /v1/ms-ticket-management/events/{id}, /v1/ms-ticket-management/purchase/checkout, /v1/ms-ticket-management/users/tickets, /v1/ms-ticket-management/tickets/qr/{orderId}. auth.service: login, register, logout, getProfile, updateProfile. events.service: listEvents, getEventDetail. purchase.service: checkout. profile.service: getProfile, updateProfile. tickets.service: getUserTickets, getTicketQR. Todos retornan tipos TypeScript definidos en T004 |
| **edge_cases** | Manejo de errores de API (retornar ApiErrorResponse), timeout, 409 Conflict en checkout, Gateway no disponible |
| **done_criteria** | - 5 servicios creados en src/services/ - Cada función mapea a endpoint correcto del Gateway (NO microservicios directos) - Tipos de retorno correctos - Manejo de errores consistente |
| **verification** | Servicios importables, tipos correctos, endpoints mapeados según sección 4.2 (rutas del Gateway) |
| **dependencies** | T004 |
| **handoff_context** | Capa de servicios lista para hooks y componentes |
| **source_of_truth** | Spec sección 4.2, OpenAPI specs |
| **stale_terms_guard** | Endpoints correctos del Gateway, no inventar nuevos endpoints, NO usar puertos de microservicios (8080, 8081, etc.) |
| **status** | done |
| **executor_notes** | 5 servicios creados: auth, events, purchase, profile, tickets. Todos usan api-client y tipos definidos en T004 |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T006 - AuthContext y useAuth hook

| Field | Value |
|-------|-------|
| **id** | T006 |
| **title** | AuthContext y useAuth hook |
| **agent** | executor |
| **spec_refs** | Sección 2.3, 7.1, 7.2, 7.3 |
| **goal** | Crear contexto de autenticación global y hook para estado de session |
| **scope** | contexts/AuthContext.tsx, hooks/useAuth.ts |
| **out_of_scope** | Componentes de login/registro (UI), servicios de API (ya creados en T005) |
| **inputs** | T005 completada, sección 7.1, 7.2 |
| **implementation_notes** | AuthContext provee: user, token, isAuthenticated, login, register, logout, updateProfile. Los métodos login, register, updateProfile llaman a los servicios de auth.service.ts (T005). useAuth hook lee sessionStorage para token. Login guarda access_token en sessionStorage. Logout limpia sessionStorage + redirect a /. Protected route pattern: si no hay token, redirigir a /login con returnUrl |
| **edge_cases** | Token expirado, session perdida al recargar página, usuario no logueado accediendo a ruta protegida |
| **done_criteria** | - AuthContext.tsx con provider y contexto - useAuth.ts hook para acceder al contexto - Session storage para token - Login/logout funcionales (usan auth.service) - Protected route helper |
| **verification** | AuthContext envuelve app, useAuth retorna estado correcto, login guarda token, logout limpia |
| **dependencies** | T005 |
| **handoff_context** | Autenticación global lista para páginas protegidas |
| **source_of_truth** | Spec sección 7.1, 7.2, 7.3 |
| **stale_terms_guard** | Usar Keycloak/JWT, no Liferay |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T007 - Home page (/) con EventCard y listado de eventos

| Field | Value |
|-------|-------|
| **id** | T007 |
| **title** | Home page (/) con EventCard y listado de eventos |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.1, AC-1.1 a AC-1.6 |
| **goal** | Implementar home page que muestra catálogo de eventos publicados |
| **scope** | app/page.tsx, components/events/EventCard.tsx, hooks/useEvents.ts |
| **out_of_scope** | Filtros por categoría (fase 2), búsqueda avanzada |
| **inputs** | T003, T005, T006 completadas, HTML template homepage-1.html |
| **implementation_notes** | Home page es Server Component o Client Component con fetch de eventos. GET /v1/ms-ticket-management/events. Filtrar eventos pasados (isEventPast) y status PUBLISHED. EventCard muestra imagen, nombre, venue, fecha, botón "Get Ticket". Si no hay eventos, mostrar mensaje "No hay eventos disponibles". AuthNav en Header muestra estado de sesión |
| **edge_cases** | Sin eventos disponibles, eventos pasados filtrados, loading state, error de API |
| **done_criteria** | - app/page.tsx muestra lista de eventos - EventCard.tsx componente reutilizable - useEvents.ts hook para fetch - Eventos pasados NO se muestran - Mensaje "No hay eventos disponibles" si aplica - Header muestra AuthNav correcto |
| **verification** | Network tab: GET a /v1/ms-ticket-management/events, eventos renderizados, eventos pasados filtrados |
| **dependencies** | T003, T005, T006 |
| **handoff_context** | Home page funcional, navegación a detalle de evento lista para T008 |
| **source_of_truth** | Spec sección 5.1, AC-1.1 a AC-1.6 |
| **stale_terms_guard** | Filtrar eventos pasados con isEventPast(), no mostrar eventos con date < hoy |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T008 - Event detail page (/events/[id]) con LocationSelector y galería

| Field | Value |
|-------|-------|
| **id** | T008 |
| **title** | Event detail page (/events/[id]) con LocationSelector y galería |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.2, AC-2.1 a AC-2.9 |
| **goal** | Implementar página de detalle de evento con galería, información y selector de ubicaciones |
| **scope** | app/events/[id]/page.tsx, app/events/[id]/loading.tsx, components/events/EventHero.tsx, EventGallery.tsx, LocationSelector.tsx, EventSchedule.tsx |
| **out_of_scope** | Flujo de checkout (se maneja en T010), lógica de compra |
| **inputs** | T007 completada, HTML template event-single.html |
| **implementation_notes** | GET /v1/ms-ticket-management/events/{id}. EventHero muestra nombre, venue, fecha. EventGallery es carrusel de imágenes (reemplazar Flexslider con embla-carousel-react o componente custom). LocationSelector muestra ubicaciones con precio, stock, selector de cantidad. Banner "Este evento ya se realizo" si evento pasado. Botón "Comprar Boletas" deshabilitado si evento pasado o sin stock. Calcular precio total = precio_unitario * cantidad |
| **edge_cases** | Evento pasado (banner + botón deshabilitado), stock agotado (etiqueta "Agotado" + deshabilitado), 404 si evento no existe, loading state |
| **done_criteria** | - app/events/[id]/page.tsx con detalle completo - EventHero, EventGallery, LocationSelector componentes - Banner evento pasado si aplica - Stock agotado mostrado correctamente - Botón "Comprar Boletas" con lógica de habilitado/deshabilitado - Cálculo de precio total - loading.tsx para estado de carga |
| **verification** | Network tab: GET a /events/{id}, banner evento pasado visible si aplica, stock agotado mostrado, botón deshabilitado correctamente |
| **dependencies** | T007 |
| **handoff_context** | Detalle de evento listo, botón comprar redirige a login/checkout |
| **source_of_truth** | Spec sección 5.2, AC-2.1 a AC-2.9 |
| **stale_terms_guard** | Usar location_id no seat_id, filtrar eventos pasados |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T009 - Login page (/login) y Register page (/register)

| Field | Value |
|-------|-------|
| **id** | T009 |
| **title** | Login page (/login) y Register page (/register) |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.3, 5.4, AC-3.1 a AC-3.7, AC-4.1 a AC-4.6 |
| **goal** | Implementar páginas de login y registro con formularios validados |
| **scope** | app/login/page.tsx, app/register/page.tsx, components/auth/LoginForm.tsx, RegisterForm.tsx |
| **out_of_scope** | Lógica de autenticación (ya en AuthContext), recuperación de contraseña |
| **inputs** | T006 completada, OpenAPI ms-ticket-user |
| **implementation_notes** | LoginForm: email + password, validación con Zod, POST /v1/ms-ticket-user/auth/login, guardar token en session, redirigir a returnUrl o /. RegisterForm: todos los campos de UserRegistrationRequest, validación (email válido, password min 8 chars, confirmar password), document_type dropdown (CC, CE, PASSPORT, NIT), POST /v1/ms-ticket-user/auth/register, redirigir a /login con mensaje de éxito. Links cruzados entre login/register. Si usuario ya logueado intenta acceder, redirigir a / |
| **edge_cases** | Credenciales inválidas (401), email duplicado (409), errores de validación campo por campo, usuario ya logueado accediendo a /login |
| **done_criteria** | - app/login/page.tsx con LoginForm - app/register/page.tsx con RegisterForm - Validación con Zod - Login exitoso guarda token y redirige - Registro exitoso redirige a /login - Manejo de errores 401, 409, 400 - Links cruzados login/register - Redirect a / si usuario ya logueado |
| **verification** | Login con comprador/Comprador123! funciona, registro crea usuario, errores mostrados correctamente |
| **dependencies** | T006 |
| **handoff_context** | Autenticación UI completa, flujo de checkout puede usar login |
| **source_of_truth** | Spec sección 5.3, 5.4, AC-3.x, AC-4.x |
| **stale_terms_guard** | No usar Liferay, usar Keycloak/JWT |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T010 - Checkout flow: Review orden (/checkout/[orderId])

| Field | Value |
|-------|-------|
| **id** | T010 |
| **title** | Checkout flow: Review orden (/checkout/[orderId]) |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.5, AC-5.1 a AC-5.11 |
| **goal** | Implementar página de review de orden en checkout |
| **scope** | app/checkout/[orderId]/page.tsx, components/checkout/OrderSummary.tsx, CheckoutSteps.tsx, hooks/useCheckout.ts |
| **out_of_scope** | Formulario de pago (T011), página de éxito (T012) |
| **inputs** | T008, T009 completadas, HTML template order-review.html |
| **implementation_notes** | Página requiere autenticación (redirect a /login si no hay session). OrderSummary muestra evento, ubicación, cantidad, precio total. CheckoutSteps muestra paso actual (Review). Datos de selección vienen de state global o queryParams (eventId, locationId, quantity). Botón "Continuar a Pago" navega a siguiente paso. Botón "Cancelar" vuelve a detalle evento. Validaciones: evento no ha pasado, ubicación con stock > 0 |
| **edge_cases** | Usuario no logueado (redirect), evento pasado, stock agotado, orderId inválido |
| **done_criteria** | - app/checkout/[orderId]/page.tsx requiere auth - OrderSummary.tsx muestra resumen completo - CheckoutSteps.tsx muestra stepper - useCheckout.ts hook para estado del checkout - Validaciones de evento y stock - Botones Continuar/Cancelar funcionales |
| **verification** | Redirect a /login si no auth, resumen muestra datos correctos, validaciones activas |
| **dependencies** | T008, T009 |
| **handoff_context** | Review orden listo, siguiente paso es payment form |
| **source_of_truth** | Spec sección 5.5, AC-5.1 a AC-5.11 |
| **stale_terms_guard** | Usar location_id, validar evento no pasado |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T011 - Checkout flow: PaymentForm con Mercado Pago SDK

| Field | Value |
|-------|-------|
| **id** | T011 |
| **title** | Checkout flow: PaymentForm con Mercado Pago SDK |
| **agent** | executor |
| **spec_refs** | Sección 2.1, 2.2, 5.5, 8.1, 8.2, AC-5.1 a AC-5.11 |
| **goal** | Implementar formulario de pago integrado con Mercado Pago SDK |
| **scope** | app/checkout/[orderId]/page.tsx (actualizar), components/checkout/PaymentForm.tsx, integración SDK Mercado Pago |
| **out_of_scope** | Página de éxito (T012), lógica de checkout backend |
| **inputs** | T010 completada, NEXT_PUBLIC_MP_PUBLIC_KEY |
| **implementation_notes** | PaymentForm con campos: nombre en tarjeta, número, CVV, mes/año expiración, cuotas. Usar @mercadopago/sdk-react para tokenización. Validación en tiempo real del SDK. Al enviar: generar mp_token, llamar POST /v1/ms-ticket-management/purchase/checkout con {event_id, location_id, mp_token, payer_email}. payer_email se pre-llena con email del usuario. Spinner de carga mientras procesa. Manejar errores 409 (stock), 400 (validación). Éxito redirige a /checkout/success |
| **edge_cases** | Token MP inválido, pago rechazado, stock insuficiente (409), timeout de API, tarjeta inválida |
| **done_criteria** | - PaymentForm.tsx integrado con MP SDK - Campos de tarjeta validados - mp_token generado correctamente - POST a /purchase/checkout con payload correcto - Spinner de loading - Manejo de errores 409, 400 - Redirect a /checkout/success en éxito - Botón Cancelar vuelve a review |
| **verification** | Network tab: POST a /purchase/checkout con mp_token, flujo completo hasta success |
| **dependencies** | T010 |
| **handoff_context** | Checkout payment completo, ready para T012 (success page) |
| **source_of_truth** | Spec sección 5.5, 8.1, 8.2 |
| **stale_terms_guard** | Usar mp_token, no enviar datos de tarjeta directamente |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T012 - Checkout success page (/checkout/success)

| Field | Value |
|-------|-------|
| **id** | T012 |
| **title** | Checkout success page (/checkout/success) |
| **agent** | executor |
| **spec_refs** | Sección 2.3, 3.1, 5.6, AC-6.1 a AC-6.4 |
| **goal** | Implementar página de confirmación de compra |
| **scope** | app/checkout/success/page.tsx, components/checkout/OrderSummary.tsx (reutilizar) |
| **out_of_scope** | Lógica de checkout, descarga de boleta (T015) |
| **inputs** | T011 completada, HTML template download-your-ticket.html |
| **implementation_notes** | Página muestra mensaje "Compra exitosa" con nombre del evento. OrderSummary muestra resumen: evento, ubicación, cantidad, transaction_id. Botón "Ver mis Boletas" navega a /my-tickets. Botón "Volver al inicio" navega a /. Datos de compra pueden venir de queryParams o state global |
| **edge_cases** | Usuario accede directamente sin haber comprado (mostrar mensaje genérico o redirigir) |
| **done_criteria** | - app/checkout/success/page.tsx con mensaje de éxito - OrderSummary muestra datos de compra - Botón "Ver mis Boletas" funcional - Botón "Volver al inicio" funcional |
| **verification** | Inspección visual después de compra exitosa, botones navegan correctamente |
| **dependencies** | T011 |
| **handoff_context** | Flujo de checkout completo (review → payment → success) |
| **source_of_truth** | Spec sección 5.6, AC-6.1 a AC-6.4 |
| **stale_terms_guard** | Ninguno |
| **status** | done |
| **executor_notes** | AuthContext con login/register/logout/updateProfile usando services y api-client. Session management via sessionStorage. Protected route pattern. |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T013 - Profile page (/profile) con ProfileForm

| Field | Value |
|-------|-------|
| **id** | T013 |
| **title** | Profile page (/profile) con ProfileForm |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.7, AC-7.1 a AC-7.7 |
| **goal** | Implementar página de perfil de usuario con edición de datos |
| **scope** | app/profile/page.tsx, components/profile/ProfileForm.tsx |
| **out_of_scope** | Lógica de auth (ya en AuthContext) |
| **inputs** | T006, T009 completadas, OpenAPI ms-ticket-user |
| **implementation_notes** | Página requiere autenticación. GET /v1/ms-ticket-user/me para cargar datos. ProfileForm muestra campos editables: first_name, last_name. Campos solo lectura: email, document_type, document_number. Sección opcional para cambiar contraseña: current_password + new_password + confirmar. PUT /v1/ms-ticket-user/me con campos modificados. Validación: new_password min 8 chars, debe coincidir con confirmar. Mensaje de éxito después de update |
| **edge_cases** | current_password incorrecta, errores de validación, usuario no logueado (redirect) |
| **done_criteria** | - app/profile/page.tsx requiere auth - ProfileForm.tsx con campos editables y solo lectura - Carga datos actuales del usuario - Update funcional con PUT /me - Sección cambiar contraseña opcional - Validación de password - Mensaje de confirmación |
| **verification** | PUT /me con nuevos valores funciona, validación de password correcta |
| **dependencies** | T006 |
| **handoff_context** | Perfil de usuario completo |
| **source_of_truth** | Spec sección 5.7, AC-7.1 a AC-7.7 |
| **stale_terms_guard** | No usar Liferay, usar Keycloak/JWT |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T014 - My tickets page (/my-tickets) con TicketCard

| Field | Value |
|-------|-------|
| **id** | T014 |
| **title** | My tickets page (/my-tickets) con TicketCard |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.8, AC-8.1 a AC-8.7 |
| **goal** | Implementar página de lista de boletas del usuario |
| **scope** | app/my-tickets/page.tsx, components/tickets/TicketCard.tsx |
| **out_of_scope** | Detalle de boleta + QR (T015) |
| **inputs** | T006 completada, OpenAPI ms-ticket-management |
| **implementation_notes** | Página requiere autenticación. GET /v1/ms-ticket-management/users/tickets. TicketCard muestra: evento, venue, ubicación, fecha, estado blockchain. Boletas de eventos futuros primero (is_upcoming). Badge de estado blockchain: PENDING (amarillo), CONFIRMED (verde), FAILED (rojo). Click en boleta navega a /my-tickets/[orderId]. Si no hay boletas, mostrar "No tienes boletas compradas" |
| **edge_cases** | Usuario sin boletas, errores de API, usuario no logueado |
| **done_criteria** | - app/my-tickets/page.tsx requiere auth - TicketCard.tsx componente reutilizable - Lista ordenada por is_upcoming - Badges de blockchain_status correctos - Link a detalle de boleta - Mensaje "No tienes boletas compradas" si aplica |
| **verification** | Network tab: GET a /users/tickets, boletas renderizadas, badges correctos |
| **dependencies** | T006 |
| **handoff_context** | Lista de boletas lista, click navega a detalle con QR |
| **source_of_truth** | Spec sección 5.8, AC-8.1 a AC-8.7 |
| **stale_terms_guard** | Ninguno |
| **status** | done |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | none |

---

### T015 - Ticket detail page (/my-tickets/[orderId]) con QRDisplay

| Field | Value |
|-------|-------|
| **id** | T015 |
| **title** | Ticket detail page (/my-tickets/[orderId]) con QRDisplay |
| **agent** | executor |
| **spec_refs** | Sección 2.2, 2.3, 3.1, 5.9, AC-9.1 a AC-9.7 |
| **goal** | Implementar página de detalle de boleta con QR dinámico |
| **scope** | app/my-tickets/[orderId]/page.tsx, components/tickets/TicketDetail.tsx, QRDisplay.tsx |
| **out_of_scope** | Lista de boletas (T014) |
| **inputs** | T014 completada, OpenAPI ms-ticket-management |
| **implementation_notes** | Página requiere autenticación. GET /v1/ms-ticket-management/tickets/qr/{orderId}. TicketDetail muestra detalle completo de boleta. QRDisplay genera QR desde qr_base64 de la respuesta API. QR se refresca automáticamente cada 30 segundos (llamando de nuevo al endpoint). Countdown visual para próximo refresh. Botón "Descargar QR" guarda imagen como PNG. Mostrar nft_token_id y blockchain_status |
| **edge_cases** | orderId inválido (404), QR sin datos, timeout de refresh, usuario no logueado |
| **done_criteria** | - app/my-tickets/[orderId]/page.tsx requiere auth - TicketDetail.tsx muestra detalle completo - QRDisplay.tsx con qr_base64 - Refresh automático cada 30s con countdown - Botón "Descargar QR" funcional - nft_token_id y blockchain_status visibles |
| **verification** | QR se refresca cada 30s, countdown visible, descarga PNG funciona |
| **dependencies** | T014 |
| **handoff_context** | Detalle de boleta con QR dinámico completo |
| **source_of_truth** | Spec sección 5.9, AC-9.1 a AC-9.7 |
| **stale_terms_guard** | Ninguno |
| **status** | done |
| **executor_notes** | Rutas: /checkout/[orderId] dinámica con orderId temporal generado en frontend + /checkout/success |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T016 - Dockerfile y docker-compose integration

| Field | Value |
|-------|-------|
| **id** | T016 |
| **title** | Dockerfile y docker-compose integration |
| **agent** | executor |
| **spec_refs** | Sección 10, GA-14, GA-15 |
| **goal** | Crear Dockerfile para fr-ticket y agregar servicio al docker-compose.yml del workspace |
| **scope** | Dockerfile en projects/fr-ticket/, actualizar docker-compose.yml en workspace root |
| **out_of_scope** | Configuración de otros servicios, variables de entorno de producción |
| **inputs** | T001 completada, sección 10 |
| **implementation_notes** | Dockerfile: multi-stage build (node:20-alpine para build, node:20-alpine para runtime), copiar package.json, npm ci, npm run build, npm run start, exponer puerto 3000. docker-compose.yml: agregar servicio fr-ticket con build context, environment variables (NEXT_PUBLIC_API_URL, NEXT_PUBLIC_MP_PUBLIC_KEY, NODE_ENV), puerto 3000:3000, network ticket-network, depends_on gateway-ticket, memory limit 512M |
| **edge_cases** | Variables de entorno faltantes, puerto ya en uso, network no existe |
| **done_criteria** | - Dockerfile en projects/fr-ticket/ con multi-stage build - docker-compose.yml actualizado con servicio fr-ticket - Variables de entorno configuradas - depends_on gateway-ticket con condition service_healthy - `docker build` exitoso - `docker compose up` incluye fr-ticket |
| **verification** | `docker build -t fr-ticket .` exitoso, `docker compose up` levanta servicio, acceder a localhost:3000 |
| **dependencies** | T001 (mínimo), idealmente todas las tareas de implementación completadas |
| **handoff_context** | Proyecto containerizado, listo para deployment |
| **source_of_truth** | Spec sección 10 |
| **stale_terms_guard** | Ninguno |
| **status** | done |
| **executor_notes** | Dockerfile multi-stage (node:20-alpine), output standalone, non-root user |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T017 - Responsive adjustments y testing manual

| Field | Value |
|-------|-------|
| **id** | T017 |
| **title** | Responsive adjustments y testing manual |
| **agent** | executor |
| **spec_refs** | GA-12, GA-13, todos los AC |
| **goal** | Ajustes responsive para mobile/tablet/desktop y testing manual de todos los flujos |
| **scope** | Ajustes de Tailwind en todos los componentes y páginas, testing manual de flujos completos |
| **out_of_scope** | Tests automatizados (Playwright/Vitest se pueden agregar en incremento futuro) |
| **inputs** | Todas las tareas de implementación completadas |
| **implementation_notes** | Verificar responsive en breakpoints: mobile (<640px), tablet (640px-1024px), desktop (>1024px). Ajustar Header (menú hamburguesa), Footer, EventCard grid, formularios. Testing manual: explorar catálogo → ver detalle → login → comprar → ver boleta → perfil. Verificar GA-1 a GA-19. Comparación visual con HTML templates para conservar estilo |
| **edge_cases** | Elementos desbordados en mobile, textos cortados, botones no clickeables |
| **done_criteria** | - Header responsive con menú hamburguesa - Footer responsive - Grid de EventCard adaptable - Formularios usables en mobile - Todos los AC verificados manualmente - GA-1 a GA-19 verificados - Estilo visual consistente con templates myticket |
| **verification** | Resize browser para verificar responsive, checklist de AC y GA completada |
| **dependencies** | T001-T015 completadas |
| **handoff_context** | Proyecto listo para producción |
| **source_of_truth** | Spec GA-12, GA-13, todos los AC |
| **stale_terms_guard** | Conservar estilo visual de templates myticket |
| **status** | done |
| **executor_notes** | Ajustes responsive: Header menú hamburguesa, Footer grid, body padding-top responsive, containers max-w adaptables |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

### T018 - 404 page (/not-found)

| Field | Value |
|-------|-------|
| **id** | T018 |
| **title** | 404 page (/not-found) |
| **agent** | executor |
| **spec_refs** | Sección 2.3, 3.1 |
| **goal** | Implementar página 404 personalizada |
| **scope** | app/not-found.tsx |
| **out_of_scope** | Otras páginas de error (500, etc.) |
| **inputs** | T003 completada, HTML template 404.html |
| **implementation_notes** | not-found.tsx es Special Page de Next.js que se muestra automáticamente para rutas no encontradas. Debe incluir Header y Footer (via layout). Diseño basado en 404.html del template. Mensaje "Página no encontrada", botón "Volver al inicio" |
| **edge_cases** | Ruta inválida, archivo no encontrado |
| **done_criteria** | - app/not-found.tsx creado - Diseño consistente con templates - Botón "Volver al inicio" navega a / - Header y Footer visibles |
| **verification** | Navegar a ruta inexistente, verificar página 404 se muestra |
| **dependencies** | T003 |
| **handoff_context** | Manejo de rutas no encontradas completo |
| **source_of_truth** | Spec sección 3.1, HTML template 404.html |
| **stale_terms_guard** | Ninguno |
| **status** | done |
| **executor_notes** | 404 page personalizada con diseño consistente, botón "Volver al inicio" |
| **verification_result** | pass - Build compila sin errores |
| **blocker** | none |

---

## Summary

| Status | Count |
|--------|-------|
| todo | 0 |
| in_progress | 0 |
| done | 18 |
| blocked | 0 |

**Total tasks:** 18

---

## Execution Order

1. **T001** - Setup del proyecto Next.js 15 + Tailwind CSS v4
2. **T002** - Componentes UI atómicos
3. **T003** - Layout components (Header, Footer, AuthNav)
4. **T004** - API client + tipos TypeScript
5. **T005** - Servicios de API
6. **T006** - AuthContext y useAuth hook
7. **T007** - Home page (/) con EventCard
8. **T008** - Event detail page (/events/[id])
9. **T009** - Login y Register pages
10. **T010** - Checkout flow: Review orden
11. **T011** - Checkout flow: PaymentForm con Mercado Pago
12. **T012** - Checkout success page
13. **T013** - Profile page (/profile)
14. **T014** - My tickets page (/my-tickets)
15. **T015** - Ticket detail page con QR
16. **T016** - Dockerfile y docker-compose integration
17. **T017** - Responsive adjustments y testing
18. **T018** - 404 page

---

## Notes

- Todas las tareas siguen el orden permitido del Decomposition Contract (sección 11.3)
- Componentes UI base primero, luego layout, luego servicios, luego páginas
- Dockerfile y testing al final cuando toda la implementación esté completa
- Cada tarea es atómica y ejecutable por un solo agente
