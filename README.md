# TestFlow

QA training platform: interactive portals, mock APIs, and hands-on labs for Cypress, Playwright, pytest, REST Assured, and more.

Repository: [github.com/qaschoolbr/testflow](https://github.com/qaschoolbr/testflow)

**Use as a shared target** when building separate automation projects (E2E, API, performance, security, etc.).

---

## Interview prep (500 Q&A)

Full QA interview preparation material — expected answers, levels (Junior / Mid / Senior), categories, and tips. **500 questions** in English and Portuguese (portal + markdown).

| Language | Interactive portal | Markdown (500 Q&A) | GitHub |
|----------|--------------------|--------------------|--------|
| **English (default)** | [localhost:5050/interviews/](http://localhost:5050/interviews/) | [`QA-INTERVIEW-PREP-EN.md`](public/interviews/QA-INTERVIEW-PREP-EN.md) | [View on GitHub](https://github.com/qaschoolbr/testflow/blob/main/public/interviews/QA-INTERVIEW-PREP-EN.md) |
| **Portuguese** | [localhost:5050/interviews/?lang=pt](http://localhost:5050/interviews/?lang=pt) | [`QA-INTERVIEW-PREP.md`](public/interviews/QA-INTERVIEW-PREP.md) | [View on GitHub](https://github.com/qaschoolbr/testflow/blob/main/public/interviews/QA-INTERVIEW-PREP.md) |

Regenerate after editing questions:

```bash
npm run generate:interviews-extra   # if PT sources changed
npm run generate:interviews-en      # rebuild EN JS (cache + core overrides)
npm run generate:interviews-md      # writes QA-INTERVIEW-PREP.md + QA-INTERVIEW-PREP-EN.md
npm run validate:interviews-en      # fails if EN content still contains PT fragments
```

---

## Quick Start

### Docker (recommended — no clone required)

Published image: **[`qaschool/testflow`](https://hub.docker.com/r/qaschool/testflow)** on Docker Hub (`linux/amd64` + `linux/arm64`).  
Source code lives on GitHub at [`qaschoolbr/testflow`](https://github.com/qaschoolbr/testflow).

**Requirements:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Compose v2).

#### 1. Run TestFlow

```bash
docker pull qaschool/testflow:latest
docker run -d \
  --name testflow \
  -p 5050:5050 \
  --restart unless-stopped \
  qaschool/testflow:latest
```

#### 2. Verify it is healthy

```bash
docker ps
curl http://localhost:5050/health
```

Expected health response: `{"status":"ok",...}` (MongoDB may take up to ~90s on first start while the in-memory server initializes).

#### 3. Open the app

| What | URL |
|------|-----|
| **Home / catalog** | http://localhost:5050/ |
| **Interview prep** | http://localhost:5050/interviews/ |
| **API portal** | http://localhost:5050/api/ |
| **Web app (E2E)** | http://localhost:5050/web/ |

See the full [portal list](#from-source) below.

#### Custom host port

Map host port `8080` instead of `5050`:

```bash
docker run -d --name testflow -p 8080:5050 qaschool/testflow:latest
```

Then open http://localhost:8080/

#### Docker Compose (pull published image)

Create a `docker-compose.yml` anywhere:

```yaml
services:
  testflow:
    image: qaschool/testflow:latest
    container_name: testflow
    ports:
      - "5050:5050"
    restart: unless-stopped
```

```bash
docker compose pull
docker compose up -d
```

#### Day-to-day commands

```bash
docker logs -f testflow          # follow logs
docker stop testflow             # stop container
docker start testflow            # start again
docker rm -f testflow            # remove container
docker pull qaschool/testflow:latest && docker run ...   # upgrade to latest image
```

#### Docker Compose (from this repo — build locally)

For contributors who cloned the repo and want to build from source:

```bash
docker compose up --build -d
docker compose down
```

| npm script | Description |
|------------|-------------|
| `npm run docker:build` | Build image locally as `qaschool/testflow:latest` |
| `npm run docker:run` | Run container on port 5050 (foreground) |
| `npm run docker:up` | `docker compose up --build -d` |
| `npm run docker:down` | Stop compose stack |

<details>
<summary><strong>Maintainers — publish to Docker Hub</strong></summary>

CI: GitHub Actions workflow **Docker Publish** (manual run or tag `v*`).  
Secrets: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`.

Manual push:

```bash
docker login
docker build -t qaschool/testflow:latest .
docker push qaschool/testflow:latest
docker tag qaschool/testflow:latest qaschool/testflow:1.0.0
docker push qaschool/testflow:1.0.0
```

</details>

### From source

```bash
git clone https://github.com/qaschoolbr/testflow.git
cd testflow
npm install
npm start
```

Open **http://localhost:5050** — mega landing with all portals. Classic widget catalog at **/widgets/**.

| Resource | URL |
|----------|-----|
| **QA hub (catalog home)** | **http://localhost:5050/** |
| **Interview prep (500 Q&A)** | **http://localhost:5050/interviews/** (EN) · [PT `?lang=pt`](http://localhost:5050/interviews/?lang=pt) · [Markdown EN](public/interviews/QA-INTERVIEW-PREP-EN.md) · [Markdown PT](public/interviews/QA-INTERVIEW-PREP.md) |
| **Widget catalog** | **http://localhost:5050/widgets/** |
| **Multi-page app (TestFlow)** | **http://localhost:5050/web/** |
| **API training portal** | **http://localhost:5050/api/** |
| **Mobile app (Appium)** | **http://localhost:5050/mobile/** |
| **Accessibility lab** | **http://localhost:5050/a11y/** |
| **i18n lab** | **http://localhost:5050/i18n/** |
| **GraphQL portal** | **http://localhost:5050/graphql/** |
| **MongoDB playground** | **http://localhost:5050/mongodb/** |
| **Visual regression lab** | **http://localhost:5050/visual/** |
| **OAuth & token lab** | **http://localhost:5050/oauth/** |
| **Redis playground** | **http://localhost:5050/redis/** |
| **Performance lab** | **http://localhost:5050/perf/** |
| **Kafka playground** | **http://localhost:5050/kafka/** |
| **Files lab** | **http://localhost:5050/files/** |
| **WebSocket lab** | **http://localhost:5050/ws/** |
| **Docker playground** | **http://localhost:5050/docker/** |
| **Contract testing (Pact)** | **http://localhost:5050/contracts/** |
| **MFA / 2FA TOTP lab** | **http://localhost:5050/mfa/** |
| **Flaky UI lab** | **http://localhost:5050/stability/** |
| **Cypress training** | **http://localhost:5050/cypress/** |
| **Playwright training** | **http://localhost:5050/playwright/** |
| **Pytest training** | **http://localhost:5050/pytest/** |
| **REST Assured training** | **http://localhost:5050/restassured/** |
| **Security testing lab** | **http://localhost:5050/security/** |
| **CI/CD templates** | **http://localhost:5050/cicd/** |
| **BDD / Gherkin lab** | **http://localhost:5050/bdd/** |
| **E-commerce shop (E2E flows)** | **http://localhost:5050/shop/** |
| **QA career roadmap** | **http://localhost:5050/roadmap/** |
| **Test pyramid guide** | **http://localhost:5050/pyramid/** |
| GraphiQL playground | http://localhost:5050/graphql/playground.html |
| MongoDB query UI | http://localhost:5050/mongodb/playground.html |
| OAuth lab UI | http://localhost:5050/oauth/lab.html |
| Redis command UI | http://localhost:5050/redis/playground.html |
| Perf scenario UI | http://localhost:5050/perf/lab.html |
| Kafka produce/consume UI | http://localhost:5050/kafka/playground.html |
| File upload UI | http://localhost:5050/files/lab.html |
| WebSocket lab UI | http://localhost:5050/ws/lab.html |
| Docker command UI | http://localhost:5050/docker/playground.html |
| Pact playground | http://localhost:5050/contracts/playground.html |
| MFA lab UI | http://localhost:5050/mfa/lab.html |
| Flaky UI lab | http://localhost:5050/stability/lab.html |
| WebSocket endpoint | ws://localhost:5050/ws/api |
| Swagger UI (interactive docs) | http://localhost:5050/api/docs.html |
| OpenAPI spec | http://localhost:5050/api/openapi.yaml |
| Health check | http://localhost:5050/health |
| API metadata (JSON) | http://localhost:5050/api/meta |

### API portal (`/api`)

Landing page in the same style as `/web`, plus OpenAPI 3.0 spec and Swagger UI for interactive exploration.

```
Landing → Swagger UI → Try endpoints → Automate with pytest / REST Assured / Playwright API
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/api/` | Hero, endpoint cards, training path |
| Swagger UI | `/api/docs.html` | Interactive "Try it out" docs |
| OpenAPI spec | `/api/openapi.yaml` | Machine-readable contract |

**Note:** Storybook is for UI components; for REST APIs the standard is **OpenAPI + Swagger UI**.

### Mobile app (`/mobile`) — Appium training

Touch-first mobile web app for practicing Appium on Chrome (Android) or Safari (iOS).

```
Landing → Login → Home → Feed → Gestures → Profile → Logout
```

| Screen | URL | Patterns |
|--------|-----|----------|
| Landing | `/mobile/` | Appium setup, locator guide |
| Login | `/mobile/login.html` | Mobile form, API toggle |
| Home | `/mobile/home.html` | Stats, cards, bottom tabs |
| Feed | `/mobile/feed.html` | Pull-to-refresh, infinite scroll |
| Gestures | `/mobile/gestures.html` | Swipe carousel, long press, double tap |
| Profile | `/mobile/profile.html` | Form, toggle switch, logout |

**Android emulator:** use `http://10.0.2.2:5050/mobile/` (host loopback from emulator).

**Locators:** every interactive element has `data-testid` + `aria-label` (Appium accessibility id).

**PWA:** `manifest.json` included — add to Home Screen for a more native feel.

### Accessibility lab (`/a11y`)

Controlled WCAG training environment with intentional violations and a corrected comparison page.

```
Landing → Issues lab (axe scan) → Identify violations → Fixed version → Automate in CI
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/a11y/` | WCAG catalog, automation examples |
| Issues lab | `/a11y/lab.html` | 10+ intentional a11y violations + live axe scan |
| Fixed version | `/a11y/fixed.html` | Corrected patterns for comparison |

**Tools:** axe-core (built-in scan), cypress-axe, `@axe-core/playwright`, Lighthouse, Pa11y.

**Issue categories:** images, forms, contrast, keyboard, headings, links, ARIA, tables, modals, landmarks.

### i18n lab (`/i18n`)

Internationalization training with locale switching, RTL, pluralization, and Intl formatting.

```
Landing → Lab → Switch locales → Test RTL → Pluralization → API messages
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/i18n/` | Locales, patterns, automation examples |
| Lab | `/i18n/lab.html` | Interactive locale switcher + formats |

**Locales:** en, pt-BR, es, ar (RTL), ja, de.

**API:** `GET /api/i18n/messages?locale=pt-BR` — returns message bundle + direction.

**Persistence:** locale stored in `localStorage` key `sandbox-i18n-locale`.

### GraphQL portal (`/graphql`)

GraphQL API with SDL schema and GraphiQL playground — shares the same in-memory data as REST.

```
Landing → GraphiQL → Login mutation → Queries → CRUD mutations
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/graphql/` | Operations catalog, automation examples |
| GraphiQL | `/graphql/playground.html` | Interactive query editor |
| Schema SDL | `/graphql/schema.graphql` | Machine-readable schema |
| Endpoint | `POST /graphql/api` | GraphQL HTTP API |

**Demo credentials:** `demo@automation.io` / `Demo123!` (via `login` mutation).

### MongoDB playground (`/mongodb`)

In-memory MongoDB via `mongodb-memory-server` — starts automatically with `npm start`.

```
Landing → Playground → find / insert / update / aggregate → Automate via API
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/mongodb/` | Collections, operations, examples |
| Playground | `/mongodb/playground.html` | Interactive query builder |
| Run query | `POST /api/mongodb/run` | Execute whitelisted operations |
| Meta | `GET /api/mongodb/meta` | DB info + collection counts |
| Reset | `POST /api/mongodb/reset` | Restore seed data |

**Collections:** `users`, `products`, `orders` in database `testflow_sandbox`.

**Operations:** find, findOne, insertOne, insertMany, updateOne, updateMany, deleteOne, deleteMany, aggregate, countDocuments.

### Visual regression lab (`/visual`)

Screenshot comparison training with baseline, changed, and interactive playground pages.

```
Baseline screenshot → Changed (fail diff) → Playground (toggle breaks one-by-one)
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/visual/` | Tools, diff types, examples |
| Baseline | `/visual/baseline.html` | Golden reference screenshot |
| Changed | `/visual/changed.html` | All visual diffs applied |
| Playground | `/visual/playground.html` | Toggle individual breaks |

**Tools:** Playwright `toHaveScreenshot`, Percy, Applitools, Cypress Visual, BackstopJS.

**Diff types:** color, spacing, typography, layout, shadow, hidden elements.

### OAuth & token lab (`/oauth`)

OAuth 2.0 training with multiple grant types and token formats for API auth automation.

```
Landing → Lab → Grant flow → Get token → Call /protected → Introspect → Refresh
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/oauth/` | Grant types, token types, clients, examples |
| Lab | `/oauth/lab.html` | Interactive grant + token testing |
| Consent | `/oauth/authorize.html` | OAuth consent screen |
| Callback | `/oauth/callback.html` | Redirect handler demo |
| Authorize | `GET /oauth/authorize` | Authorization endpoint |
| Token | `POST /oauth/token` | Token endpoint |
| Meta | `GET /api/oauth/meta` | Clients, endpoints, demo user |
| Protected | `GET /api/oauth/protected` | Multi-scheme auth test |
| Userinfo | `GET /api/oauth/userinfo` | OpenID-style profile |
| Introspect | `POST /api/oauth/introspect` | Token introspection |

**Grant types:** authorization_code (+ PKCE), client_credentials, refresh_token, password (legacy).

**Token types:** JWT Bearer, opaque Bearer, API key (`X-API-Key`), Basic auth.

**Clients:** `sandbox-web` (JWT), `sandbox-spa` (opaque + PKCE), `sandbox-service` (API key), `sandbox-legacy` (password), `sandbox-mobile` (opaque).

**Demo user:** `demo@automation.io` / `Demo123!`

### Redis playground (`/redis`)

In-memory Redis simulator with AUTH — no Docker required. Trains cache command automation.

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/redis/` | Commands, data types, examples |
| Playground | `/redis/playground.html` | Interactive command runner |
| Run | `POST /api/redis/run` | Execute whitelisted Redis commands |
| Meta | `GET /api/redis/meta` | Commands, password, key stats |
| Reset | `POST /api/redis/reset` | Restore seed data |

**Password:** `sandbox-redis-demo` · **Auth header:** `X-Redis-Auth` (after AUTH command)

**Commands:** GET, SET, HGETALL, LPUSH, LRANGE, SADD, SMEMBERS, KEYS, INCR, EXPIRE, etc.

### Performance lab (`/perf`)

Load and latency scenarios for k6, Artillery, JMeter, and Playwright API testing.

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/perf/` | Scenario catalog |
| Lab | `/perf/lab.html` | Run scenarios interactively |
| Delay | `GET /api/perf/delay?ms=500` | Configurable latency |
| Payload | `GET /api/perf/payload?size=2048` | Variable response size |
| Spike | `GET /api/perf/spike` | Random latency spikes |
| Paged | `GET /api/perf/paged` | Paginated list (250 items) |
| Concurrent | `POST /api/perf/concurrent` | Worker simulation |
| Chunked | `GET /api/perf/chunked` | Chunked transfer encoding |
| Stats | `GET /api/perf/meta` | Request counters |

### Kafka playground (`/kafka`)

In-memory Kafka simulator — produce, consume, consumer groups. No Docker required.

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/kafka/` | Topics, partitions |
| Playground | `/kafka/playground.html` | Produce & consume UI |
| Produce | `POST /api/kafka/produce` | `{ topic, key, value }` |
| Consume | `GET /api/kafka/consume` | `?topic=&offset=&groupId=` |
| Reset | `POST /api/kafka/reset` | Restore seed messages |

**Topics:** `orders` (3 partitions), `users` (2), `events` (4)

### Files lab (`/files`)

Multipart upload, download, metadata, and delete — file automation training.

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/files/` | Endpoints, allowed types |
| Lab | `/files/lab.html` | Drag-and-drop upload UI |
| Upload | `POST /api/files/upload` | multipart field: `file` |
| List | `GET /api/files/list` | All uploaded files |
| Download | `GET /api/files/:id/download` | Download by ID |
| Meta | `GET /api/files/:id/meta` | File metadata |
| Delete | `DELETE /api/files/:id` | Remove file |
| Reset | `POST /api/files/reset` | Clear non-seeded uploads |

**Max size:** 5MB · **Types:** txt, csv, json, pdf, png, jpg, gif, webp, zip

### WebSocket lab (`/ws`)

Real-time WebSocket server for connect, send/receive, rooms, and reconnect training.

```
Connect → welcome → ping/pong → subscribe room → publish → auto-reconnect
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/ws/` | Protocol, message types, automation examples |
| Lab | `/ws/lab.html` | Interactive connect/send/log UI |
| Endpoint | `ws://localhost:5050/ws/api` | WebSocket server |
| Meta | `GET /api/ws/meta` | Stats, message types, examples |
| Broadcast | `POST /api/ws/broadcast` | Push to all clients or room via REST |

**Message types:** `ping`, `echo`, `delay_echo`, `subscribe`, `unsubscribe`, `publish`

**Rooms:** pub/sub channels — connect with `?room=orders` to auto-subscribe

**Tools:** Playwright `page.on('websocket')`, pytest-websockets, Cypress (limited)

### Docker playground (`/docker`)

In-memory Docker CLI simulator — images, containers, logs, exec, and compose stacks. No Docker daemon required; trains CI/CD and Testcontainers-style workflows.

```
IMAGES → RUN → PS → LOGS → EXEC → COMPOSE_UP qa-stack → COMPOSE_DOWN
```

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/docker/` | Commands, compose stacks, automation examples |
| Playground | `/docker/playground.html` | Interactive CLI simulator |
| Meta | `GET /api/docker/meta` | Engine info, image/container counts |
| Run | `POST /api/docker/run` | `{ command, args }` — e.g. `PS`, `RUN`, `COMPOSE_UP` |
| Reset | `POST /api/docker/reset` | Restore seed container + images |

**Compose stacks:** `qa-stack` (api + redis + nginx), `sandbox-stack` (app)

**Commands:** IMAGES, PULL, PS, RUN, STOP, START, RM, LOGS, EXEC, INSPECT, COMPOSE_UP, COMPOSE_PS, COMPOSE_DOWN, NETWORK, VOLUME

### Contract testing (`/contracts`)

Pact-style consumer-driven contract broker (in-memory). Publish interactions, verify provider responses, compare breaking API schema changes.

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/contracts/` | Pact workflow, breaking changes |
| Playground | `/contracts/playground.html` | Verify, list pacts, v1/v2 diff |
| Meta | `GET /api/contracts/meta` | Broker info + seed consumers |
| Publish | `POST /api/contracts/publish` | `{ consumer, provider, interactions }` |
| Verify | `POST /api/contracts/verify` | `{ consumer, provider }` |
| v1/v2 | `GET /api/contracts/users/v1` · `v2` · `diff` | Breaking change lab |

**Seed consumers:** `testflow-web`, `mobile-app` → provider `sandbox-api`

### MFA / 2FA TOTP (`/mfa`)

Two-step login with TOTP authenticator codes and backup codes. Fixed test secret for deterministic automation.

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/mfa/` | TOTP setup, automation examples |
| Lab | `/mfa/lab.html` | Interactive 2-step login |
| Test code | `GET /api/mfa/test-code` | Current TOTP (test env only) |
| Login | `POST /api/mfa/login` → `POST /api/mfa/login/complete` | Two-step auth |

**Demo:** `mfa@automation.io` / `MfaDemo123!` · Secret: `JBSWY3DPEHPK3PXP`

### Flaky UI lab (`/stability`)

8 intentional instability patterns for wait/retry training.

| Scenario | Pattern |
|----------|---------|
| Delayed button | Random 2–4s appearance |
| Dynamic ID | Changing element id each load |
| Overlay | 3s blocking overlay |
| Skeleton | Placeholder → content swap |
| Stale | DOM node replacement on click |
| Duplicate flash | Twin buttons briefly |
| Animated | Moving click target |
| Race fetch | Out-of-order API responses |

**Lab:** `/stability/lab.html` · **Meta:** `GET /api/stability/meta`

### Multi-page app (`/web`)

Realistic site flow with navigation, login, and protected pages:

```
Home → Login → Dashboard → Team → Settings → Classic Widgets → Components → Activity → Advanced → Logout
```

| Page | URL | Elements |
|------|-----|----------|
| Landing | `/web/` | Hero, feature cards, CTA |
| Login | `/web/login.html` | Auth form, API toggle, redirect |
| Register | `/web/register.html` | Full registration form |
| Dashboard | `/web/dashboard.html` | Nav cards, breadcrumbs (protected) |
| Team | `/web/team.html` | Table, search, pagination, filter list |
| Settings | `/web/settings.html` | Forms, switch, slider, file upload |
| Classic Widgets | `/web/widgets.html` | Select2, SweetAlert2, hover, keyboard, job modals, YouTube iframes |
| Components | `/web/components.html` | Buttons, modal, tabs, accordion, prompt, dialogs |
| Activity | `/web/activity.html` | Counter, dynamic load, API, drag-drop |
| Advanced | `/web/advanced.html` | Shadow DOM, iframe |

### Demo credentials (login)

| Field | Value |
|-------|-------|
| Email | `demo@automation.io` |
| Password | `Demo123!` |

---

## What's on the page

| Section | Elements | Good for |
|---------|----------|----------|
| Login | email, password, checkbox, submit | E2E auth flows |
| Forms | text, select, date, textarea, radio, checkbox, switch, range, file | Form automation |
| Buttons | primary/secondary/disabled/loading, alert, confirm, toast | Actions & dialogs |
| Modal | overlay, focus, Escape key | Overlay testing |
| Tabs & Accordion | tab panels, expand/collapse | Navigation widgets |
| Table | search, sort, pagination | Data grid scenarios |
| Dynamic | counter, delayed load, progress, drag-drop | Waits & async |
| API (UI) | fetch buttons | UI + API combined |
| Advanced | Shadow DOM, iframe | Hard selectors |

Most interactive elements have **`data-testid`** attributes.

---

## API endpoints (for pytest, REST Assured, Playwright API, Supertest)

```
GET    /health
GET    /api/meta                 → JSON metadata (replaces old GET /api)
POST   /api/auth/login          → { email, password }
GET    /api/auth/me             → Authorization: Bearer <token>
GET    /api/users               → ?role=admin&active=true
GET    /api/users/:id
POST   /api/users               → { name, email, role }
PUT    /api/users/:id
DELETE /api/users/:id
GET    /api/products
POST   /api/orders              → { productId, quantity }
GET    /api/slow                → 2 second delay
GET    /api/i18n/messages       → ?locale=pt-BR (message bundle)
POST   /graphql/api             → GraphQL queries & mutations
GET    /api/mongodb/meta        → MongoDB info + collection stats
POST   /api/mongodb/run         → { operation, collection, filter, ... }
POST   /api/mongodb/reset       → Restore seed data
GET    /oauth/authorize         → OAuth authorization (redirects to consent)
POST   /oauth/token             → { grant_type, client_id, ... }
GET    /api/oauth/meta          → Clients, endpoints, token types
POST   /api/oauth/introspect    → { token }
GET    /api/oauth/userinfo      → Authorization: Bearer | X-API-Key | Basic
GET    /api/oauth/protected     → Multi-scheme protected resource
POST   /api/oauth/reset         → Clear in-memory OAuth state
GET    /api/redis/meta          → Redis simulator info
POST   /api/redis/run           → { command, args }
POST   /api/redis/reset         → Restore seed keys
GET    /api/perf/meta           → Scenarios + request stats
GET    /api/perf/delay          → ?ms=500
GET    /api/perf/payload        → ?size=2048
GET    /api/perf/spike          → Random latency spike
GET    /api/perf/paged          → ?page=1&pageSize=20
POST   /api/perf/concurrent     → { workers, iterations }
GET    /api/perf/chunked        → Chunked stream
POST   /api/perf/reset          → Reset stats
GET    /api/kafka/meta          → Topics + message counts
POST   /api/kafka/produce       → { topic, key, value }
GET    /api/kafka/consume       → ?topic=&groupId=
POST   /api/kafka/reset         → Restore seed messages
GET    /api/files/meta          → Upload limits + types
POST   /api/files/upload        → multipart file
GET    /api/files/list          → List files
GET    /api/files/:id/download  → Download
DELETE /api/files/:id           → Delete file
POST   /api/files/reset         → Clear uploads
GET    /api/ws/meta             → WebSocket stats + protocol
POST   /api/ws/broadcast        → { payload, room? }
POST   /api/ws/reset            → Reset WS stats
WS     /ws/api                  → WebSocket endpoint
GET    /api/docker/meta         → Docker simulator stats
POST   /api/docker/run          → { command, args }
POST   /api/docker/reset        → Reset seed state
GET    /api/contracts/meta      → Pact broker info
POST   /api/contracts/publish   → Publish consumer pact
POST   /api/contracts/verify    → Verify provider
GET    /api/contracts/users/v1  → Legacy schema
GET    /api/contracts/users/v2  → Breaking schema
GET    /api/mfa/meta              → MFA config + demo secret
GET    /api/mfa/test-code         → Current TOTP (test only)
POST   /api/mfa/login             → Step 1 password
POST   /api/mfa/login/complete    → Step 2 TOTP
GET    /api/stability/meta        → Flaky scenario catalog
```

---

## Example: separate automation projects

Clone TestFlow once and point your test repos at `http://localhost:5050`:

```
~/projects/
├── testflow/              ← this repo (app under test)
├── tests-cypress/
├── tests-playwright/
├── tests-pytest/
└── tests-rest-assured/
```

### Cypress (E2E — multi-page flow)

```javascript
// cypress/e2e/testflow-journey.cy.js
describe('TestFlow journey', () => {
  it('navigates through the full app', () => {
    cy.visit('http://localhost:5050/web/')
    cy.get('[data-testid=hero-login-btn]').click()
    cy.get('[data-testid=login-email]').type('demo@automation.io')
    cy.get('[data-testid=login-password]').type('Demo123!')
    cy.get('[data-testid=login-submit]').click()
    cy.url().should('include', '/web/dashboard.html')
    cy.get('[data-testid=nav-team]').click()
    cy.get('[data-testid=users-table]').should('be.visible')
    cy.get('[data-testid=page-next-btn]').click()
    cy.url().should('include', '/web/settings.html')
  })
})
```

### Playwright (E2E + API)

```typescript
// tests/login.spec.ts
import { test, expect } from '@playwright/test'

test('UI login', async ({ page }) => {
  await page.goto('http://localhost:5050')
  await page.getByTestId('login-email').fill('demo@automation.io')
  await page.getByTestId('login-password').fill('Demo123!')
  await page.getByTestId('login-submit').click()
  await expect(page.getByTestId('login-result')).toContainText('Welcome')
})

test('API login', async ({ request }) => {
  const res = await request.post('http://localhost:5050/api/auth/login', {
    data: { email: 'demo@automation.io', password: 'Demo123!' },
  })
  expect(res.ok()).toBeTruthy()
  const body = await res.json()
  expect(body.token).toBeDefined()
})
```

### pytest (API)

```python
# tests/test_api.py
import httpx
import pytest

BASE = "http://localhost:5050"

@pytest.fixture
def client():
    return httpx.Client(base_url=BASE, timeout=10.0)

def test_health(client):
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_login(client):
    r = client.post("/api/auth/login", json={
        "email": "demo@automation.io",
        "password": "Demo123!",
    })
    assert r.status_code == 200
    assert "token" in r.json()
```

### REST Assured (Java)

```java
given()
  .contentType(ContentType.JSON)
  .body(Map.of("email", "demo@automation.io", "password", "Demo123!"))
.when()
  .post("http://localhost:5050/api/auth/login")
.then()
  .statusCode(200)
  .body("token", notNullValue());
```

---

## Folder Structure

```
testflow/
├── server.js              # Entry point → src/server.js
├── package.json
├── README.md
├── src/
│   ├── server.js          # Express: static files + mock API
│   ├── paths.js           # ROOT_DIR, PUBLIC_DIR, UPLOADS_DIR
│   ├── data/
│   │   ├── i18n-data.js
│   │   └── graphql-schema.js
│   └── modules/           # Portal/API simulators (one file per domain)
│       ├── oauth-setup.js
│       ├── redis-setup.js
│       ├── mongodb-setup.js
│       ├── files-setup.js
│       ├── cypress-setup.js
│       └── …
├── scripts/
│   └── interviews/        # Generators for interview question bank
├── public/                # Static portals (19+ training areas)
│   ├── index.html         # QA hub catalog
│   ├── interviews/
│   │   ├── QA-INTERVIEW-PREP.md      # 500 Q&A (PT)
│   │   └── QA-INTERVIEW-PREP-EN.md   # 500 Q&A (EN)
│   ├── css/
│   ├── js/
│   └── web/               # Multi-page TestFlow app
└── uploads/               # Runtime file uploads (gitignored content)
```

## Technologies Used

- Node.js, Express, CORS
- Vanilla HTML/CSS/JS (no build step for the demo page)

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, PR guidelines, and how to update the interview question bank.

## License

MIT — free to use for learning and portfolio projects.
