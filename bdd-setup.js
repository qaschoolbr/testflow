const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const BDD_FEATURES = [
  {
    id: 'web-login',
    name: 'Web user login',
    slug: 'web-login',
    file: 'features/web/login.feature',
    tags: ['@web', '@auth', '@smoke'],
    portal: '/web/',
    framework: 'Cucumber / Playwright',
    summary: 'Happy-path login on TestFlow Web with demo credentials and dashboard assertion.',
  },
  {
    id: 'api-health',
    name: 'API health gate',
    slug: 'api-health',
    file: 'features/api/health.feature',
    tags: ['@api', '@smoke', '@contract'],
    portal: '/api/',
    framework: 'Behave / REST Assured',
    summary: 'Verify /health and /api/meta before running deeper API scenarios.',
  },
  {
    id: 'files-upload',
    name: 'File upload',
    slug: 'files-upload',
    file: 'features/files/upload.feature',
    tags: ['@files', '@api', '@regression'],
    portal: '/files/',
    framework: 'Cucumber / pytest-bdd',
    summary: 'Multipart upload, list registry, and download by id via /api/files/*.',
  },
  {
    id: 'oauth-token',
    name: 'OAuth token flow',
    slug: 'oauth-token',
    file: 'features/oauth/token.feature',
    tags: ['@oauth', '@auth', '@api'],
    portal: '/oauth/',
    framework: 'SpecFlow / Supertest',
    summary: 'Client credentials grant, protected resource, and token introspection.',
  },
  {
    id: 'mfa-challenge',
    name: 'MFA challenge',
    slug: 'mfa-challenge',
    file: 'features/mfa/totp.feature',
    tags: ['@mfa', '@auth', '@2fa'],
    portal: '/mfa/',
    framework: 'Behave / Cucumber',
    summary: 'Two-step login with TOTP code from the test-code API endpoint.',
  },
  {
    id: 'widgets-catalog',
    name: 'Widget catalog',
    slug: 'widgets-catalog',
    file: 'features/widgets/catalog.feature',
    tags: ['@widgets', '@ui', '@selectors'],
    portal: '/widgets/',
    framework: 'Cypress Cucumber / Playwright BDD',
    summary: 'Navigate widget catalog and assert stable data-testid anchors.',
  },
]

const FEATURE_BODIES = {
  'web-login': `Feature: TestFlow Web login
  As a QA engineer
  I want to authenticate on the web app
  So that I can practice E2E flows with stable selectors

  @web @auth @smoke
  Scenario: Successful login with demo credentials
    Given the sandbox is running at "${SANDBOX_BASE}"
    And I open the TestFlow Web app at "/web/"
    When I fill "[data-testid=email-input]" with "demo@automation.io"
    And I fill "[data-testid=password-input]" with "Demo123!"
    And I click "[data-testid=login-submit]"
    Then I should see the dashboard at "/web/dashboard.html"
    And the breadcrumb should contain "Dashboard"`,

  'api-health': `Feature: API health gate
  Background:
    Given the API base URL is "${SANDBOX_BASE}"

  @api @smoke
  Scenario: Health endpoint returns OK
    When I send a GET request to "/health"
    Then the response status should be 200
    And the JSON body should include "status" with value "ok"

  @api @contract
  Scenario: API metadata is available
    When I send a GET request to "/api/meta"
    Then the response status should be 200
    And the JSON body should include "name"
    And the JSON body should include "version"`,

  'files-upload': `Feature: File upload API
  Background:
    Given the files API base is "${SANDBOX_BASE}/api/files"

  @files @smoke
  Scenario: Upload and list a text file
    Given a fixture file "sample.txt" with content "bdd-training"
    When I POST multipart upload to "/upload" with field "file"
    Then the response status should be 201
    And the response JSON should include "id"
    When I GET "/list"
    Then the uploaded file should appear in the registry

  @files @regression
  Scenario: Download uploaded file by id
    Given a file was uploaded successfully
    When I GET "/{id}/download"
    Then the response status should be 200
    And the Content-Disposition header should be "attachment"`,

  'oauth-token': `Feature: OAuth client credentials
  Background:
    Given the OAuth server is "${SANDBOX_BASE}"

  @oauth @smoke
  Scenario: Obtain access token with client credentials
    Given OAuth client "spa-dashboard" with grant "client_credentials"
    When I POST "/oauth/token" with client credentials
    Then the response status should be 200
    And the JSON body should include "access_token"
    And the token type should be "Bearer"

  @oauth @api
  Scenario: Call protected API with bearer token
    Given I have a valid access token
    When I GET "/api/oauth/protected" with Authorization header
    Then the response status should be 200`,

  'mfa-challenge': `Feature: MFA two-step login
  Background:
    Given the MFA API is "${SANDBOX_BASE}/api/mfa"

  @mfa @smoke
  Scenario: Complete login with TOTP test code
    When I POST "/login" with email "demo@automation.io" and password "Demo123!"
    Then the response should return a "challengeId"
    When I GET "/test-code" for the enrolled user
    And I POST "/login/complete" with the challenge and code
    Then the response status should be 200
    And the session should be authenticated

  @mfa @2fa
  Scenario: Reject invalid TOTP code
    Given a login challenge was created
    When I POST "/login/complete" with code "000000"
    Then the response status should be 401`,

  'widgets-catalog': `Feature: Widget catalog navigation
  As a tester learning selectors
  I want to browse the widget catalog
  So that I can practice data-testid based automation

  @widgets @ui
  Scenario: Open catalog and verify login widget card
    Given I navigate to "${SANDBOX_BASE}/widgets/"
    Then I should see "[data-testid=widget-login]"
    And I should see "[data-testid=widget-modal]"
    And I should see "[data-testid=widget-table]"

  @widgets @selectors
  Scenario Outline: Widget sections are reachable
    Given I am on the widget catalog page
    When I click the "<section>" tab
    Then the "<section>" panel should be visible

    Examples:
      | section  |
      | forms    |
      | feedback |
      | data     |`,
}

export function getBddMeta() {
  return {
    name: 'TestFlow BDD',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    syntax: 'Gherkin',
    keywords: ['Feature', 'Scenario', 'Scenario Outline', 'Given', 'When', 'Then', 'And', 'But', 'Background', 'Examples'],
    features: BDD_FEATURES.map(({ id, name, slug, file, tags, portal, framework, summary }) => ({
      id, name, slug, file, tags, portal, framework, summary,
    })),
    frameworks: ['Cucumber', 'Behave', 'SpecFlow', 'pytest-bdd', 'Cypress Cucumber', 'Playwright BDD'],
    lab: `${SANDBOX_BASE}/bdd/lab.html`,
  }
}

export function listBddFeatures() {
  return BDD_FEATURES.map((feature) => ({
    id: feature.id,
    name: feature.name,
    file: feature.file,
    tags: feature.tags,
    feature: FEATURE_BODIES[feature.id],
  }))
}

export function getBddFeature(id) {
  const feature = BDD_FEATURES.find((f) => f.id === id)
  if (!feature) return null
  return {
    ...feature,
    feature: FEATURE_BODIES[id],
    baseUrl: SANDBOX_BASE,
  }
}
