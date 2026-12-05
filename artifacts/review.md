# Code Review: US-HRM-001-TC-01

## Findings

### Medium - The load wait is weaker than the scenario requirement

- **Where:** [tests/US-HRM-001-TC-01.spec.ts](tests/US-HRM-001-TC-01.spec.ts#L6)
- **Evidence:** `waitUntil: 'domcontentloaded'` waits for the DOM to be ready, not for the full page load that the scenario describes.
- **Impact:** The test can begin its checks after the document loads but before page resources or SPA initialization finish. The following locator assertions do auto-wait and reduce the practical risk, but they do not make the navigation step match the stated scenario precisely.
- **Recommendation:** Use the default `load` wait or wait on a stable login-page readiness signal. Avoid `networkidle` for this external application.

### Medium - The submit action assertion can pass for the wrong control

- **Where:** [tests/US-HRM-001-TC-01.spec.ts](tests/US-HRM-001-TC-01.spec.ts#L11)
- **Evidence:** `button[type="submit"]` identifies the HTML element by behavior but does not verify that it is the visible "Login" action.
- **Impact:** A different submit button or a similarly typed control could satisfy the assertion even though the user-facing login action is missing or renamed.
- **Recommendation:** Assert the accessible role and name, for example `getByRole('button', { name: 'Login' })`, subject to OrangeHRM's actual accessible name.

### Medium - URL validation is brittle and can misreport valid navigation

- **Where:** [tests/US-HRM-001-TC-01.spec.ts](tests/US-HRM-001-TC-01.spec.ts#L8)
- **Evidence:** `toHaveURL(loginUrl)` requires an exact URL string.
- **Impact:** A valid trailing slash, redirect, or innocuous query parameter can turn a successful login-page load into a failure. Conversely, exact matching may also hide a redirect to a different route that happens to share the document string semantics if the application changes.
- **Recommendation:** Assert the intended authentication-route pattern and optionally verify the application origin separately. Keep the URL definition in a project-level base URL or the existing test environment configuration instead of duplicating it in the spec.

### Low - Project configuration and the spec are not connected through `baseURL`

- **Where:** [playwright.config.ts](playwright.config.ts#L21-L28) and [tests/US-HRM-001-TC-01.spec.ts](tests/US-HRM-001-TC-01.spec.ts#L3)
- **Evidence:** `baseURL` is commented out, and the external URL is hardcoded in the test.
- **Impact:** Configuration is not reusable across environments and local/test URL changes require editing the spec. It also increases drift with [artifacts/scenarios.md](artifacts/scenarios.md#L5), which separately stores the login URL.
- **Recommendation:** Define `baseURL` from environment/test configuration and navigate with a relative login path. Do not infer credentials or introduce environment secrets into this page-only scenario.

### Low - The implementation does not demonstrate project conventions for reusable locators or Page Object Model

- **Where:** [tests/US-HRM-001-TC-01.spec.ts](tests/US-HRM-001-TC-01.spec.ts#L9-L11)
- **Evidence:** All field and button locators are declared inline in a single test. There is no nearby login page object or shared locator module in the repository.
- **Impact:** Repeated OrangeHRM login locators will duplicate selectors and make maintenance harder as TC-02 through TC-10 are implemented.
- **Recommendation:** Add a focused `LoginPage` page object or shared login-page locators when more login scenarios are added. Keep scenario-specific assertions in the spec.

## Positive Coverage

- The test title directly references `US-HRM-001-TC-01`, providing clear traceability to [artifacts/scenarios.md](artifacts/scenarios.md#L11).
- The scenario's three visible UI expectations are all asserted: username field, password field, and submit action.
- The Playwright fixture creates a fresh page and browser context per test, so this scenario performs no shared-state mutation and is isolated from the other tests.
- The only active project is Chromium, and the test uses Playwright locators and auto-waiting assertions rather than manual delays or direct DOM polling.

## Change Summary

The implementation covers the scenario's core visible elements and is isolated, but navigation and action assertions can be made more precise. Prefer the full-load readiness state, a role/name assertion for Login, route-oriented URL matching, and configuration-driven `baseURL`. Add reusable login-page locators or a Page Object when the login suite expands.
