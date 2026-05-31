# Spec Validator Report - public-portal-phase1

**Reviewed at:** 2026-05-27T20:30:00Z
**Validator agent:** spec-validator
**Spec file:** `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/fr-ticket/docs/specs/increments/001-public-portal-phase1.md`
**Shared context:** `/home/cristiansrc/Documentos/Proyectos/ticket-worskpace/projects/fr-ticket/docs/specs/.working/public-portal-phase1-sdd-context.md`

---

## Artifacts Reviewed

| Artifact | Path | Evidence Method |
|----------|------|----------------|
| Spec incremental | `projects/fr-ticket/docs/specs/increments/001-public-portal-phase1.md` (962 lines) | Full read |
| Shared context | `projects/fr-ticket/docs/specs/.working/public-portal-phase1-sdd-context.md` (70 lines) | Full read |
| OpenAPI ms-ticket-user | `projects/ms-ticket-user/src/main/resources/openapi.yaml` (366 lines) | Full read |
| OpenAPI ms-ticket-management | `projects/ms-ticket-management/src/main/resources/openapi.yaml` (664 lines) | Full read |
| OpenAPI ms-ticket-payment | `projects/ms-ticket-payment/src/main/resources/openapi.yaml` (313 lines) | Full read |
| OpenAPI ms-ticket-cripto | `projects/ms-ticket-cripto/src/main/resources/openapi.yaml` (76 lines) | Full read |
| System Landscape | `docs/architecture/system-landscape.md` (206 lines) | Full read |
| Context Map | `docs/architecture/context-map.md` (395 lines) | Full read |
| Integration Map | `docs/architecture/integration-map.md` (516 lines) | Full read |
| Workspace Mapping | `docs/architecture/workspace-mapping.md` (322 lines) | Full read |
| Docker Compose | `docker-compose.yml` (317 lines) | Full read |

---

## Endpoint Consistency Matrix

### ms-ticket-user endpoints (via Gateway prefix `/v1/ms-ticket-user`)

| Spec Endpoint | OpenAPI Contract | Match |
|---------------|------------------|-------|
| `POST /v1/ms-ticket-user/auth/login` | `POST /auth/login` (line 46-68) | ✅ pass |
| `POST /v1/ms-ticket-user/auth/register` | `POST /auth/register` (line 23-44) | ✅ pass |
| `GET /v1/ms-ticket-user/me` | `GET /me` (line 70-84) | ✅ pass |
| `PUT /v1/ms-ticket-user/me` | `PUT /me` (line 86-106) | ✅ pass |

### ms-ticket-management endpoints (via Gateway prefix `/v1/ms-ticket-management`)

| Spec Endpoint | OpenAPI Contract | Match |
|---------------|------------------|-------|
| `GET /v1/ms-ticket-management/events` | `GET /events` (line 27-61) | ✅ pass |
| `GET /v1/ms-ticket-management/events/{eventId}` | `GET /events/{eventId}` (line 63-84) | ✅ pass |
| `POST /v1/ms-ticket-management/purchase/checkout` | `POST /purchase/checkout` (line 377-410) | ✅ pass |
| `GET /v1/ms-ticket-management/users/tickets` | `GET /users/tickets` (line 141-162) | ✅ pass |
| `GET /v1/ms-ticket-management/tickets/qr/{orderId}` | `GET /tickets/qr/{orderId}` (line 165-193) | ✅ pass |

---

## Schema/Type Consistency Matrix

| TypeScript Type (Spec) | OpenAPI Schema | Match |
|------------------------|----------------|-------|
| `LoginRequest` (spec:346-348) | `LoginRequest` (ms-user:291-297) | ✅ pass |
| `LoginResponse` (spec:350-355) | `LoginResponse` (ms-user:299-306) | ✅ pass |
| `UserRegistrationRequest` (spec:357-364) | `UserRegistrationRequest` (ms-user:321-331) | ✅ pass |
| `UserResponse` (spec:366-375) | `UserResponse` (ms-user:308-319) | ✅ pass |
| `UpdateProfileRequest` (spec:377-382) | `UpdateProfileRequest` (ms-user:333-347) | ✅ pass |
| `EventStatus` (spec:385) | `EventStatus` (ms-mgmt:540-542) | ✅ pass |
| `ImageAsset` (spec:387-391) | `ImageAsset` (ms-mgmt:544-555) | ✅ pass |
| `Location` (spec:393-398) | `Location` (ms-mgmt:567-573) | ✅ pass |
| `Event` (spec:400-410) | `Event` (ms-mgmt:517-538) | ✅ pass |
| `EventDetail` (spec:412-414) | `EventDetail` (ms-mgmt:557-565) | ✅ pass |
| `CheckoutRequest` (spec:417-422) | `CheckoutRequest` (ms-mgmt:650-657) | ✅ pass |
| `CheckoutResponse` (spec:424-428) | `CheckoutResponse` (ms-mgmt:659-664) | ✅ pass |
| `UserTicket` (spec:431-441) | `UserTicket` (ms-mgmt:575-588) | ✅ pass |
| `QRResponse` (spec:443-447) | `QRResponse` (ms-mgmt:590-595) | ✅ pass |
| `ApiErrorResponse` (spec:450-455) | `ErrorResponse` (ms-user:242-249, ms-mgmt:457-469) | ✅ pass |

---

## Findings

### Finding 1 — `mechanical` — Spec status is `draft`

- **Spec line 3:** `**Status:** \`draft\``
- **Shared context line 4:** `**draft** - Spec incremental creada, pendiente de revision por Spec Validator`
- **Problem:** The spec status `draft` must be updated to `validated-not-executed` for the SDD lifecycle to advance to Task Decomposer.
- **Required change:** Update spec line 3 to `**Status:** \`validated-not-executed\`` and shared context line 4 to `**validated-not-executed** - Spec aprobada por Spec Validator`.
- **Executor risk:** Task Decomposer gate blocks on `draft` status.

### Finding 2 — `mechanical` — Shared context `Validator findings` is stale

- **Shared context line 54:** `N/A - Spec aun no creada`
- **Problem:** This statement is incorrect; the spec was already created and is now being validated. The heading must be populated with actual findings.
- **Required change:** Replace with actual validation findings or "No blocker findings from spec-validator. See validator report for details."
- **Executor risk:** Confusion about whether validation has been performed.

### Finding 3 — `contract-drift` — Architecture docs reference wrong ticket endpoint path

- **Integration-map line 81:** `GET /users/{userId}/tickets | JWT | Ver boletas de usuario | Path: userId | List<UserTicketView>`
- **Context-map line 88:** `GET /users/{userId}/tickets` — Ver boletas de un usuario
- **Actual OpenAPI (ms-ticket-management line 141-142):** `GET /users/tickets` — userId is extracted from JWT token, NOT from path parameter
- **Spec correctness:** Spec line 338 correctly uses `GET /v1/ms-ticket-management/users/tickets` (no userId in path). The spec is RIGHT; the architecture docs are stale.
- **Required change:** Update integration-map line 81 and context-map line 88 to match the actual OpenAPI contract: `GET /users/tickets` (userId from token).
- **Executor risk:** If Executor reads integration-map instead of OpenAPI/Spec, they could implement incorrect API calls with userId path parameter. Unlikely since the spec is authoritative, but documents should be consistent.

### Finding 4 — `contract-drift` — Context Map EventStatus enum diverges from OpenAPI

- **Context-map line 45:** `EventStatus: DRAFT, PUBLISHED, IN_PROGRESS, COMPLETED, CANCELLED` (5 values)
- **Actual OpenAPI (ms-ticket-management line 542):** `enum: [DRAFT, PUBLISHED, CANCELLED]` (3 values)
- **Spec correctness:** Spec line 385 uses `'DRAFT' | 'PUBLISHED' | 'CANCELLED'` (matches OpenAPI). The spec is RIGHT.
- **Required change:** Update context-map line 45 to match actual OpenAPI contract and remove non-existent `IN_PROGRESS` and `COMPLETED` statuses.
- **Executor risk:** Low. The spec correctly defines only the 3 statuses that exist in the contract.

### Finding 5 — `design-decision` — CheckoutResponse `status` field has no defined enum

- **OpenAPI (ms-ticket-management line 663):** `status: { type: string, example: "SUCCESS" }` — no enum defined, just an example string.
- **Spec line 426:** `status: string; // "SUCCESS"` — also just a comment.
- **Problem:** The `status` field in `CheckoutResponse` has no formal enum constraint in either the spec or OpenAPI. The example "SUCCESS" suggests only one value but the contract doesn't formally restrict it. An Executor could invent status values. This is an ambiguity inherited from the OpenAPI contract, not introduced by the spec.
- **Severity:** `low` — The spec faithfully mirrors the existing contract ambiguity. Frontend only needs to display whatever status comes back.
- **Required change:** None for this spec. Backend OpenAPI should be updated in a future increment to define `CheckoutStatus` enum if needed.
- **Executor risk:** Low. Frontend displays `status` as-is and routes to success page on `200 OK`.

### Finding 6 — `mechanical` — Spec section numbering: duplicate `2.3`

- **Spec line 117:** `### 2.3 Arquitectura de Capas (Clean Patterns)`
- **Spec line 226:** `### 2.3 Patrones de Separation of Concerns`
- **Problem:** Two subsections labeled `2.3`. The second should be `2.4`.
- **Required change:** Rename spec line 226 to `### 2.4 Patrones de Separation of Concerns`.
- **Executor risk:** None. Purely cosmetic.

### Finding 7 — `design-decision` — `CheckoutResponse` success status code: `200` vs `201`

- **OpenAPI (ms-ticket-management line 391):** `'200': description: Compra y minteo exitosos.`
- **Spec line 332, line 585:** Expects `200` on success.
- **RESTful-standard:** POST that creates a resource should return `201 Created`.
- **Assessment:** The spec correctly mirrors the existing OpenAPI contract (which uses `200`). This is a pre-existing design choice in the backend, not an error in the spec. The frontend correctly handles `200` as success.
- **Severity:** `low` — No action needed for this spec. Backend contract decision is outside scope.
- **Executor risk:** None.

---

## Verification Summary

| Category | Result |
|----------|--------|
| Endpoint paths match OpenAPI | ✅ 9/9 pass |
| TypeScript types match OpenAPI schemas | ✅ 15/15 pass |
| Auth requirements match OpenAPI security | ✅ pass |
| UI routes complete and coherent | ✅ pass |
| User flows with ACs complete | ✅ pass (9 flows, 58 ACs) |
| Component architecture defined | ✅ pass |
| Decomposition contract present | ✅ pass |
| Stale terms guard present | ✅ pass |
| Docker service definition | ✅ pass |
| Shared context headings complete | ✅ pass |

---

## Readiness Verdict: `ready`

**Rationale:** The spec incremental `001-public-portal-phase1.md` is complete, consistent with all authoritative OpenAPI contracts, and provides sufficient detail for Task Decomposer to produce an executable task board. All 15 TypeScript types match their OpenAPI schemas exactly. All 9 gateway endpoints are correctly mapped. User flows are comprehensive with 58 acceptance criteria. The component architecture, service layer, and layout strategy are well-defined.

The 6 findings reported above are either mechanical (fixable in the shared context update), documentation drift in architecture files (not spec errors), or low-severity existing contract ambiguities faithfully mirrored from OpenAPI. None block implementation.

**Architecture docs discrepancy note:** The integration-map and context-map contain stale endpoint references (`/users/{userId}/tickets` should be `/users/tickets`) and outdated `EventStatus` enum values. The spec correctly follows the actual OpenAPI contracts. These architecture doc issues should be resolved in a separate documentation cleanup task, not in this increment.
