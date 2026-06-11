export const FLAKY_SCENARIOS = [
  {
    id: 'delayed-button',
    title: 'Delayed appearance',
    description: 'Button renders after a random 2–4s delay — use explicit wait, not fixed sleep.',
    testId: 'scenario-delayed-button',
    strategies: ['waitForSelector', 'expect.poll', 'cy.get timeout'],
  },
  {
    id: 'dynamic-id',
    title: 'Dynamic element ID',
    description: 'Target ID changes on every page load — prefer data-testid or role locators.',
    testId: 'scenario-dynamic-id',
    strategies: ['data-testid', 'getByRole', 'CSS attribute contains'],
  },
  {
    id: 'overlay-dismiss',
    title: 'Blocking overlay',
    description: 'Full-screen overlay blocks clicks for 3s — wait for detachment or invisibility.',
    testId: 'scenario-overlay',
    strategies: ['waitFor hidden', 'locator.isVisible', 'overlay handler'],
  },
  {
    id: 'skeleton-content',
    title: 'Skeleton → content swap',
    description: 'Placeholder skeleton replaced by real content after fetch simulation.',
    testId: 'scenario-skeleton',
    strategies: ['waitFor stable text', 'networkidle', 'assert final state'],
  },
  {
    id: 'stale-replace',
    title: 'Stale element replace',
    description: 'Click re-renders the button node — classic stale element reference.',
    testId: 'scenario-stale',
    strategies: ['re-query locator', 'Playwright auto-retry', 'fresh element reference'],
  },
  {
    id: 'duplicate-flash',
    title: 'Duplicate elements flash',
    description: 'Two identical submit buttons briefly coexist — enforce strict / unique locators.',
    testId: 'scenario-duplicate',
    strategies: ['first()', 'filter visible', 'data-testid unique'],
  },
  {
    id: 'animated-target',
    title: 'Moving target',
    description: 'Button animates position — click may miss without actionability checks.',
    testId: 'scenario-animated',
    strategies: ['scrollIntoView', 'force:false default', 'wait for stable'],
  },
  {
    id: 'race-fetch',
    title: 'Race condition fetch',
    description: 'Multiple API responses arrive out of order — assert on final stable value.',
    testId: 'scenario-race',
    strategies: ['waitForResponse', 'mock API order', 'retry assertion'],
  },
]

export function getStabilityMeta() {
  return {
    type: 'flaky-ui-lab',
    note: 'Intentionally unstable UI patterns for retry/wait strategy training',
    scenarioCount: FLAKY_SCENARIOS.length,
    labUrl: '/stability/lab.html',
    scenarios: FLAKY_SCENARIOS,
  }
}
