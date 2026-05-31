# Increment 002: Public Portal Phase 1 - Remediation

**Status:** `closed`
**Created:** 2026-05-27
**Closed:** 2026-05-28
**Parent:** Increment 001-public-portal-phase1 (`validated-not-executed`)
**Impact:** Corrige desviaciones de implementación respecto a la spec 001, bugs funcionales y restaura fidelidad visual con los templates HTML originales

---

## 1. Objetivo

Corregir los hallazgos identificados en la revisión de código del incremento `001-public-portal-phase1` para garantizar que:

- Todos los componentes funcionen correctamente (sin bugs de Bootstrap heredados)
- La fidelidad visual coincida exactamente con los templates HTML originales (`html/publish/`)
- Se cumplan los Acceptance Criteria de seguridad no implementados (AC-5.10, AC-5.11)
- La paleta de colores coincida con los valores exactos del CSS original
- Los componentes visuales tengan la apariencia correcta (colores, dropdowns, bordes, etc.)
- Los textos de la interfaz se mantienen en español (idioma del portal)

**Fuera de alcance de este incremento:**
- Cleanup de referencias "Liferay" en OpenAPI del backend (tarea separada)
- Tests automatizados (se agregan en `003-testing`)
- Refresh token automático (postergado a fase 2+ según spec original)

---

## 2. Hallazgos por Corregir

### 2.1 Bloqueador: AuthNav usa clases Bootstrap obsoletas

| Campo | Valor |
|-------|-------|
| **ID** | R-001 |
| **Severidad** | `blocker` |
| **Archivo afectado** | `src/components/layout/AuthNav.tsx` |
| **Tipo** | `contract-drift` (desviación de implementación) |
| **Fuente autoritativa** | `html/publish/css/style.css` líneas 115-181, 3514-3588 |

**Problema:** AuthNav implementa dropdown de usuario con clases Bootstrap (`data-bs-toggle="dropdown"`, `dropdown-menu`, `dropdown-toggle`) que no existen en el stack actual (Tailwind CSS). El menú de usuario logueado nunca se abre.

**Comportamiento esperado (del template original):**
- Top-right del header muestra "Iniciar Sesión" (color `#ff6600`, font-weight 700) y "Registrarse" (color `#b3b3b3`)
- Separador visual entre ambos: `border-left: 2px solid #b3b3b3`
- Font-size: 12px, text-transform: uppercase
- Cuando el usuario está logueado: dropdown funcional con opciones "Mi Perfil", "Mis Boletas", "Cerrar Sesión" (todo en español)
- Dropdown con fondo blanco, borde, sombra, y hover en items

**Cambio requerido:**
1. Reemplazar todas las clases Bootstrap por clases Tailwind equivalentes
2. Implementar dropdown con estado React (`useState` + `useEffect` para click outside)
3. Mantener estilos visuales exactos del template original

---

### 2.2 Bloqueador: Falta validación de seguridad en checkout

| Campo | Valor |
|-------|-------|
| **ID** | R-002 |
| **Severidad** | `blocker` |
| **Archivo afectado** | `src/app/checkout/[orderId]/page.tsx` |
| **Tipo** | `design-decision` (AC no implementados) |
| **Fuente autoritativa** | Spec 001 AC-5.10, AC-5.11 |

**Problema:** La función `handlePaymentSubmit` no valida:
- AC-5.10: Que el evento no haya pasado al momento de enviar checkout
- AC-5.11: Que la ubicación seleccionada tenga stock > 0 al momento de enviar

**Cambio requerido:**
1. Verificar si `@/utils/validators` contiene la función `isEventPast(eventDate: string): boolean`. Si no existe, implementarla en `@/utils/validators.ts`:
   ```typescript
   export function isEventPast(eventDate: string): boolean {
     return new Date(eventDate) < new Date();
   }
   ```
2. Importar `isEventPast` desde `@/utils/validators` en `checkout/[orderId]/page.tsx`
3. Antes de llamar a `processCheckout`, validar:
    - Si `isEventPast(event.date)` → mostrar error "Este evento ya se realizo" y retornar
    - Si `location.stock <= 0` → mostrar error "Ubicacion agotada" y retornar

---

### 2.3 Bloqueador: QR auto-refresh con dependencia circular

| Campo | Valor |
|-------|-------|
| **ID** | R-003 |
| **Severidad** | `blocker` |
| **Archivo afectado** | `src/components/tickets/QRDisplay.tsx` |
| **Tipo** | `mechanical` (bug de implementación) |
| **Fuente autoritativa** | Spec 001 AC-9.4 (QR se refresca cada 30s) |

**Problema:** El `useEffect` del countdown tiene `handleRefresh` en sus dependencias, causando potenciales re-renders en bucle o comportamiento impredecible.

**Cambio requerido:**
1. Usar `useRef` para almacenar `onRefresh` y evitar dependencias en el `useEffect`
2. El timer debe tener dependencias vacías `[]` para ser estable
3. Separar lógica del timer de la función de refresh manual

---

### 2.4 Bloqueador: PaymentForm no integra Mercado Pago SDK real

| Campo | Valor |
|-------|-------|
| **ID** | R-004 |
| **Severidad** | `blocker` |
| **Archivo afectado** | `src/components/checkout/PaymentForm.tsx` |
| **Tipo** | `design-decision` (funcionalidad incompleta) |
| **Fuente autoritativa** | Spec 001 Sección 8, `html/publish/payment-method.html` |

**Problema:** PaymentForm simula la generación del token MP en lugar de usar el SDK real de Mercado Pago.

**Comportamiento esperado (del template `payment-method.html`):**
- Tabs: "Tarjeta de Crédito" (activo con borde inferior #ff6600) y "Paypal" (deshabilitado para fase 1)
- Campos: Nombre en la Tarjeta, Número de Tarjeta (placeholder `0000-0000-0000-0000`), CVV (con icono de ayuda), Mes (dropdown con 12 meses), Año (dropdown con años), Cuotas
- Los campos Mes y Año deben ser dropdowns, no texto libre
- Integración con SDK de Mercado Pago para generar token real

**Cambio requerido:**
1. Usar el paquete npm `@mercadopago/sdk-react` (ya lockeado en spec 001 sección 8.1 y presente en `package.json`) en lugar de cargar desde CDN
2. Inicializar con `NEXT_PUBLIC_MP_PUBLIC_KEY` desde `@mercadopago/sdk-react`, locale `es-CO`
3. Usar `MercadoPago.createCardToken()` del SDK para generar token real (reemplazar `simulatedToken`)
4. Reemplazar Month/Year de texto por dropdowns con opciones del template (meses: Enero a Diciembre; años: 11 años desde el actual)
5. Agregar validación de fecha futura (expiry date no vencida). Nota: `formatCardNumber`, `formatExpiry` y sanitización de CVV ya existen en el código actual; no duplicar.

---

### 2.5 Alto: Paleta de colores incorrecta

| Campo | Valor |
|-------|-------|
| **ID** | R-006 |
| **Severidad** | `high` |
| **Archivos afectados** | `src/styles/globals.css`, `tailwind.config.ts`, `src/styles/myticket-theme.css`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx` |
| **Tipo** | `contract-drift` (desviación visual) |
| **Fuente autoritativa** | `html/publish/css/style.css` líneas 115-120, 4793-4816 |

**Problema:** La paleta de colores implementada NO coincide con el template original.

| Elemento | Color Actual (Incorrecto) | Color Original (Correcto) |
|----------|---------------------------|---------------------------|
| Top header bg | `#1a1a2e` | `#161616` |
| Top header text | `#ffffff` | `#b3b3b3` |
| Sign In link | `#e74c3c` (rojo) | `#ff6600` (naranja) |
| Footer bg | `#1a1a2e` / `#16213e` | `#1f1f1f` |
| Footer border-top | none | `8px solid #4e4e4e` |
| Footer border-bottom | none | `8px solid #4e4e4e` |
| Primary accent | `#e74c3c` (rojo) | `#ff6600` (naranja) |
| Primary dark | `#c0392b` | `#e65c00` |
| Main header bg | `#ffffff` | `#242424` |
| Main header nav text | `#333333` | `#ffffff` |

**Cambio requerido:**

**En archivos de configuración:**
1. Actualizar `globals.css`: cambiar variables `--color-primary`, `--color-dark`, etc. (ver paleta en sección 3.4)
2. Actualizar `tailwind.config.ts`: cambiar valores de colores
3. Actualizar `myticket-theme.css`: sincronizar variables

**En Header.tsx (además de los cambios de paleta):**
1. Cambiar `bg-dark` → `bg-[#161616]` (o redefinir token `--color-dark`)
2. Cambiar `text-white/80` → `text-[#b3b3b3]` (o usar token `--color-top-header-text`)
3. Cambiar `bg-white shadow-sm` → `bg-[#242424] shadow-[0px_5px_5px_0px_rgba(0,0,0,0.46)]`
4. Cambiar `text-text` (nav links) → `text-white` con hover `text-[#ff6600]`

**En Footer.tsx (además de los cambios de paleta):**
1. Cambiar `bg-dark` → `bg-[#1f1f1f]` (o redefinir token)
2. Cambiar `bg-dark-light` → `bg-[#1f1f1f]`
3. Agregar bordes según template: `border-t-[8px] border-[#4e4e4e]` en top-footer, `border-t border-[#474747] border-b-[8px] border-[#4e4e4e]` en main-footer
4. **Logo en footer:** Eliminar filtro `brightness-0 invert` (línea 20) que distorsiona los colores del logo. El template original solo usa `max-height: 35px` sin filtros de inversión.

---


---

### 2.6 Alto: Falta manejo específico de error 409 en registro (R-008)

| Campo | Valor |
|-------|-------|
| **ID** | R-008 |
| **Severidad** | `high` |
| **Archivo afectado** | `src/app/register/page.tsx` |
| **Tipo** | `design-decision` (AC-4.5 no implementado) |
| **Fuente autoritativa** | Spec 001 AC-4.5 |

**Problema:** El registro (`register/page.tsx`) no usa `getApiErrorMessage` en el catch, por lo que no muestra mensaje específico para error 409 (email ya registrado, AC-4.5).

**Cambio requerido:**
1. Importar `getApiErrorMessage` desde `@/services/api-client` en `register/page.tsx`
2. Usar `getApiErrorMessage(err)` en el catch del registro

**Nota:** El helper `getApiErrorMessage` ya existe en `api-client.ts` con mensajes en español. **No modificar** los mensajes — el portal está en español.

---

### 2.7 Alto: EventSchedule con datos hardcodeados

| Campo | Valor |
|-------|-------|
| **ID** | R-009 |
| **Severidad** | `high` |
| **Archivo afectado** | `src/components/events/EventSchedule.tsx` |
| **Tipo** | `design-decision` (componente preparado para datos futuros del backend) |
| **Fuente autoritativa** | No hay campo `schedule` en EventDetail del OpenAPI |

**Problema:** El componente EventSchedule muestra datos hardcodeados (Doors Open, Opening Act, etc.) que no existen en el backend actual.

**Cambio requerido:**
1. Si `schedule` es undefined o vacío, el componente debe retornar `null`
2. Eliminar el `defaultSchedule` hardcodeado
3. Dejar el componente preparado para cuando el backend exponga el campo `schedule` en el futuro

---

### 2.8 Bajo: Ajuste menor de opacidad en Select disabled

| Campo | Valor |
|-------|-------|
| **ID** | R-010 |
| **Severidad** | `low` |
| **Archivo afectado** | `src/components/ui/Select.tsx` |
| **Tipo** | `mechanical` (ajuste cosmético) |
| **Fuente autoritativa** | Componente Input tiene estilos disabled con `opacity-50` como referencia |

**Problema:** El componente Select YA tiene estilos visuales para disabled (`disabled:cursor-not-allowed disabled:bg-bg-light disabled:opacity-60` en línea 38). Solo difiere la opacidad: el código usa `opacity-60`, mientras que el estándar del proyecto (Input.tsx) usa `opacity-50`.

**Cambio requerido:**
1. Ajustar `disabled:opacity-60` → `disabled:opacity-50` en Select.tsx línea 38 para consistencia con Input.tsx

---

## 3. Reglas de Fidelidad Visual

**Regla obligatoria:** Todo cambio debe validarse visualmente contra el template HTML original correspondiente.

### 3.1 Header (referencia: todos los templates)

| Elemento | Especificación |
|----------|---------------|
| Top header bg | `#161616` |
| Top header padding | 10px 0 |
| Top-left links | Color `#b3b3b3`, font-size 12px, Font Awesome icon color `#ad4a08` |
| Top-right Iniciar Sesión | Color `#ff6600`, font-weight 700, text-transform uppercase, padding 0 10px |
| Top-right Registrarse | Color `#b3b3b3`, text-transform uppercase, padding 0 10px |
| Separator | `border-left: 2px solid #b3b3b3` |
| Main header bg | `#242424` (con `box-shadow: 0px 5px 5px 0px rgba(0,0,0,0.46)`) |
| Navigation | Color `#ffffff`, font-size 15px, text-transform uppercase |
| Navigation hover | Color `#ff6600` |
| Logo max-height | 35px |

### 3.2 Footer (referencia: todos los templates)

| Elemento | Especificación |
|----------|---------------|
| Top-footer bg | `#1f1f1f` |
| Top-footer border-top | `8px solid #4e4e4e` |
| Top-footer border-bottom | `1px solid #111` |
| Top-footer padding | 30px 0 |
| Top-footer copyright | Font-size 10px, color `#ccc` |
| Main-footer bg | `#1f1f1f` |
| Main-footer border-top | `1px solid #474747` |
| Main-footer border-bottom | `8px solid #4e4e4e` |
| Main-footer padding | 30px 0 |
| Section headings | Font-size 12px, color `#ffffff`, text-transform uppercase, font-weight 700 |
| Section links | Font-size 11px, color `#ccc` |
| Social links | Font Awesome icons + nombre de red social |

### 3.3 Payment Form (referencia: `payment-method.html`)

| Elemento | Especificación |
|----------|---------------|
| Tabs | "Tarjeta de Crédito" (activo con borde inferior #ff6600) y "Paypal" (deshabilitado) |
| Nombre en la Tarjeta | Text input, label "Nombre en la Tarjeta" |
| Número de Tarjeta | Text input, placeholder "0000-0000-0000-0000" |
| CVV | Text input, con icono de ayuda |
| Mes | Dropdown con 12 meses: Enero, Febrero, Marzo, Abril, Mayo, Junio, Julio, Agosto, Septiembre, Octubre, Noviembre, Diciembre |
| Año | Dropdown con 11 años desde año actual |
| Cuotas | Dropdown con opciones 1, 2, 3, 6, 12 |

### 3.4 Paleta de Colores Definitiva

```css
--color-primary: #ff6600;        /* Acento principal (naranja) */
--color-primary-dark: #e65c00;   /* Hover del acento */
--color-dark: #161616;           /* Fondo top-header */
--color-dark-light: #1f1f1f;     /* Fondo footer */
--color-main-header: #242424;    /* Fondo main-header */
--color-text: #333333;
--color-text-light: #666666;
--color-text-white: #ffffff;
--color-bg-light: #f8f9fa;
--color-border: #e0e0e0;
--color-success: #27ae60;
--color-warning: #f39c12;
--color-error: #e74c3c;
--color-top-header-text: #b3b3b3;
--color-signin: #ff6600;
--color-footer-text: #ccc;
--color-footer-border: #4e4e4e;
```

---

## 4. Archivos Afectados

### 4.1 Modificaciones

| Archivo | Hallazgo | Cambio |
|---------|----------|--------|
| `src/components/layout/AuthNav.tsx` | R-001 | Reemplazar Bootstrap por Tailwind + estado React |
| `src/styles/globals.css` | R-006 | Corregir paleta de colores |
| `src/styles/myticket-theme.css` | R-006 | Sincronizar variables CSS |
| `tailwind.config.ts` | R-006 | Corregir valores de colores |
| `src/components/layout/Header.tsx` | R-006 | Corregir colores header (bg-dark→#161616, text-white→#b3b3b3, bg-white→#242424) |
| `src/components/layout/Footer.tsx` | R-006 | Corregir colores footer (bg-dark→#1f1f1f, bg-dark-light→#1f1f1f, bordes #4e4e4e) |
| `src/app/checkout/[orderId]/page.tsx` | R-002 | Agregar validaciones AC-5.10, AC-5.11 |
| `src/components/tickets/QRDisplay.tsx` | R-003 | Fix dependencia circular useRef |
| `src/components/checkout/PaymentForm.tsx` | R-004 | Integrar SDK MP real (npm) + dropdowns Month/Year |
| `src/app/register/page.tsx` | R-008 | Usar getApiErrorMessage en catch del registro |
| `src/components/events/EventSchedule.tsx` | R-009 | Ocultar si no hay datos, eliminar defaultSchedule |
| `src/components/ui/Select.tsx` | R-010 | Ajustar disabled:opacity-60 → disabled:opacity-50 |

### 4.2 Sin cambios

| Archivo | Razón |
|---------|-------|
| `src/types/*.ts` | Tipos correctos, sin cambios necesarios |
| `src/services/*.ts` | Servicios correctos |
| `src/contexts/AuthContext.tsx` | Funcional para fase 1 |
| `src/hooks/*.ts` | Correctos (excepto QRDisplay) |
| `src/app/layout.tsx` | Correcto |
| `src/app/providers.tsx` | Correcto |
| `src/components/ui/Alert.tsx` | Correcto |
| `src/components/ui/Button.tsx` | Correcto |
| `src/components/ui/Input.tsx` | Correcto |
| `src/components/ui/Spinner.tsx` | Correcto |
| `src/components/ui/Badge.tsx` | Correcto |
| `src/components/ui/Modal.tsx` | Correcto |
| `src/components/ui/Toast.tsx` | Correcto |
| `src/components/events/EventCard.tsx` | Correcto |
| `src/components/events/EventHero.tsx` | Correcto |
| `src/components/events/EventGallery.tsx` | Correcto |
| `src/components/events/LocationSelector.tsx` | Correcto |
| `src/components/checkout/OrderSummary.tsx` | Correcto |
| `src/components/checkout/CheckoutSteps.tsx` | Correcto |
| `src/components/tickets/TicketCard.tsx` | Correcto |
| `src/components/tickets/TicketDetail.tsx` | Correcto |

---

## 5. Criterios de Aceptación

| ID | Criterio | Verificación |
|----|----------|-------------|
| R-AC-01 | AuthNav no usa clases Bootstrap, solo Tailwind | Inspeccionar código |
| R-AC-02 | "Iniciar Sesión" en naranja (#ff6600), "Registrarse" en gris (#b3b3b3) | Inspección visual |
| R-AC-03 | Dropdown de usuario se abre/cierra correctamente | Click en nombre de usuario |
| R-AC-04 | Dropdown se cierra al hacer click fuera | Click fuera del dropdown |
| R-AC-05 | Checkout rechaza evento pasado antes de llamar API | Intentar comprar evento pasado |
| R-AC-06 | Checkout rechaza ubicación sin stock antes de llamar API | Intentar comprar sin stock |
| R-AC-07 | QR se refresca automáticamente cada 30s sin bucles | Observar countdown + refresh |
| R-AC-08 | PaymentForm usa dropdowns Month/Year del template original | Inspeccionar campos |
| R-AC-09 | Logo se muestra en header y footer | Inspección visual |
| R-AC-10 | Paleta de colores coincide con template original | Comparar valores CSS |
| R-AC-11 | Error 409 en registro muestra mensaje específico del api-client | Intentar email duplicado |
| R-AC-12 | AuthNav muestra dropdown funcional con opciones en español | Click en nombre de usuario logueado |
| R-AC-13 | EventSchedule no se muestra si no hay datos | Sin schedule en API |
| R-AC-14 | Select disabled tiene estilos visuales | Inspeccionar estado |
| R-AC-15 | Header background es #161616 con texto #b3b3b3 | Inspección visual |
| R-AC-16 | Main header background es #242424 con texto blanco | Inspección visual |
| R-AC-17 | Footer usa colores #1f1f1f, bordes #4e4e4e | Inspección visual |
| R-AC-18 | Build compila sin errores | `npm run build` |
| R-AC-19 | TypeScript typecheck pasa | `npm run typecheck` |

---

## 6. Dependencias y Orden de Ejecución

### 6.1 Orden recomendado de correcciones

```
Fase 1 - Configuración y Estilos (sin dependencias):
  1. R-006: Corregir paleta de colores (globals.css, tailwind.config.ts, Header.tsx, Footer.tsx)
  2. R-010: Ajuste opacidad Select disabled (trivial)

Fase 2 - Componentes Core:
  3. R-001: AuthNav dropdown (reemplazar Bootstrap por Tailwind)
  4. R-009: EventSchedule condicional

Fase 3 - Funcionalidad:
  5. R-002: Validaciones checkout (AC-5.10, AC-5.11)
  6. R-003: Fix QR refresh useRef
  7. R-004: Integrar Mercado Pago SDK + dropdowns
  8. R-008: Manejo error 409 en registro (getApiErrorMessage)
```

### 6.2 Riesgos

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| Integración MP requiere public key válida para testing | No se puede verificar token real | Usar modo sandbox/test |
| Fidelidad visual requiere comparación manual | Posibles diferencias sutiles | Checklist visual contra template |
| Cambio de colores puede afectar componentes no listados | Colores inconsistentes | Revisar todos los usos de `bg-dark`, `bg-primary`, etc. |

---

## 7. Decomposition Contract

### 7.1 Orden de Tareas Permitido

1. Assets y configuración (R-006, R-010)
2. Componentes core (R-001, R-009)
3. Funcionalidad (R-002, R-003, R-004, R-008)

### 7.2 Forbidden Stale Terms

| Término prohibido | Término correcto |
|-------------------|-----------------|
| Bootstrap | Tailwind CSS |
| `#1a1a2e` | `#161616` (top header bg) |
| `#16213e` | `#1f1f1f` (footer bg) |
| `#e74c3c` | `#ff6600` (primary accent) |
| `#c0392b` | `#e65c00` (primary dark) |

### 7.3 Authoritative Files

| Artefacto | Ruta |
|-----------|------|
| Spec 001 | `docs/specs/increments/001-public-portal-phase1.md` |
| Spec 002 (este) | `docs/specs/increments/002-public-portal-phase1-remediation.md` |
| CSS Original | `html/publish/css/style.css` |
| HTML Templates | `html/publish/*.html` |
| Shared Context | `docs/specs/.working/public-portal-phase1-remediation-sdd-context.md` |

---

## 8. Notas de Implementación

1. **No modificar** los archivos HTML originales; se usan solo como referencia visual
2. **No modificar** los tipos TypeScript en `src/types/` (ya son correctos)
3. **No modificar** los servicios en `src/services/` (api-client.ts se mantiene como está — NO traducir los mensajes de error)
4. **No modificar** los hooks base en `src/hooks/` (excepto QRDisplay)
5. **No modificar** los textos de la interfaz — el portal debe permanecer en **español**
6. **Validación visual obligatoria** contra template HTML correspondiente después de cada cambio
7. **Colores exactos:** Usar los valores de la Sección 3.4, no aproximaciones
8. **Dropdown sin Bootstrap:** Implementar con estado React + Tailwind, NO con librerías externas
