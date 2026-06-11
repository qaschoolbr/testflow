const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const CICD_PROVIDERS = [
  {
    id: 'github',
    name: 'GitHub Actions',
    slug: 'github-actions',
    file: '.github/workflows/qa-sandbox.yml',
    tags: ['YAML', 'Matrix', 'Artifacts'],
    summary: 'Push/PR workflow with health gate, API smoke, and Cypress against the sandbox.',
  },
  {
    id: 'gitlab',
    name: 'GitLab CI',
    slug: 'gitlab-ci',
    file: '.gitlab-ci.yml',
    tags: ['Stages', 'Cache', 'Rules'],
    summary: 'Multi-stage pipeline: lint, API contract check, and Playwright E2E job.',
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    slug: 'jenkins',
    file: 'Jenkinsfile',
    tags: ['Declarative', 'Parallel', 'JUnit'],
    summary: 'Declarative pipeline with parallel API and UI stages publishing JUnit XML.',
  },
  {
    id: 'azure',
    name: 'Azure DevOps',
    slug: 'azure-pipelines',
    file: 'azure-pipelines.yml',
    tags: ['Pools', 'Tasks', 'Publish'],
    summary: 'Windows/Linux matrix hitting /health and /api/meta with published test results.',
  },
  {
    id: 'circleci',
    name: 'CircleCI',
    slug: 'circleci',
    file: '.circleci/config.yml',
    tags: ['Orbs', 'Workflows', 'Docker'],
    summary: 'Workflow with orb-based Node setup and split API/E2E jobs.',
  },
  {
    id: 'bitbucket',
    name: 'Bitbucket Pipelines',
    slug: 'bitbucket-pipelines',
    file: 'bitbucket-pipelines.yml',
    tags: ['Pipes', 'Caches', 'Services'],
    summary: 'Default branch pipeline with curl health check and pytest API suite.',
  },
]

const TEMPLATES = {
  github: `name: QA Sandbox

on:
  push:
    branches: [main]
  pull_request:

env:
  BASE_URL: ${SANDBOX_BASE}

jobs:
  health-gate:
    runs-on: ubuntu-latest
    steps:
      - name: Wait for sandbox
        run: curl -fsS "$BASE_URL/health"
      - name: API meta
        run: curl -fsS "$BASE_URL/api/meta" | jq '.name'

  api-smoke:
    needs: health-gate
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: npm
      - run: npm ci
      - run: npm run test:api
        env:
          BASE_URL: \${{ env.BASE_URL }}

  e2e:
    needs: api-smoke
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npx cypress run --config baseUrl=$BASE_URL
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: cypress-screenshots
          path: cypress/screenshots`,

  gitlab: `stages:
  - prepare
  - test
  - report

variables:
  BASE_URL: "${SANDBOX_BASE}"

default:
  image: node:20-alpine
  cache:
    key: \${CI_COMMIT_REF_SLUG}
    paths:
      - node_modules/

health_check:
  stage: prepare
  script:
    - apk add --no-cache curl jq
    - curl -fsS "$BASE_URL/health"
    - curl -fsS "$BASE_URL/api/meta" | jq '.version'

api_tests:
  stage: test
  script:
    - npm ci
    - npm run test:api
  artifacts:
    when: always
    reports:
      junit: reports/junit.xml

e2e_playwright:
  stage: test
  script:
    - npx playwright install --with-deps chromium
    - npx playwright test --config playwright.config.ts
  variables:
    PLAYWRIGHT_BASE_URL: "$BASE_URL"`,

  jenkins: `pipeline {
  agent any
  environment {
    BASE_URL = '${SANDBOX_BASE}'
  }
  stages {
    stage('Health') {
      steps {
        sh 'curl -fsS "$BASE_URL/health"'
      }
    }
    stage('Parallel tests') {
      parallel {
        stage('API') {
          steps {
            sh 'npm ci && npm run test:api'
          }
          post {
            always {
              junit 'reports/junit.xml'
            }
          }
        }
        stage('E2E') {
          steps {
            sh 'npx playwright test'
          }
        }
      }
    }
  }
}`,

  azure: `trigger:
  - main

pool:
  vmImage: ubuntu-latest

variables:
  BASE_URL: '${SANDBOX_BASE}'

stages:
- stage: Validate
  jobs:
  - job: HealthAndMeta
    steps:
    - script: |
        curl -fsS "$(BASE_URL)/health"
        curl -fsS "$(BASE_URL)/api/meta"
      displayName: Sandbox health gate

- stage: Test
  jobs:
  - job: ApiSuite
    steps:
    - task: NodeTool@0
      inputs:
        versionSpec: '20.x'
    - script: npm ci && npm run test:api
      displayName: API smoke tests
    - task: PublishTestResults@2
      inputs:
        testResultsFormat: JUnit
        testResultsFiles: 'reports/junit.xml'`,

  circleci: `version: 2.1

orbs:
  node: circleci/node@6.1.0

parameters:
  base-url:
    type: string
    default: "${SANDBOX_BASE}"

jobs:
  health:
    docker:
      - image: cimg/base:stable
    steps:
      - run:
          name: Health check
          command: curl -fsS << pipeline.parameters.base-url >>/health

  api:
    executor: node/default
    steps:
      - checkout
      - node/install-packages:
          pkg-manager: npm
      - run: npm run test:api
        environment:
          BASE_URL: << pipeline.parameters.base-url >>

workflows:
  qa-sandbox:
    jobs:
      - health
      - api:
          requires: [health]`,

  bitbucket: `image: node:20

definitions:
  caches:
    npm: node_modules

pipelines:
  default:
    - step:
        name: Health gate
        script:
          - apt-get update && apt-get install -y curl
          - curl -fsS ${SANDBOX_BASE}/health
    - step:
        name: API tests
        caches:
          - npm
        script:
          - npm ci
          - npm run test:api
        artifacts:
          - reports/**
`,
}

export function getCicdMeta() {
  return {
    name: 'TestFlow CI/CD',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    healthEndpoint: `${SANDBOX_BASE}/health`,
    providers: CICD_PROVIDERS.map(({ id, name, slug, file, tags, summary }) => ({
      id, name, slug, file, tags, summary,
    })),
    stages: ['prepare', 'test', 'report', 'deploy'],
    lab: `${SANDBOX_BASE}/cicd/lab.html`,
  }
}

export function listCicdTemplates() {
  return CICD_PROVIDERS.map((provider) => ({
    id: provider.id,
    name: provider.name,
    file: provider.file,
    template: TEMPLATES[provider.id],
  }))
}

export function getCicdTemplate(id) {
  const provider = CICD_PROVIDERS.find((p) => p.id === id)
  if (!provider) return null
  return {
    ...provider,
    template: TEMPLATES[id],
    baseUrl: SANDBOX_BASE,
  }
}
