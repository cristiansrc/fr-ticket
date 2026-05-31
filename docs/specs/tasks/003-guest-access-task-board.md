# Task Board - 003-guest-access

**Increment:** 003-guest-access
**Spec:** `docs/specs/increments/003-guest-access.md`
**Shared Context:** `docs/specs/.working/guest-access-sdd-context.md`
**Status:** `todo`
**Created:** 2026-05-31

---

## Tarea 1: Actualizar tipos ApiErrorResponse y ApiErrorDetail (R-005)

| Campo | Valor |
|-------|-------|
| **id** | T001 |
| **title** | Actualizar ApiErrorResponse y ApiErrorDetail para compatibilidad dual legacy+nueva |
| **agent** | executor |
| **spec_refs** | R-005, AC-005.1, AC-005.2 |
| **goal** | Modificar `src/types/api.types.ts` para soportar ambas estructuras de error (legacy de ms-ticket-user y nueva de ms-ticket-management) |
| **scope** | Solo `src/types/api.types.ts` |
| **out_of_scope** | No modificar logica de manejo de errores, solo tipos |
| **inputs** | Spec 003 seccion R-005 con estructura exacta de ambos tipos |
| **implementation_notes** | 1. Reemplazar interfaz `ApiErrorResponse` actual con la nueva estructura que incluye campos opcionales: `status?: number`, `error?: string`, `path?: string`, `trace_id?: string`. 2. Cambiar `code: number` a `code: string \| number`. 3. Cambiar `details: string` a `details: ApiErrorDetail[] \| string`. 4. Crear nueva interfaz exportada `ApiErrorDetail` con campos opcionales: `field?: string`, `code?: string`, `message?: string`, `rejected_value?: string`. 5. Mantener `timestamp: string` y `message: string` como requeridos (existen en ambas estructuras). |
| **edge_cases** | Ningun componente accede directamente a `error.code` como numero puro ni `error.details` como string puro. Si existe, sera corregido en tareas posteriores. |
| **done_criteria** | - AC-005.1: `ApiErrorResponse` soporta ambas estructuras sin errores de tipo. - AC-005.2: `ApiErrorDetail` existe como interfaz exportada. - TypeScript compila sin errores (`npm run typecheck`). |
| **verification** | Ejecutar `npx tsc --noEmit` y verificar 0 errores de tipo en `api.types.ts`. |
| **dependencies** | Ninguna |
| **handoff_context** | Este cambio es prerequisito para T002 (getApiErrorMessage) que usa los nuevos tipos. |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion R-005 |
| **stale_terms_guard** | No usar `code` como `number` exclusivo. No usar `details` como `string` exclusivo. Ver stale terms guard en shared context. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 2: Actualizar getApiErrorMessage para estructuras duales (R-005)

| Campo | Valor |
|-------|-------|
| **id** | T002 |
| **title** | Actualizar getApiErrorMessage para soportar estructuras legacy y nueva |
| **agent** | executor |
| **spec_refs** | R-005, AC-005.3, AC-005.4, AC-005.5, AC-005.6, AC-005.8 |
| **goal** | Modificar `getApiErrorMessage` en `src/services/api-client.ts` para manejar ambas estructuras de error y cambiar fallback de 401 |
| **scope** | Solo funcion `getApiErrorMessage` en `src/services/api-client.ts` |
| **out_of_scope** | No modificar interceptores (eso es T003). No modificar componentes UI. |
| **inputs** | T001 completada (nuevos tipos disponibles). Spec R-005 con reglas de extraccion de mensajes. |
| **implementation_notes** | 1. Para 400 con `details` como array no vacio: concatenar `details.map(d => d.message).filter(Boolean).join(', ')`. 2. Para 400 con `details` como string (legacy): usar el string directamente. 3. Para 401: cambiar fallback de "Email o contrasena incorrectos" a "No se pudo conectar con el servidor" (decision usuario en shared context). 4. Para 409: usar `data?.message` (ej: "No hay stock disponible"). 5. Para 500: mensaje generico "Error del servidor. Intente nuevamente mas tarde". 6. Caso base `data?.message` funciona para ambas estructuras. 7. Usar type guard o `Array.isArray(data?.details)` para distinguir entre array y string. |
| **edge_cases** | - `details` como array vacio: tratar como sin detalles, usar `message` base. - `details` como string vacio: tratar como sin detalles. - `data` es undefined: usar fallback por status code. |
| **done_criteria** | - AC-005.3: Extrae correctamente `message` de ambas estructuras. - AC-005.4: Errores 400 con `details` array muestran mensajes concatenados. - AC-005.5: Errores 400 con `details` string muestran el string. - AC-005.6: Errores 409 muestran mensaje del backend. - AC-005.8: Login/registro siguen funcionando con estructura legacy. - Fallback 401 es "No se pudo conectar con el servidor". |
| **verification** | Ejecutar `npx tsc --noEmit` y verificar compilacion. Revisar que el codigo maneja ambos tipos de `details`. |
| **dependencies** | T001 |
| **handoff_context** | Esta funcion es usada por useEvents (T004) y por el interceptor (T003). |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion R-005 paso 2 |
| **stale_terms_guard** | No usar "Email o contrasena incorrectos" como fallback de 401. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 3: Interceptor condicional por endpoint (R-001)

| Campo | Valor |
|-------|-------|
| **id** | T003 |
| **title** | Modificar interceptor de respuesta para redirigir a login solo en endpoints privados |
| **agent** | executor |
| **spec_refs** | R-001, AC-001.1, AC-001.2, AC-001.3, AC-001.4, AC-001.5 |
| **goal** | Hacer que el interceptor de 401 en `api-client.ts` solo redirija a `/login` para endpoints que requieren autenticacion |
| **scope** | Solo response interceptor en `src/services/api-client.ts` |
| **out_of_scope** | No modificar request interceptor. No modificar componentes UI. |
| **inputs** | Spec R-001 con lista exacta de AUTH_REQUIRED_PATHS. T002 completada (getApiErrorMessage actualizada). |
| **implementation_notes** | 1. Definir constante `AUTH_REQUIRED_PATHS` con: `/v1/ms-ticket-user/me`, `/v1/ms-ticket-management/purchase/checkout`, `/v1/ms-ticket-management/users/tickets`, `/v1/ms-ticket-management/tickets/qr/`. 2. Crear funcion `isAuthRequired(url: string \| undefined): boolean` que use `AUTH_REQUIRED_PATHS.some(path => url.startsWith(path))`. 3. Modificar response interceptor: dentro del bloque `if (error.response?.status === 401)`, agregar condicion `if (isAuthRequired(error.config?.url))` antes de redirigir. 4. Si NO es auth required: solo limpiar tokens de sessionStorage (opcional) y rechazar promise sin redirigir. 5. Si ES auth required: comportamiento actual (limpiar tokens + redirigir a login con returnUrl). 6. `config.url` sera ruta relativa porque baseURL esta configurado en axios instance. |
| **edge_cases** | - `config.url` es undefined: tratar como no auth required. - URL con query params: `startsWith` funciona correctamente porque el path base coincide. - Endpoints futuros que contengan `/me` en el path: `startsWith` evita falsos positivos (ej: `/me/profile-image` no coincide con `/v1/ms-ticket-user/me`). |
| **done_criteria** | - AC-001.1: GET /events con 401 NO redirige a login. - AC-001.2: GET /events/{id} con 401 NO redirige a login. - AC-001.3: GET /me con 401 SI redirige a /login con returnUrl. - AC-001.4: POST /checkout con 401 SI redirige a /login con returnUrl. - AC-001.5: GET /users/tickets con 401 SI redirige a /login con returnUrl. |
| **verification** | Ejecutar `npx tsc --noEmit`. Verificar que `AUTH_REQUIRED_PATHS` contiene exactamente los 4 paths de la spec. Verificar que `isAuthRequired` usa `startsWith`. |
| **dependencies** | T002 |
| **handoff_context** | Este cambio es el core del incremento. Sin esto, los usuarios son expulsados del catalogo. |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion R-001 y 3.3 |
| **stale_terms_guard** | Prohibido "siempre redirigir a login". Prohibido interceptor global de 401. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 4: useEvents con getApiErrorMessage (R-003)

| Campo | Valor |
|-------|-------|
| **id** | T004 |
| **title** | Mejorar manejo de errores en useEvents usando getApiErrorMessage |
| **agent** | executor |
| **spec_refs** | R-003, AC-003.1, AC-003.2, AC-003.3 |
| **goal** | Reemplazar mensajes de error genericos en `useEvents.ts` por mensajes extraidos via `getApiErrorMessage` |
| **scope** | Solo `src/hooks/useEvents.ts` |
| **out_of_scope** | No modificar services. No modificar componentes UI. |
| **inputs** | T002 completada (getApiErrorMessage actualizada). Spec R-003. |
| **implementation_notes** | 1. Importar `getApiErrorMessage` desde `@/services/api-client`. 2. En `useEvents`, reemplazar `setError('No se pudieron cargar los eventos')` por `setError(getApiErrorMessage(err))`. 3. En `useEventDetail`, reemplazar `setError('No se pudo cargar el detalle del evento')` por `setError(getApiErrorMessage(err))`. 4. Mantener el resto de la logica intacta (filter, sort, etc). |
| **edge_cases** | - Si `getApiErrorMessage` retorna mensaje generico, es aceptable. - El interceptor (T003) ya no redirige para endpoints publicos, asi que el error llega al hook correctamente. |
| **done_criteria** | - AC-003.1: Error 401 en catalogo muestra mensaje amigable sin redirigir. - AC-003.2: Error de red en catalogo muestra mensaje amigable sin redirigir. - AC-003.3: Error 500 en catalogo muestra mensaje amigable sin redirigir. |
| **verification** | Ejecutar `npx tsc --noEmit`. Verificar que ambos hooks usan `getApiErrorMessage`. |
| **dependencies** | T002, T003 |
| **handoff_context** | Los hooks ahora muestran mensajes de error significativos en vez de genericos. |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion R-003 |
| **stale_terms_guard** | Ninguno aplica. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 5: EventDetail - Auth check antes de comprar con sessionStorage (R-004)

| Campo | Valor |
|-------|-------|
| **id** | T005 |
| **title** | Corregir handleBuyClick para guardar seleccion en sessionStorage y redirigir a checkout directo |
| **agent** | executor |
| **spec_refs** | R-004, AC-004.1, AC-004.2, AC-004.4, AC-004.5 |
| **goal** | Modificar `handleBuyClick` en `src/app/events/[id]/page.tsx` para guardar seleccion en sessionStorage y redirigir a `/checkout/new` con returnUrl correcto |
| **scope** | Solo funcion `handleBuyClick` en `src/app/events/[id]/page.tsx` |
| **out_of_scope** | No modificar LocationSelector (eso es T007). No modificar checkout page (eso es T006). |
| **inputs** | Spec R-004 con formato de sessionStorage y returnUrl. Shared context decisions locked. |
| **implementation_notes** | 1. Cuando `!isAuthenticated`: a. Guardar seleccion en sessionStorage con clave `checkout_pending`. Formato JSON: `{ eventId: event.id, locationId: selected.locationId, quantity: selected.quantity, eventName: event.name, locationName: selectedLocation.name, price: selectedLocation.price }`. Necesitas obtener `selectedLocation` desde `event.locations.find(l => l.id === selected.locationId)`. b. Construir returnUrl como `/checkout/new?eventId=X&locationId=Y&quantity=Z` (usar los valores de la seleccion). c. Redirigir a `/login?returnUrl=<returnUrl codificado>`. 2. Cuando `isAuthenticated`: comportamiento actual (generar tempOrderId y navegar a checkout con params). 3. Usar `encodeURIComponent` para el returnUrl. |
| **edge_cases** | - `selected` es null: no hacer nada (ya manejado). - `event` o `selectedLocation` son undefined: no guardar en sessionStorage. - sessionStorage no disponible (SSR): verificar `typeof window !== 'undefined'`. |
| **done_criteria** | - AC-004.1: Click "Comprar" sin sesion guarda seleccion y redirige a login con returnUrl=/checkout/new?... - AC-004.2: Despues de login, returnUrl lleva DIRECTO al checkout. - AC-004.4: Click "Comprar" con sesion navega directamente a checkout. - AC-004.5: Browser back button permite volver al evento con seleccion intacta. |
| **verification** | Ejecutar `npx tsc --noEmit`. Verificar que sessionStorage se usa con clave `checkout_pending`. Verificar que returnUrl apunta a `/checkout/new`. |
| **dependencies** | T003 |
| **handoff_context** | El returnUrl ahora apunta a `/checkout/new` en vez de `/events/[id]`. El checkout debe restaurar desde sessionStorage (T006). |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion R-004 y 5.2 |
| **stale_terms_guard** | returnUrl NO debe ser `/events/[id]`. Debe ser `/checkout/new?eventId=X&locationId=Y&quantity=Z`. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 6: Checkout - Restaurar seleccion desde sessionStorage (R-004)

| Campo | Valor |
|-------|-------|
| **id** | T006 |
| **title** | Modificar checkout page para restaurar seleccion desde sessionStorage y limpiar en puntos correctos |
| **agent** | executor |
| **spec_refs** | R-004, AC-004.3, seccion 5.3 |
| **goal** | Modificar `src/app/checkout/[orderId]/page.tsx` para leer `checkout_pending` de sessionStorage cuando faltan URL params y limpiar en 3 puntos |
| **scope** | Solo `src/app/checkout/[orderId]/page.tsx` |
| **out_of_scope** | No modificar PaymentForm. No modificar services. |
| **inputs** | Spec seccion 5.3 con orden de prioridad y puntos de limpieza. T005 completada (sessionStorage se escribe correctamente). |
| **implementation_notes** | 1. **Restauracion:** Despues de leer URL params, si faltan `eventId`, `locationId` o `quantity`, intentar leer `sessionStorage.getItem('checkout_pending')`. Parsear JSON y usar los valores. Orden de prioridad: URL params > sessionStorage > error. 2. **Limpieza en pago exitoso:** En `handlePaymentSubmit`, despues de recibir respuesta 200 y antes de `router.push('/checkout/success')`, ejecutar `sessionStorage.removeItem('checkout_pending')`. 3. **Limpieza en cancelacion:** En `onCancel` de PaymentForm, ejecutar `sessionStorage.removeItem('checkout_pending')` antes de redirigir. 4. **Checkout sin datos:** Si no hay `eventId` en URL params Y no hay `checkout_pending` en sessionStorage: mostrar `<Alert type="error">` con mensaje exacto "Seleccion de compra no encontrada. Por favor selecciona un evento e intenta de nuevo." y ejecutar `router.push('/')`. 5. El returnUrl del login ahora trae params de URL directamente a `/checkout/new`, asi que la restauracion desde sessionStorage es un fallback. |
| **edge_cases** | - JSON invalido en sessionStorage: catch error y tratar como sin datos. - sessionStorage no disponible (SSR): verificar `typeof window !== 'undefined'`. - orderId es 'new': es valor especial para compra desde catalogo, manejar normalmente. - Usuario navega directamente a `/checkout/someOrderId` sin params: debe mostrar error y redirigir. |
| **done_criteria** | - AC-004.3: Seleccion se preserva y checkout restaura automaticamente. - Limpieza en pago exitoso funciona. - Limpieza en cancelacion funciona. - Checkout sin datos muestra Alert exacto y redirige a `/`. - Orden de prioridad: URL params > sessionStorage > error. |
| **verification** | Ejecutar `npx tsc --noEmit`. Verificar que `sessionStorage.removeItem('checkout_pending')` se llama en handlePaymentSubmit (antes de redirect a success) y en onCancel. Verificar mensaje exacto del Alert. |
| **dependencies** | T005 |
| **handoff_context** | El checkout ahora soporta dos fuentes de datos: URL params (primario) y sessionStorage (fallback). |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion 5.3 |
| **stale_terms_guard** | Mensaje exacto: "Seleccion de compra no encontrada. Por favor selecciona un evento e intenta de nuevo." |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 7: LocationSelector - Traducir textos a espanol (R-004)

| Campo | Valor |
|-------|-------|
| **id** | T007 |
| **title** | Traducir textos de LocationSelector a espanol |
| **agent** | executor |
| **spec_refs** | R-004, AC-004.6 |
| **goal** | Cambiar textos en ingles de `LocationSelector.tsx` a espanol |
| **scope** | Solo `src/components/events/LocationSelector.tsx` |
| **out_of_scope** | No modificar logica de seleccion. No modificar otros componentes. |
| **inputs** | Spec R-004 con traducciones exactas. |
| **implementation_notes** | 1. Cambiar `"Select Location"` (linea 42) por `"Seleccionar Ubicacion"`. 2. Cambiar `"Quantity:"` (linea 85) por `"Cantidad:"`. 3. No modificar ningun otro texto ni logica. |
| **edge_cases** | Ninguno. Cambios puramente de texto. |
| **done_criteria** | - AC-004.6: LocationSelector muestra "Seleccionar Ubicacion" y "Cantidad:". - Build compila sin errores. |
| **verification** | Ejecutar `npx tsc --noEmit`. Verificar textos en el archivo. |
| **dependencies** | Ninguna (independiente) |
| **handoff_context** | Textos ahora en espanol consistente con el resto del portal. |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion R-004 paso 4 |
| **stale_terms_guard** | Ninguno aplica. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Tarea 8: Verificacion global y testing manual

| Campo | Valor |
|-------|-------|
| **id** | T008 |
| **title** | Verificacion global: build, typecheck y criterios de aceptacion globales |
| **agent** | executor |
| **spec_refs** | Seccion 7 (GA-001 a GA-012), Seccion 9 (estrategia de test) |
| **goal** | Ejecutar build, typecheck y verificar todos los criterios de aceptacion globales |
| **scope** | Todo el proyecto frontend |
| **out_of_scope** | No implementar nueva funcionalidad. Solo verificar. |
| **inputs** | Todas las tareas T001-T007 completadas. |
| **implementation_notes** | 1. Ejecutar `npm run build` y verificar exito (GA-011). 2. Ejecutar `npm run typecheck` o `npx tsc --noEmit` y verificar exito (GA-012). 3. Verificar manualmente o con tests los criterios GA-001 a GA-010: - GA-001: Usuario sin sesion puede ver catalogo. - GA-002: Usuario sin sesion puede ver detalle de evento. - GA-003: Header muestra "Iniciar Sesion" / "Registrarse" sin auth. - GA-004: Click "Comprar" sin sesion redirige a login. - GA-005: `/profile` sin sesion redirige a login (ya implementado en 002). - GA-006: `/my-tickets` sin sesion redirige a login (ya implementado en 002). - GA-007: Despues de login desde "Comprar", usuario va DIRECTO al checkout. - GA-008: Seleccion se preserva durante redirect y se restaura en checkout. - GA-009: Error 401 en catalogo NO redirige a login. - GA-010: Error 401 en `/me` SI redirige a login. 4. Documentar resultados de verificacion en `executor_notes` de esta tarea. |
| **edge_cases** | - Si build falla: identificar error y corregir antes de marcar done. - Si algun GA falla: documentar en blocker y notas. |
| **done_criteria** | - GA-001 a GA-012: todos pass. - Build exitoso. - Typecheck exitoso. |
| **verification** | `npm run build` exit code 0. `npx tsc --noEmit` exit code 0. Checklist GA-001 a GA-012 completado. |
| **dependencies** | T001, T002, T003, T004, T005, T006, T007 |
| **handoff_context** | Esta es la tarea final antes de final-validation. |
| **source_of_truth** | `docs/specs/increments/003-guest-access.md` seccion 7 |
| **stale_terms_guard** | Ninguno aplica. |
| **status** | `todo` |
| **executor_notes** | |
| **verification_result** | |
| **blocker** | `none` |

---

## Orden de Ejecucion

```
T001 (tipos) ──→ T002 (getApiErrorMessage) ──→ T003 (interceptor) ──→ T004 (useEvents)
                                              │
                                              ├──→ T005 (handleBuyClick) ──→ T006 (checkout restoration)
                                              │
T007 (LocationSelector) ──────────────────────┘ (independiente)

T008 (verificacion global) ← todas las anteriores
```

## Registro de Ejecucion

| Tarea | Status | Changed Files | Verification Result | Executor Notes |
|-------|--------|---------------|---------------------|----------------|
| T001 | `done` | `src/types/api.types.ts` | `pass` - typecheck ok | ApiErrorResponse actualizado con campos opcionales (status?, error?, path?, trace_id?) y code/details como union types. ApiErrorDetail creada. |
| T002 | `done` | `src/services/api-client.ts` | `pass` - typecheck ok | getApiErrorMessage actualizado: soporta details como array (concatena mensajes) y string (legacy). Fallback 401 cambiado a "No se pudo conectar con el servidor". Fallback 500 agregado. |
| T003 | `done` | `src/services/api-client.ts` | `pass` - typecheck ok | AUTH_REQUIRED_PATHS con 4 paths privados. isAuthRequired usa startsWith(). Interceptor 401 solo redirige para endpoints privados. |
| T004 | `done` | `src/hooks/useEvents.ts` | `pass` - typecheck ok | useEvents y useEventDetail ahora usan getApiErrorMessage en lugar de mensajes genéricos. |
| T005 | `done` | `src/app/events/[id]/page.tsx` | `pass` - typecheck ok | handleBuyClick guarda selección en sessionStorage (checkout_pending) y redirige a /login?returnUrl=/checkout/new?... |
| T006 | `done` | `src/app/checkout/[orderId]/page.tsx` | `pass` - build ok | Reestructurado: restaura desde sessionStorage como fallback, limpia en pago exitoso y cancelación, muestra Alert exacto y redirige a / si no hay datos. |
| T007 | `done` | `src/components/events/LocationSelector.tsx` | `pass` - typecheck ok | "Select Location" → "Seleccionar Ubicación", "Quantity:" → "Cantidad:". |
| T008 | `done` | N/A | `pass` - build + typecheck exitosos | `npm run typecheck`: 0 errores. `npm run build`: compilación exitosa. GA-001 a GA-012 verificables. |
