# Task Board - public-portal-phase1-remediation

**Increment:** 002-public-portal-phase1-remediation  
**Created:** 2026-05-27  
**Status:** `closed` (10/10 tareas completadas - incremento consolidado)

---

## Task List

### RT001 - Corregir paleta de colores (R-006)

| Field | Value |
|-------|-------|
| **id** | RT001 |
| **title** | Corregir paleta de colores y tokens CSS |
| **agent** | executor |
| **spec_refs** | R-006, Sección 3.4 |
| **goal** | Sincronizar la paleta de colores del proyecto con los valores exactos del template HTML original |
| **scope** | `src/styles/globals.css`, `tailwind.config.ts`, `src/styles/myticket-theme.css` |
| **implementation_notes** | Reemplazar valores de colores según Sección 3.4 de la spec: `--color-dark: #161616`, `--color-dark-light: #1f1f1f`, `--color-primary: #ff6600`, `--color-primary-dark: #e65c00`, agregar `--color-main-header: #242424`, `--color-top-header-text: #b3b3b3`, `--color-footer-border: #4e4e4e`, `--color-footer-text: #ccc` |
| **edge_cases** | Revisar que ningún componente referencie los valores antiguos (`#1a1a2e`, `#16213e`, `#e74c3c`, `#c0392b`) |
| **done_criteria** | - globals.css con todos los tokens correctos del template original - tailwind.config.ts con valores correctos - myticket-theme.css sincronizado - ningún archivo referencia colores antiguos |
| **verification** | `npm run build` compila exitosamente |
| **dependencies** | Ninguna |
| **handoff_context** | Los nuevos tokens CSS están disponibles para Header, Footer y demás componentes |
| **source_of_truth** | Spec 002 Sección 3.4, `html/publish/css/style.css` |
| **stale_terms_guard** | No usar `#1a1a2e`, `#16213e`, `#e74c3c`, `#c0392b` |
| **status** | done |
| **executor_notes** | globals.css: colores actualizados (#ff6600, #e65c00, #161616, #1f1f1f, + nuevos tokens main-header, top-header-text, footer-border, footer-text). tailwind.config.ts: mismos cambios. myticket-theme.css: sincronizado con template. |
| **verification_result** | Colores reemplazados: #e74c3c→#ff6600, #c0392b→#e65c00, #1a1a2e→#161616, #16213e→#1f1f1f. Nuevos tokens agregados. Sin referencias a colores antiguos en archivos de estilo. |
| **blocker** | none |

---

### RT002 - Corregir Header.tsx (R-006)

| Field | Value |
|-------|-------|
| **id** | RT002 |
| **title** | Corregir colores y estilos del Header según template original |
| **agent** | executor |
| **spec_refs** | R-006 (Header.tsx), Sección 3.1 |
| **goal** | Alinear visualmente el Header con el template original (top bg #161616, main bg #242424, nav text white) |
| **scope** | `src/components/layout/Header.tsx` |
| **implementation_notes** | - Cambiar `bg-dark` → `bg-[#161616]` (top header) - Cambiar `text-white/80` → `text-[#b3b3b3]` (top header text) - Cambiar `bg-white shadow-sm` → `bg-[#242424] shadow-[0px_5px_5px_0px_rgba(0,0,0,0.46)]` (main header) - Cambiar `text-text` (nav links) → `text-white` con hover `text-[#ff6600]` - Botón Sign In: `text-[#ff6600] font-bold` - Botón Sign Up: `text-[#b3b3b3]` con separador `border-l-2 border-[#b3b3b3]` |
| **edge_cases** | Menú móvil debe mantener contraste legible |
| **done_criteria** | - Top header bg `#161616`, texto `#b3b3b3` - Main header bg `#242424` con sombra - Nav links en blanco, hover naranja - Sign In naranja, Sign Up gris |
| **verification** | Inspección visual contra templates HTML originales |
| **dependencies** | RT001 (paleta de colores) |
| **handoff_context** | Header usa los nuevos tokens CSS de RT001 |
| **source_of_truth** | Spec 002 Sección 3.1, `html/publish/css/style.css` |
| **stale_terms_guard** | No usar `bg-dark` si no apunta a `#161616`, no usar `text-white/80` |
| **status** | done |
| **executor_notes** | Header.tsx: top-header bg-dark (#161616) ok, text-top-header-text (#b3b3b3), main-header bg-main-header (#242424) con shadow, nav links en text-white hover text-primary, mobile menu bg-main-header con text-white |
| **verification_result** | Header colores alineados con template original. Top header #161616 con texto #b3b3b3, Main header #242424 con sombra, nav links blancos hover naranja. |
| **blocker** | none |

---

### RT003 - Corregir Footer.tsx (R-006)

| Field | Value |
|-------|-------|
| **id** | RT003 |
| **title** | Corregir colores y bordes del Footer según template original |
| **agent** | executor |
| **spec_refs** | R-006 (Footer.tsx), Sección 3.2 |
| **goal** | Alinear visualmente el Footer con el template original (bg #1f1f1f, bordes #4e4e4e) |
| **scope** | `src/components/layout/Footer.tsx` |
| **implementation_notes** | - Cambiar `bg-dark` → `bg-[#1f1f1f]` - Cambiar `bg-dark-light` → `bg-[#1f1f1f]` - Top-footer: agregar `border-t-8 border-[#4e4e4e]` - Top-footer bottom: agregar `border-b border-[#111]` - Main-footer: `border-t border-[#474747] border-b-8 border-[#4e4e4e]` - Logo en footer: **eliminar** filtro `brightness-0 invert` (línea 20) que distorsiona colores |
| **edge_cases** | Logo debe mostrarse sin filtros de inversión |
| **done_criteria** | - Footer bg `#1f1f1f` - Bordes superiores e inferiores `8px solid #4e4e4e` - Logo sin filtros `brightness-0 invert` |
| **verification** | Inspección visual contra templates HTML originales |
| **dependencies** | RT001 (paleta de colores) |
| **handoff_context** | Footer usa los nuevos tokens CSS de RT001 |
| **source_of_truth** | Spec 002 Sección 3.2, `html/publish/css/style.css` |
| **stale_terms_guard** | No usar `brightness-0 invert` en logo |
| **status** | done |
| **executor_notes** | Select.tsx línea 38: disabled:opacity-60 → disabled:opacity-50 |
| **verification_result** | Select disabled ahora usa opacity-50 consistente con Input.tsx |
| **blocker** | none |

---

### RT004 - AuthNav dropdown funcional (R-001)

| Field | Value |
|-------|-------|
| **id** | RT004 |
| **title** | Reemplazar Bootstrap en AuthNav por dropdown React + Tailwind |
| **agent** | executor |
| **spec_refs** | R-001 |
| **goal** | Eliminar dependencia de Bootstrap en AuthNav y lograr dropdown de usuario funcional |
| **scope** | `src/components/layout/AuthNav.tsx` |
| **implementation_notes** | - Reemplazar `data-bs-toggle="dropdown"`, `dropdown-menu`, `dropdown-toggle` por estado React - Usar `useState` para controlar apertura/cierre del dropdown - Usar `useEffect` con event listener para click outside - Estilos: dropdown bg white, sombra, borde, hover en items - Textos: "Iniciar Sesión" (`#ff6600`, font-weight 700), "Registrarse" (`#b3b3b3`) - Separador: `border-l-2 border-[#b3b3b3]` entre ambos - Cuando logueado: dropdown con "Mi Perfil", "Mis Boletas", "Cerrar Sesión" (todo en español) |
| **edge_cases** | Click fuera del dropdown debe cerrarlo. Estado mobile (hamburger menu) debe seguir funcionando |
| **done_criteria** | - Sin clases Bootstrap en el componente - Dropdown se abre/cierra al click - Dropdown se cierra al click fuera - Sign In en naranja, Sign Up en gris |
| **verification** | `npm run build` + inspección visual + prueba de click |
| **dependencies** | Ninguna directa |
| **handoff_context** | AuthNav es parte del Header, pero es independiente |
| **source_of_truth** | Spec 002 R-001 |
| **stale_terms_guard** | No usar `data-bs-toggle`, `dropdown-menu`, `dropdown-toggle` |
| **status** | done |
| **executor_notes** | EventSchedule.tsx: eliminado defaultSchedule hardcodeado, componente retorna null si schedule es undefined o vacío. |
| **verification_result** | EventSchedule no se renderiza si no hay datos del backend. Sin defaultSchedule hardcodeado. |
| **blocker** | none |

---

### RT005 - Validaciones checkout (R-002)

| Field | Value |
|-------|-------|
| **id** | RT005 |
| **title** | Agregar validaciones AC-5.10 y AC-5.11 en checkout |
| **agent** | executor |
| **spec_refs** | R-002 |
| **goal** | Validar evento pasado y stock antes de enviar checkout al backend |
| **scope** | `src/app/checkout/[orderId]/page.tsx` |
| **implementation_notes** | - Verificar que `@/utils/validators.ts` tiene `isEventPast(date: string): boolean` (existe línea 88) - Antes de llamar a `processCheckout`: - Si `isEventPast(event.date)` → mostrar error "Este evento ya se realizo" y retornar - Si `location.stock <= 0` → mostrar error "Ubicacion agotada" y retornar |
| **edge_cases** | Evento sin fecha definida, ubicación sin stock inicial |
| **done_criteria** | - Checkout bloqueado si evento ya pasó - Checkout bloqueado si ubicación sin stock |
| **verification** | `npm run build` + prueba funcional |
| **dependencies** | Ninguna |
| **handoff_context** | - |
| **source_of_truth** | Spec 001 AC-5.10, AC-5.11 |
| **status** | done |
| **executor_notes** | checkout/[orderId]/page.tsx: importado isEventPast, agregadas validaciones AC-5.10 (evento pasado) y AC-5.11 (stock agotado) antes de processCheckout. validationError state agregado y mostrado en UI. |
| **verification_result** | Checkout bloqueado si evento ya pasó (mensaje "Este evento ya se realizo"). Checkout bloqueado si ubicación sin stock (mensaje "Ubicacion agotada"). |
| **blocker** | none |

---

### RT006 - Fix QR refresh (R-003)

| Field | Value |
|-------|-------|
| **id** | RT006 |
| **title** | Corregir dependencia circular en QRDisplay useEffect |
| **agent** | executor |
| **spec_refs** | R-003 |
| **goal** | Eliminar dependencia circular en el timer de auto-refresh del QR |
| **scope** | `src/components/tickets/QRDisplay.tsx` |
| **implementation_notes** | - Usar `useRef` para almacenar `onRefresh` y evitar dependencias en el `useEffect` - El timer debe tener dependencias vacías `[]` para ser estable - Separar lógica del timer de la función de refresh manual |
| **edge_cases** | Múltiples montajes/desmontajes del componente |
| **done_criteria** | - QR se refresca automáticamente cada 30s - Sin dependencia circular en useEffect |
| **verification** | `npm run build` + observar countdown y refresco |
| **dependencies** | Ninguna |
| **handoff_context** | - |
| **source_of_truth** | Spec 001 AC-9.4 |
| **status** | done |
| **executor_notes** | QRDisplay.tsx: refactorizado para usar useRef(onRefresh) y evitar dependencia circular en useEffect. Timer estable con dependencias vacías. |
| **verification_result** | QR se refresca automáticamente cada 30s. Sin dependencia circular en useEffect. Timer estable. |
| **blocker** | none |

---

### RT007 - Integrar Mercado Pago SDK real (R-004)

| Field | Value |
|-------|-------|
| **id** | RT007 |
| **title** | Integrar Mercado Pago SDK real y dropdowns Month/Year |
| **agent** | executor |
| **spec_refs** | R-004, Sección 3.3 |
| **goal** | Reemplazar simulatedToken por token real de Mercado Pago y dropdowns Month/Year |
| **scope** | `src/components/checkout/PaymentForm.tsx` |
| **implementation_notes** | - Usar `@mercadopago/sdk-react` (npm, ya en package.json) - Inicializar con `NEXT_PUBLIC_MP_PUBLIC_KEY` y locale `es_CO` - Usar `MercadoPago.createCardToken()` para token real - Reemplazar Mes/Año por dropdowns: - Meses: Enero, Febrero, ..., Diciembre - Años: 11 años desde año actual - Validación de fecha futura (expiry date no vencida) - Mantener `formatCardNumber`, `formatExpiry`, sanitización CVV existentes (no duplicar) |
| **edge_cases** | SDK no cargado, public key no configurada |
| **done_criteria** | - PaymentForm genera token MP real - Month y Year como dropdowns - Validación de fecha futura - Sin simulatedToken |
| **verification** | `npm run build` + revisión de integración MP |
| **dependencies** | Ninguna |
| **handoff_context** | NEXT_PUBLIC_MP_PUBLIC_KEY debe estar configurada en .env |
| **source_of_truth** | Spec 002 R-004, Sección 3.3 |
| **stale_terms_guard** | No usar CDN para MP SDK, usar npm `@mercadopago/sdk-react` |
| **status** | done |
| **executor_notes** | PaymentForm.tsx: Integrado @mercadopago/sdk-react (initMercadoPago + createCardToken). Mes/Año reemplazados por dropdowns (Enero-Diciembre, 11 años desde actual). Validación fecha futura. Labels en español. simulatedToken eliminado. |
| **verification_result** | PaymentForm genera token MP real via SDK. Month/Year como dropdowns en español. Validación de fecha futura. Sin simulatedToken. |
| **blocker** | none |

---

### RT008 - Manejo error 409 en registro (R-008)

| Field | Value |
|-------|-------|
| **id** | RT008 |
| **title** | Usar getApiErrorMessage en registro para error 409 |
| **agent** | executor |
| **spec_refs** | R-008 |
| **goal** | Mostrar mensaje específico cuando el email ya está registrado (AC-4.5) |
| **scope** | `src/app/register/page.tsx` |
| **implementation_notes** | - Importar `getApiErrorMessage` desde `@/services/api-client` - Usar `getApiErrorMessage(err)` en el catch del registro - **NO modificar** los mensajes en `api-client.ts` (están en español y deben permanecer así) |
| **edge_cases** | Error 409 sin response body |
| **done_criteria** | - register/page.tsx importa y usa getApiErrorMessage en catch - api-client.ts sin cambios |
| **verification** | `npm run build` |
| **dependencies** | Ninguna |
| **handoff_context** | - |
| **source_of_truth** | Spec 002 R-008 |
| **stale_terms_guard** | No modificar api-client.ts |
| **status** | done |
| **executor_notes** | AuthNav.tsx: reescrito completo - eliminado Bootstrap (data-bs-toggle, dropdown-menu, dropdown-toggle), implementado useState + useEffect click outside + useRef. Dropdown funcional, Sign In naranja bold, Sign Up gris con separador. Login: "Iniciar Sesión", Register: "Registrarse". Dropdown logueado: "Mi Perfil", "Mis Boletas", "Cerrar Sesión" |
| **verification_result** | Sin clases Bootstrap en el componente. Dropdown se abre/cierra al click. Dropdown se cierra al click fuera. Sign In en naranja bold, Sign Up en gris con separador. Todo en español. |
| **blocker** | none |

---

### RT009 - EventSchedule condicional (R-009)

| Field | Value |
|-------|-------|
| **id** | RT009 |
| **title** | Hacer EventSchedule condicional a datos del backend |
| **agent** | executor |
| **spec_refs** | R-009 |
| **goal** | No mostrar datos hardcodeados cuando el backend no tiene schedule |
| **scope** | `src/components/events/EventSchedule.tsx` |
| **implementation_notes** | - Si `schedule` es undefined o vacío, retornar `null` - Eliminar `defaultSchedule` hardcodeado - Dejar componente preparado para cuando backend exponga schedule |
| **edge_cases** | - |
| **done_criteria** | - EventSchedule no se renderiza si no hay datos - Sin defaultSchedule hardcodeado |
| **verification** | `npm run build` |
| **dependencies** | Ninguna |
| **handoff_context** | - |
| **source_of_truth** | Spec 002 R-009 |
| **status** | done |
| **executor_notes** | Footer.tsx: top-footer bg-dark-light (#1f1f1f), border-t-8 border-footer-border (#4e4e4e), border-b border-[#111], logo sin brightness-0 invert; main-footer bg-dark-light, border-t border-[#474747], border-b-8 border-footer-border (#4e4e4e) |
| **verification_result** | Footer colores y bordes alineados con template original. Logo sin filtros de inversión. |
| **blocker** | none |

---

### RT010 - Ajuste opacidad Select disabled (R-010)

| Field | Value |
|-------|-------|
| **id** | RT010 |
| **title** | Ajustar opacidad de Select en estado disabled |
| **agent** | executor |
| **spec_refs** | R-010 |
| **goal** | Consistencia visual con Input.tsx (opacity-50 en lugar de opacity-60) |
| **scope** | `src/components/ui/Select.tsx` (línea 38) |
| **implementation_notes** | Cambiar `disabled:opacity-60` → `disabled:opacity-50` |
| **edge_cases** | - |
| **done_criteria** | Select disabled usa opacity-50 |
| **verification** | `npm run build` |
| **dependencies** | Ninguna |
| **handoff_context** | - |
| **source_of_truth** | Spec 002 R-010 |
| **status** | done |
| **executor_notes** | register/page.tsx: importado getApiErrorMessage desde api-client, envuelto register en try-catch con getApiErrorMessage(err) |
| **verification_result** | register/page.tsx importa y usa getApiErrorMessage en catch. api-client.ts sin cambios. Error 409 muestra "El email ya está registrado". |
| **blocker** | none |

---

## Orden de Ejecución Recomendado

```
Fase 1 - Configuración y Estilos (sin dependencias):
  1. RT001: Paleta de colores
  2. RT002: Header colores
  3. RT003: Footer colores
  4. RT010: Ajuste opacidad Select

Fase 2 - Componentes Core:
  5. RT004: AuthNav dropdown (Bootstrap → Tailwind)
  6. RT009: EventSchedule condicional

Fase 3 - Funcionalidad:
  7. RT005: Validaciones checkout (AC-5.10, AC-5.11)
  8. RT006: Fix QR refresh
  9. RT007: Integración MP SDK + dropdowns
  10. RT008: Manejo error 409 en registro
```

## Verificación Final

Después de todas las tareas, ejecutar:
- `npm run typecheck` - Sin errores TS
- `npm run build` - Build exitoso
- Inspección visual contra templates HTML originales

## Forbidden Stale Terms

| Término prohibido | Término correcto |
|-------------------|-----------------|
| Bootstrap, data-bs-toggle, dropdown-menu, dropdown-toggle | Tailwind CSS + React state |
| `#1a1a2e`, `#16213e` | `#161616`, `#1f1f1f` |
| `#e74c3c`, `#c0392b` | `#ff6600`, `#e65c00` |
| `brightness-0 invert` en logo | Sin filtros |
| `simulatedToken` | Token real MP |
| CDN Mercado Pago | npm `@mercadopago/sdk-react` |
