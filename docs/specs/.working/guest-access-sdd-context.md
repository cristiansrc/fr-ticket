# Shared Context - guest-access

## Current status
**validated-not-executed** - Spec 003 re-validada por spec-validator (veredicto: ready). 9 hallazgos resueltos (F1-F9). Listo para Task Decomposer.

## Canonical artifacts
| Artefacto | Ruta | Estado |
|-----------|------|--------|
| Spec 001 | `docs/specs/increments/001-public-portal-phase1.md` | validated-not-executed |
| Spec 002 | `docs/specs/increments/002-public-portal-phase1-remediation.md` | closed |
| Spec 003 (este) | `docs/specs/increments/003-guest-access.md` | validated-not-executed |
| API Client | `src/services/api-client.ts` | Existe - interceptor global 401 a modificar |
| Auth Context | `src/contexts/AuthContext.tsx` | Existe - sin cambios |
| Providers | `src/app/providers.tsx` | Existe - sin cambios |
| Home Page | `src/app/page.tsx` | Existe - sin cambios |
| Event Detail | `src/app/events/[id]/page.tsx` | Existe - corregir returnUrl en handleBuyClick |
| Checkout Page | `src/app/checkout/[orderId]/page.tsx` | Existe - sin cambios |
| Profile Page | `src/app/profile/page.tsx` | Existe - protección ya implementada en 002 (sin cambios en 003) |
| My Tickets | `src/app/my-tickets/page.tsx` | Existe - protección ya implementada en 002 (sin cambios en 003) |
| My Tickets Detail | `src/app/my-tickets/[orderId]/page.tsx` | Existe - protección ya implementada en 002 (sin cambios en 003) |
| useEvents Hook | `src/hooks/useEvents.ts` | Existe - mejorar manejo de errores |
| API Types | `src/types/api.types.ts` | Existe - actualizar ApiErrorResponse según OpenAPI |
| OpenAPI ms-ticket-user | `projects/ms-ticket-user/src/main/resources/openapi.yaml` | No encontrado en workspace local |
| OpenAPI ms-ticket-management | `projects/ms-ticket-management/src/main/resources/openapi.yaml` | No encontrado en workspace local |

## Artifact evidence
| Artefacto | Endpoint/Path | Resultado observado | Estado |
|-----------|--------------|---------------------|--------|
| `src/services/api-client.ts` | Interceptor de respuesta | Redirige a `/login` para TODOS los 401 (líneas 28-44) | pass - problema identificado |
| `src/services/api-client.ts` | Request interceptor | Agrega Authorization header si existe token (líneas 15-26) | pass - correcto |
| `src/services/api-client.ts` | `getApiErrorMessage` | Usa `data?.message` compatible con nueva estructura OpenAPI | pass - requiere ajuste para details array |
| `src/types/api.types.ts` | `ApiErrorResponse` | Estructura antigua: `code: number`, `details: string`. Debe soportar ambas estructuras (legacy + nueva) | fail - contract drift con OpenAPI |
| `src/app/checkout/[orderId]/page.tsx` | Protección de ruta | Redirige a login si `!isAuthenticated` (líneas 32-37) | pass - correcto |
| `src/app/profile/page.tsx` | Protección de ruta | Redirect explícito implementado en 002 (L15-19) | pass - ya implementado |
| `src/app/my-tickets/page.tsx` | Protección de ruta | Redirect explícito implementado en 002 (L18-22) | pass - ya implementado |
| `src/app/my-tickets/[orderId]/page.tsx` | Protección de ruta | Redirect explícito implementado en 002 (L22-26) | pass - ya implementado |
| `src/app/events/[id]/page.tsx` | Botón comprar | Tiene auth check pero returnUrl incorrecto (L54-58) | pass - requiere corrección en R-004 |
| `src/contexts/AuthContext.tsx` | Auth state | `isAuthenticated: !!token` correcto | pass - sin cambios |
| `src/app/providers.tsx` | Layout | Header recibe `isAuthenticated` correctamente | pass - sin cambios |

## Spec Validator Approval
verdict: ready
reviewed_at: 2026-05-31T14:00:00Z
validator_agent: spec-validator
artifact_set_reviewed: /home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/fr-ticket/docs/specs/increments/003-guest-access.md, /home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/fr-ticket/docs/specs/.working/guest-access-sdd-context.md
summary: Re-validación post-correcciones Spec Remediator. 9 hallazgos (F1-F9) verificados y resueltos. Spec consistente, ACs completos, sin blockers. ApiErrorResponse en modo transición (R-005) correctamente especificado con compatibilidad dual legacy+nueva. OpenAPI files ausentes en workspace documentado como conocido. Listo para descomposición de tareas.
invalidated_by_changes_since: none

## Decisions locked (heredadas de 001 y 002)
- **Stack:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- **Auth:** Login via `POST /v1/ms-ticket-user/auth/login` (Resource Owner Password, fase 1)
- **Gateway URL:** `http://localhost:8180` (desarrollo)
- **Puerto del portal:** 3000
- **Token storage:** `sessionStorage`
- **Rutas del portal:** App Router de Next.js 15
- **Roles:** Solo CUSTOMER para este portal
- **Portal en español:** Los textos de la interfaz se mantienen en español

## Decisions nuevas para 003
- **Interceptor condicional:** Solo redirigir a login por 401 para endpoints privados
- **Endpoints públicos:** `GET /events`, `GET /events/{id}`, `POST /auth/login`, `POST /auth/register`
- **Endpoints privados:** `GET /me`, `PUT /me`, `POST /purchase/checkout`, `GET /users/tickets`, `GET /tickets/qr/{orderId}`
- **Protección de rutas:** Las páginas privadas ya verifican `isAuthenticated` (implementado en 002)
- **Checkout selection:** Preservar selección de ubicación/cantidad en sessionStorage con clave `checkout_pending` durante redirect a login
- **Flujo de compra sin sesión:** Click "Comprar" → guardar selección → redirigir a `/login?returnUrl=/checkout/new?eventId=X&locationId=Y&quantity=Z` → login exitoso → DIRECTO al checkout
- **returnUrl:** Codificar con `encodeURIComponent` para caracteres especiales
- **AUTH_REQUIRED_PATHS matching:** Usar `startsWith()` en vez de `includes()` para evitar falsos positivos
- **Checkout restoration:** Prioridad: URL query params → sessionStorage → error
- **sessionStorage cleanup:** Limpiar `checkout_pending` en: pago exitoso, cancelación, checkout sin datos
- **Login cancel:** Browser back button suficiente para fase 1
- **ApiErrorResponse:** Sincronizar con OpenAPI de ms-ticket-management en modo transición (R-005). Frontend debe soportar ambas estructuras (legacy de ms-ticket-user + nueva de ms-ticket-management)
- **Fallo 401 en públicos:** `getApiErrorMessage` debe usar fallback "No se pudo conectar con el servidor" para 401, no "Email o contraseña incorrectos" (decisión usuario)
- **LocationSelector español:** Traducir "Select Location" → "Seleccionar Ubicación", "Quantity:" → "Cantidad:" como parte de R-004 (decisión usuario)
- **Checkout sin datos:** Mostrar Alert con mensaje "Selección de compra no encontrada. Por favor selecciona un evento e intenta de nuevo." y redirigir con `router.push('/')` (decisión usuario)

## Validator findings
| ID | Severidad | Tipo | Descripción | Estado |
|----|-----------|------|-------------|--------|
| F1 | blocker | contract-drift | Nota #2 prohíbe modificar tipos pero R-005 requiere modificar src/types/api.types.ts | ✅ Corregido |
| F2 | blocker | mechanical | Bloque ## Spec Validator Approval es placeholder vacío | ✅ Completado en re-validación |
| F3 | blocker | contract-drift | Ruta /checkout/new ausente de canonical paths (Sección 8.1) | ✅ Corregido |
| F4 | high | mechanical | OpenAPI files referenciados no existen en disco (estado incorrecto en artifacts) | ✅ Corregido |
| F5 | high | design-decision | getApiErrorMessage devuelve "Email o contraseña incorrectos" para 401 en endpoints públicos | ✅ Resuelto (fallback cambiado a "No se pudo conectar con el servidor") |
| F6 | medium | mechanical | ## Validator findings era placeholder vacío | ✅ Corregido |
| F7 | medium | mechanical | Referencias a líneas de código ligeramente imprecisas (api-client.ts) | ✅ Corregido |
| F8 | medium | design-decision | LocationSelector usa textos en inglés ("Select Location", "Quantity:") | ✅ Resuelto (traducido a español vía R-004) |
| F9 | low | design-decision | Sección 5.3: ambigüedad en mensaje de error al redirigir desde checkout sin datos | ✅ Resuelto (mensaje exacto + router.push) |
| F10-F12 | low/info | documentation | Hallazgos documentales sin impacto en implementación | 📌 Documentado |

**Fuente:** Spec Validator Report (2026-05-31T12:00:00Z) — verdict: `not-ready` → pendiente re-validación

## Resolved findings
- B-001/H-003: Evidence drift corregido (profile/my-tickets ya tienen redirect)
- REV-001: Canonical artifacts alineado con Artifact evidence
- L-001: Placeholder reemplazado por texto concreto
- M-003: Decomposition Contract renombrado a Proposed Task Order
- B-003: Checkout restoration especificado
- H-001: R-003 usa getApiErrorMessage existente
- H-002: AUTH_REQUIRED_PATHS matching con startsWith()
- M-001: sessionStorage cleanup en 3 puntos
- M-002: AC-004.5 aclarado (browser back button)
- L-002: Gateway probado → 401 sin token
- F1: Nota #2 exceptúa api.types.ts para R-005
- F3: /checkout/new agregado a canonical paths
- F4: Estado OpenAPI corregido a "No encontrado en workspace local"
- F5: Fallback 401 cambiado a "No se pudo conectar con el servidor" (decisión usuario)
- F6: Validator findings poblado con tabla de hallazgos
- F7: Referencia de líneas corregida (28-44)
- F8: LocationSelector traducido a español (decisión usuario)
- F9: Sección 5.3 especificada con mensaje exacto + router.push (decisión usuario)

## Open questions
1. ~~¿El Gateway actualmente devuelve 401 para `GET /events` sin token, o devuelve 200?~~ → **RESUELTO: Devuelve 401.** El fix R-001 es **urgente**.
2. ~~¿Se debe implementar un middleware de Next.js para protección de rutas en lugar de protección por página?~~ → **No para fase 1.** Mantener simple con protección por página.

## Stale terms guard
- **Bootstrap:** Prohibido. Usar exclusivamente Tailwind CSS.
- **"Liferay":** Término legacy. Ignorar referencias en OpenAPI de microservicios.
- **"siempre redirigir a login":** Prohibido. Solo redirigir para endpoints privados.
- **Interceptor global de 401:** Prohibido. Debe ser condicional por endpoint.
- **`code` como `number` exclusivo:** Prohibido. ms-ticket-management usa `string`, ms-ticket-user usa `number` (legacy). Frontend debe soportar `string | number`.
- **`details` como `string` exclusivo:** Prohibido. ms-ticket-management usa `ApiErrorDetail[]`, ms-ticket-user usa `string` (legacy). Frontend debe soportar `ApiErrorDetail[] | string`.

## Remediator Progress

### Iteración 1 — Fixes mecánicos (2026-05-30)
| Hallazgo | Tipo | Acción | Resultado |
|----------|------|--------|-----------|
| B-001 / H-003 | `mechanical` | Evidencia actualizada en spec + shared context | `fixed-and-awaiting-validation` |
| REV-001 | `mechanical` | Canonical artifacts alineado | `fixed-and-awaiting-validation` |
| L-001 | `mechanical` | Placeholder corregido | `fixed-and-awaiting-validation` |
| M-003 | `mechanical` | Renombrado a Proposed Task Order | `fixed-and-awaiting-validation` |

### Iteración 2 — Design decisions (2026-05-30)
| Hallazgo | Tipo | Acción | Resultado |
|----------|------|--------|-----------|
| B-003 | `design-decision` | Checkout restoration especificado | `fixed-and-awaiting-validation` |
| H-001 | `design-decision` | R-003 usa getApiErrorMessage | `fixed-and-awaiting-validation` |
| H-002 | `design-decision` | startsWith() en vez de includes() | `fixed-and-awaiting-validation` |
| M-001 | `design-decision` | sessionStorage cleanup en 3 puntos | `fixed-and-awaiting-validation` |
| M-002 | `design-decision` | Browser back button suficiente | `fixed-and-awaiting-validation` |

### Iteración 3 — User decision (2026-05-30)
| Hallazgo | Tipo | Acción | Resultado |
|----------|------|--------|-----------|
| L-002 | `user-decision` | Gateway probado: 401 sin token | `resolved` |

### Iteración 4 — Contract drift descubierto (2026-05-30)
| Hallazgo | Tipo | Acción | Resultado |
|----------|------|--------|-----------|
| R-005 (nuevo) | `contract-drift` | ApiErrorResponse desactualizado vs OpenAPI de ms-ticket-management | `added-to-spec` |

**Nota de transición:** Solo `ms-ticket-management` tiene la nueva estructura. `ms-ticket-user` y otros servicios aún usan la estructura legacy. R-005 especifica que el frontend debe soportar **ambas estructuras** hasta estandarización futura.

**Archivos modificados en remediación:**
- `docs/specs/increments/003-guest-access.md` — R-002, R-003, R-005, §2.1, §3.3, §5.2, §5.3, §6.1, §8 actualizados
- `docs/specs/.working/guest-access-sdd-context.md` — Evidence, decisions, findings actualizados

### Iteración 5 — Corrección post-validación formal (2026-05-31)
| Hallazgo | Tipo | Acción | Resultado |
|----------|------|--------|-----------|
| F1 | `contract-drift` | Nota #2 corregida: exceptúa api.types.ts para R-005 | `fixed-and-awaiting-validation` |
| F3 | `contract-drift` | /checkout/new agregado a canonical paths (Sección 8.1) | `fixed-and-awaiting-validation` |
| F4 | `mechanical` | Estado OpenAPI en artifacts corregido a "No encontrado" | `fixed-and-awaiting-validation` |
| F6 | `mechanical` | Validator findings poblado con tabla de hallazgos | `fixed-and-awaiting-validation` |
| F7 | `mechanical` | Referencia de líneas corregida (29-43 → 28-44) | `fixed-and-awaiting-validation` |
| F5 | `design-decision` | Fallback 401 cambiado a "No se pudo conectar con el servidor" | `fixed-and-awaiting-validation` |
| F8 | `design-decision` | LocationSelector traducido a español + AC-004.6 agregado | `fixed-and-awaiting-validation` |
| F9 | `design-decision` | Sección 5.3: mensaje exacto + Alert + router.push('/') | `fixed-and-awaiting-validation` |
| F2 | `mechanical` | Bloque ## Spec Validator Approval completado en re-validación | `fixed` |

## Next action
1. ✅ **9 hallazgos resueltos:** F1, F2, F3, F4, F5, F6, F7, F8, F9
2. **Task Decomposer** — Crear task board en `docs/specs/tasks/003-guest-access-task-board.md`
3. **Después de implementación:** Final validation y cierre
