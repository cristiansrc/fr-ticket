# Shared Context - public-portal-phase1

## Current status
**validated-not-executed** - Spec aprobada por Spec Validator. Lista para Task Decomposer.

## Canonical artifacts
| Artefacto | Ruta | Estado |
|-----------|------|--------|
| Master Spec (workspace) | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/docs/architecture/system-landscape.md` | Existe |
| Context Map | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/docs/architecture/context-map.md` | Existe |
| Integration Map | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/docs/architecture/integration-map.md` | Existe |
| Workspace Mapping | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/docs/architecture/workspace-mapping.md` | Existe |
| OpenAPI ms-ticket-user | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/ms-ticket-user/src/main/resources/openapi.yaml` | Existe |
| OpenAPI ms-ticket-management | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/ms-ticket-management/src/main/resources/openapi.yaml` | Existe |
| OpenAPI ms-ticket-payment | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/ms-ticket-payment/src/main/resources/openapi.yaml` | Existe |
| OpenAPI ms-ticket-cripto | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/ms-ticket-cripto/src/main/resources/openapi.yaml` | Existe |
| HTML Templates | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/fr-ticket/html/publish/` | Existe |
| Docker Compose | `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/docker-compose.yml` | Existe |
| Spec incremental | `docs/specs/increments/001-public-portal-phase1.md` | Creada |
| Task board | `docs/specs/tasks/public-portal-phase1-task-board.md` | Creado |

## Artifact evidence
| Artefacto | Evidencia | Estado |
|-----------|-----------|--------|
| Gateway routes | `/v1/ms-ticket-user/**`, `/v1/ms-ticket-management/**` configurados | pass |
| Auth endpoints | `POST /auth/login`, `POST /auth/register` publicos | pass |
| Catalog endpoints | `GET /events`, `GET /events/{id}` publicos | pass |
| Purchase endpoint | `POST /purchase/checkout` requiere JWT | pass |
| User tickets | `GET /users/tickets` requiere JWT | pass |
| Profile | `GET/PUT /me` requiere JWT | pass |
| QR endpoint | `GET /tickets/qr/{orderId}` requiere JWT | pass |
| HTML templates | Bootstrap 3 + jQuery + Font Awesome, 18 archivos | pass |
| fr-ticket repo | Carpeta existe, solo README | pass |

## Spec Validator Approval
verdict: ready
reviewed_at: 2026-05-27T20:30:00Z
validator_agent: spec-validator
artifact_set_reviewed: projects/fr-ticket/docs/specs/increments/001-public-portal-phase1.md, projects/fr-ticket/docs/specs/.working/public-portal-phase1-sdd-context.md, projects/ms-ticket-user/src/main/resources/openapi.yaml, projects/ms-ticket-management/src/main/resources/openapi.yaml, projects/ms-ticket-payment/src/main/resources/openapi.yaml, projects/ms-ticket-cripto/src/main/resources/openapi.yaml, docker-compose.yml, docs/architecture/system-landscape.md, docs/architecture/context-map.md, docs/architecture/integration-map.md, docs/architecture/workspace-mapping.md
summary: All 15 TypeScript types match OpenAPI schemas. All 9 gateway endpoints verified against contracts. 9 user flows with 58 ACs reviewed. Component architecture, service layer, layout strategy complete. 6 minor findings (4 mechanical/low, 2 architecture-doc drift external to spec). No blockers.
invalidated_by_changes_since: none

## Decisions locked
- **Stack:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- **UI:** Conservar interfaz grafica de los HTML templates (myticket), reimplementar con Tailwind CSS + React components (sin Bootstrap 3 ni jQuery)
- **Auth:** Login via `POST /v1/ms-ticket-user/auth/login` (Resource Owner Password, fase 1)
- **Gateway URL:** `http://localhost:8180` (desarrollo)
- **Puerto del portal:** 3000
- **Mercado Pago:** SDK frontend para generar `mp_token` antes de checkout
- **Rutas del portal:** App Router de Next.js 15
- **Roles:** Solo CUSTOMER para este portal (ADMIN tiene su propio panel)

## Validator findings
Ver reporte completo: `docs/specs/.working/public-portal-phase1-validator-report.md`

Resumen: 6 findings (0 blocker, 0 high, 4 mechanical/low, 2 architecture-doc drift). Ninguno bloquea implementacion. Spec correctamente alineada con todos los contratos OpenAPI.

## Resolved findings
| Hallazgo | Tipo | Estado | Corrección aplicada | Fecha |
|----------|------|--------|---------------------|-------|
| #1: Status spec en draft | `mechanical` | `fixed-and-awaiting-validation` | Status actualizado a `validated-not-executed` | 2026-05-27 |
| #2: Shared context Validator findings obsoleto | `mechanical` | `fixed-and-awaiting-validation` | Actualizado con resumen de validación y referencia al reporte | 2026-05-27 |
| #3: Architecture docs ref endpoint incorrecto `/users/{userId}/tickets` | `contract-drift` | `superseded-finding` | Drift en architecture docs (integration-map, context-map). La spec es correcta. No requiere cambio en spec. | 2026-05-27 |
| #4: Context Map EventStatus incluye `IN_PROGRESS` y `COMPLETED` inexistentes | `contract-drift` | `superseded-finding` | Drift en context-map. La spec usa solo los 3 valores del OpenAPI real. No requiere cambio en spec. | 2026-05-27 |
| #5: CheckoutResponse.status sin enum definido | `design-decision` | `blocked-planner-decision` | Ambigüedad heredada del OpenAPI backend. La spec refleja fielmente el contrato existente. Backend debe definir `CheckoutStatus` enum. | 2026-05-27 |
| #6: Heading duplicado `### 2.3` | `mechanical` | `fixed-and-awaiting-validation` | Segundo `### 2.3` renombrado a `### 2.4 Patrones de Separation of Concerns` | 2026-05-27 |
| #7: CheckoutResponse usa 200 en vez de 201 | `design-decision` | `blocked-planner-decision` | La spec refleja el OpenAPI existente (POST checkout retorna 200). Backend contract decision fuera del alcance del frontend. | 2026-05-27 |

## Open questions
1. ¿Se necesita un logo personalizado o se usa el logo.png de los templates?
2. ¿Se requiere soporte multi-idioma (i18n) en esta fase?
3. ¿El SDK de Mercado Pago se integra via script tag o via npm package?

## Stale terms guard
- **"Liferay"**: Termino eliminado del proyecto. El sistema usa exclusivamente **Keycloak** para autenticacion y gestion de session. Cualquier referencia a "Liferay" en los OpenAPI de los microservicios es legacy y debe ignorarse. El termino correcto es "JWT de Keycloak" o "token de acceso".
- **"seat_id"** en ms-ticket-payment OpenAPI corresponde a **"location_id"** en ms-ticket-management. El portal usa locations, no seats individuales.
- Los HTML templates usan Bootstrap 3 clases que NO se portaran directamente; se reimplementaran con Tailwind CSS manteniendo el mismo look & feel visual.

## Next action
Task board creado con 18 tareas atómicas. Lista para ejecución por Executor.

Orden de ejecución:
1. T001 - Setup del proyecto Next.js 15 + Tailwind CSS v4
2. T002 - Componentes UI atómicos
3. T003 - Layout components (Header, Footer, AuthNav)
4. T004 - API client + tipos TypeScript (baseURL = Gateway http://localhost:8180)
5. T005 - Servicios de API (llaman al Gateway, NO a microservicios directamente)
6. T006 - AuthContext y useAuth hook
7. T007-T015 - Páginas y componentes de dominio
8. T016 - Dockerfile y docker-compose integration
9. T017 - Responsive adjustments y testing
10. T018 - 404 page

**Importante:** Todos los servicios llaman al Gateway (http://localhost:8180), NO directamente a los microservicios.
