# Graph Report - fr-ticket  (2026-05-31)

## Corpus Check
- 133 files · ~254,818 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 882 nodes · 1255 edges · 77 communities (68 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87f5d298`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 31|Community 31]]
- [[_COMMUNITY_Community 32|Community 32]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 38|Community 38]]
- [[_COMMUNITY_Community 39|Community 39]]
- [[_COMMUNITY_Community 40|Community 40]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 46|Community 46]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]

## God Nodes (most connected - your core abstractions)
1. `Task List` - 20 edges
2. `useAuth()` - 18 edges
3. `compilerOptions` - 17 edges
4. `Increment 001: Public Portal Phase 1` - 16 edges
5. `What You Must Do When Invoked` - 16 edges
6. `/graphify` - 15 edges
7. `Spinner()` - 13 edges
8. `Shared Context - guest-access` - 13 edges
9. `$()` - 12 edges
10. `r()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Plugin()` --calls--> `$()`  [INFERRED]
  html/publish/js/bootstrap.js → html/publish/js/jquery-3.2.0.min.js
- `getTargetFromTrigger()` --calls--> `$()`  [INFERRED]
  html/publish/js/bootstrap.js → html/publish/js/jquery-3.2.0.min.js
- `ScrollSpy()` --calls--> `$()`  [INFERRED]
  html/publish/js/bootstrap.js → html/publish/js/jquery-3.2.0.min.js
- `ya()` --calls--> `r()`  [INFERRED]
  html/publish/js/jquery-3.2.0.min.js → html/publish/js/jquery.imagemapster.min.js
- `g()` --calls--> `j()`  [INFERRED]
  html/publish/js/jquery-3.2.0.min.js → html/publish/js/jquery.scrolling-tabs.min.js

## Import Cycles
- None detected.

## Communities (77 total, 9 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (48): HomePage(), LoginForm(), LoginFormProps, RegisterForm(), RegisterFormProps, MONTHS, PaymentFormProps, useEvents() (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (46): AuthContext, AuthContextType, useAuth(), UseCheckoutReturn, useTicketQR(), UseTicketQRReturn, useUserTickets(), UseUserTicketsReturn (+38 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (33): CheckoutSteps(), CheckoutStepsProps, steps, OrderSummary(), OrderSummaryProps, PaymentForm(), EventCard(), EventCardProps (+25 more)

### Community 3 - "Community 3"
Cohesion: 0.07
Nodes (31): $a(), B(), Ea(), fb(), g(), ga(), ha(), hb() (+23 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (7): ajaxConvert(), ajaxHandleResponses(), defaultDisplay(), doAnimation(), done(), findInputs(), fixDefaultChecked()

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (35): For --cluster-only, For git commit hook, For /graphify add, For /graphify explain, For /graphify path, For /graphify query, For native CLAUDE.md integration, For --update (incremental re-extraction) (+27 more)

### Community 6 - "Community 6"
Cohesion: 0.06
Nodes (34): 10. Observabilidad, 11. Notas de Implementacion, 1. Objetivo, 2.1 Lo que YA funciona correctamente, 2.2 Problema identificado, 2.3 Escenarios posibles, 2. Análisis del Comportamiento Actual, 3.1 Estrategia: Interceptor condicional por endpoint (+26 more)

### Community 7 - "Community 7"
Cohesion: 0.06
Nodes (33): dependencies, axios, embla-carousel-react, @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @fortawesome/free-regular-svg-icons, @fortawesome/free-solid-svg-icons, @fortawesome/react-fontawesome (+25 more)

### Community 8 - "Community 8"
Cohesion: 0.07
Nodes (28): 1. Objetivo, 2.1 Bloqueador: AuthNav usa clases Bootstrap obsoletas, 2.2 Bloqueador: Falta validación de seguridad en checkout, 2.3 Bloqueador: QR auto-refresh con dependencia circular, 2.4 Bloqueador: PaymentForm no integra Mercado Pago SDK real, 2.5 Alto: Paleta de colores incorrecta, 2.6 Alto: Falta manejo específico de error 409 en registro (R-008), 2.7 Alto: EventSchedule con datos hardcodeados (+20 more)

### Community 9 - "Community 9"
Cohesion: 0.12
Nodes (24): addEvent(), allStylesLoaded(), attach(), cached(), Font(), FontFamily(), generateFromVML(), getFont() (+16 more)

### Community 10 - "Community 10"
Cohesion: 0.08
Nodes (24): Execution Order, Notes, Summary, T001 - Setup del proyecto Next.js 15 + Tailwind CSS v4, T002 - Componentes UI atómicos (Button, Input, Select, Alert, Spinner, Badge, Modal, Toast), T003 - Layout components (Header, Footer, AuthNav) y app/layout.tsx, T003 - Layout components (Header, Footer, AuthNav) y app/layout.tsx, T004 - API client (Axios config + interceptors) y tipos TypeScript (+16 more)

### Community 11 - "Community 11"
Cohesion: 0.11
Nodes (15): clearMenus(), getParent(), getTargetFromTrigger(), Plugin(), ScrollSpy(), $(), hasVml(), activate() (+7 more)

### Community 12 - "Community 12"
Cohesion: 0.23
Nodes (22): a(), c(), d(), e(), f(), g(), h(), hasCanvas() (+14 more)

### Community 13 - "Community 13"
Cohesion: 0.08
Nodes (23): 1. Validación de Tareas del Task Board (RT001-RT010), 2. Validación de Hallazgos (R-001 a R-010), 3. Validación de Acceptance Criteria (R-AC-01 a R-AC-19), 4. Verificación de Stale Terms, 5. Verificación de Regresión, 6. Archivos Verificados, 7. Observaciones Menores (No Blockers), 8. Recomendación para Consolidación en Master Spec (+15 more)

### Community 14 - "Community 14"
Cohesion: 0.09
Nodes (22): Artifacts Reviewed, Búsqueda de referencias residuales, Cambios Respecto a la Última Validación, Consistency Verification Summary, Criterios adicionales confirmados, Finding F1 — `medium` — Inconsistencia: nombres de meses en PaymentForm (Español vs Inglés) ✅ RESUELTO, Finding F2 — `medium` — Inconsistencia: etiquetas del dropdown AuthNav (Español puro vs Bilingüe) ✅ RESUELTO, Finding F3 — `medium` — Mensajes de error en checkout especificados en inglés (R-002) ✅ RESUELTO (+14 more)

### Community 15 - "Community 15"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 16 - "Community 16"
Cohesion: 0.14
Nodes (12): B(), C(), f(), j(), k(), l(), n(), o() (+4 more)

### Community 17 - "Community 17"
Cohesion: 0.11
Nodes (18): Artifact evidence, Canonical artifacts, Current status, Decisions locked (heredadas de 001 y 002), Decisions nuevas para 003, Iteración 1 — Fixes mecánicos (2026-05-30), Iteración 2 — Design decisions (2026-05-30), Iteración 3 — User decision (2026-05-30) (+10 more)

### Community 18 - "Community 18"
Cohesion: 0.12
Nodes (16): Artifacts Reviewed, Endpoint Consistency Matrix, Finding 1 — `mechanical` — Spec status is `draft`, Finding 2 — `mechanical` — Shared context `Validator findings` is stale, Finding 3 — `contract-drift` — Architecture docs reference wrong ticket endpoint path, Finding 4 — `contract-drift` — Context Map EventStatus enum diverges from OpenAPI, Finding 5 — `design-decision` — CheckoutResponse `status` field has no defined enum, Finding 6 — `mechanical` — Spec section numbering: duplicate `2.3` (+8 more)

### Community 19 - "Community 19"
Cohesion: 0.16
Nodes (10): metadata, openSans, LayoutContent(), Providers(), AuthProvider(), AuthNav(), AuthNavProps, Footer() (+2 more)

### Community 20 - "Community 20"
Cohesion: 0.12
Nodes (15): Forbidden Stale Terms, Orden de Ejecución Recomendado, RT001 - Corregir paleta de colores (R-006), RT002 - Corregir Header.tsx (R-006), RT003 - Corregir Footer.tsx (R-006), RT004 - AuthNav dropdown funcional (R-001), RT005 - Validaciones checkout (R-002), RT006 - Fix QR refresh (R-003) (+7 more)

### Community 21 - "Community 21"
Cohesion: 0.13
Nodes (14): Arquitectura, Autenticadas (requieren login), Desarrollo local, Docker, Estado, Flujo de Compra, fr-ticket - Portal Publico de Venta de Boletas, Funcionalidades (+6 more)

### Community 22 - "Community 22"
Cohesion: 0.15
Nodes (12): Canonical artifacts, Current status, Decisions locked (heredadas de 001), Decisions nuevas para 002, Hallazgos de revisión de código (fuente: Planner), Next action, Shared Context - public-portal-phase1-remediation, Spec Validator Approval (Post-Implementation) (+4 more)

### Community 23 - "Community 23"
Cohesion: 0.17
Nodes (11): Orden de Ejecucion, Registro de Ejecucion, Tarea 1: Actualizar tipos ApiErrorResponse y ApiErrorDetail (R-005), Tarea 2: Actualizar getApiErrorMessage para estructuras duales (R-005), Tarea 3: Interceptor condicional por endpoint (R-001), Tarea 4: useEvents con getApiErrorMessage (R-003), Tarea 5: EventDetail - Auth check antes de comprar con sessionStorage (R-004), Tarea 6: Checkout - Restaurar seleccion desde sessionStorage (R-004) (+3 more)

### Community 24 - "Community 24"
Cohesion: 0.17
Nodes (11): Artifact evidence, Canonical artifacts, Current status, Decisions locked, Next action, Open questions, Resolved findings, Shared Context - public-portal-phase1 (+3 more)

### Community 25 - "Community 25"
Cohesion: 0.31
Nodes (7): C(), D(), E(), L(), M(), u(), x()

### Community 26 - "Community 26"
Cohesion: 0.20
Nodes (10): 4.1 Configuracion del API Client, 4.2 Endpoints Utilizados por el Portal, 4.3 Tipos TypeScript Derivados de OpenAPI, 4.4 Utilidades de Negocio, 4. Contratos de Integracion con Gateway, Auth (Publico), Auth (Requiere JWT), Boletas (Requiere JWT) (+2 more)

### Community 27 - "Community 27"
Cohesion: 0.20
Nodes (10): 5.1 Flujo: Explorar Catalogo (Publico), 5.2 Flujo: Ver Detalle de Evento (Publico), 5.3 Flujo: Login, 5.4 Flujo: Registro, 5.5 Flujo: Checkout (Compra), 5.6 Flujo: Confirmacion de Compra, 5.7 Flujo: Perfil de Usuario, 5.8 Flujo: Mis Boletas (+2 more)

### Community 28 - "Community 28"
Cohesion: 0.22
Nodes (8): 10. Docker Service (para docker-compose.yml), 12. Criterios de Aceptacion Globales, 13. Estrategia de Test, 14. Observabilidad, 15. Notas de Implementacion, 1. Objetivo, 9. Variables de Entorno, Increment 001: Public Portal Phase 1

### Community 29 - "Community 29"
Cohesion: 0.22
Nodes (9): 2.1 Stack Tecnologico, 2.2 Estrategia de Reutilizacion de Componentes, 2.3 Arquitectura de Capas (Clean Patterns), 2.4 Patrones de Separation of Concerns, 2. Arquitectura del Frontend, Componentes Globales (se usan en TODAS las pantallas), Componentes Reutilizables por Dominio, Componentes UI Base (atomicos, reutilizables en cualquier lugar) (+1 more)

### Community 30 - "Community 30"
Cohesion: 0.33
Nodes (6): 11.1 Canonical Paths, 11.2 Canonical DTO/Schema Names, 11.3 Allowed Task Order, 11.4 Forbidden Stale Terms, 11.5 Authoritative Files, 11. Decomposition Contract

### Community 31 - "Community 31"
Cohesion: 0.60
Nodes (3): b(), c(), d()

### Community 32 - "Community 32"
Cohesion: 0.60
Nodes (3): c(), d(), e()

### Community 35 - "Community 35"
Cohesion: 0.50
Nodes (4): 6.1 Principios de Migracion Visual, 6.2 Paleta de Colores (extraida de los templates), 6.3 Componentes Layout Clave, 6. Estrategia de UI: HTML Templates → React + Tailwind

### Community 36 - "Community 36"
Cohesion: 0.50
Nodes (4): 7.1 Estrategia de Session (Fase 1), 7.2 AuthContext, 7.3 Protected Route Pattern, 7. Auth y Session Management

### Community 40 - "Community 40"
Cohesion: 0.67
Nodes (3): 3.1 Rutas del Portal, 3.2 Flujo de Navegacion, 3. Mapeo de Pantallas a Rutas y APIs

### Community 41 - "Community 41"
Cohesion: 0.67
Nodes (3): 8.1 SDK Frontend, 8.2 PaymentForm Component, 8. Mercado Pago Integration

## Knowledge Gaps
- **368 isolated node(s):** `name`, `version`, `private`, `dev`, `build` (+363 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$()` connect `Community 11` to `Community 3`, `Community 12`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Why does `useAuth()` connect `Community 1` to `Community 0`, `Community 2`, `Community 19`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Why does `Increment 001: Public Portal Phase 1` connect `Community 28` to `Community 35`, `Community 36`, `Community 40`, `Community 41`, `Community 26`, `Community 27`, `Community 29`, `Community 30`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _368 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.05117117117117117 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.06735159817351598 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07265306122448979 - nodes in this community are weakly interconnected._