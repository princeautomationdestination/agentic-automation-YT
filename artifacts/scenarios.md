# Manual Test Cases: OrangeHRM Login Flow

**Story:** US-HRM-001  
**Application:** OrangeHRM  
**Login URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

**Scope note:** The local story has no acceptance criteria or test credentials. Use only valid accounts supplied by the test environment; do not infer or hardcode credentials. Scenarios marked as standard cover common login-page behavior and do not claim additional story requirements.

| Scenario ID | Scenario | Preconditions | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|
| US-HRM-001-TC-01 | Open the login page | Browser is available and the network can reach the application. | 1. Open the login URL. 2. Wait for the page to finish loading. | Login URL from the story. | The OrangeHRM login page loads, with username and password fields and a login action visible. |
| US-HRM-001-TC-02 | Login with valid credentials | A valid username and password have been supplied for the test environment. | 1. Open the login page. 2. Enter the valid username. 3. Enter the valid password. 4. Select Login. | Valid username: environment-provided test value; Valid password: environment-provided test value. | The user is authenticated and redirected to the authorized application area. |
| US-HRM-001-TC-03 | Login with blank username and password | The login page is open. | 1. Leave both credential fields blank. 2. Select Login. | Username: blank; Password: blank. | Login is not completed. Validation is shown for the required fields. |
| US-HRM-001-TC-04 | Login with blank username | The login page is open; a password is available for testing. | 1. Leave Username blank. 2. Enter a password value. 3. Select Login. | Username: blank; Password: environment-provided test value. | Login is not completed. A required-field validation is shown for Username. |
| US-HRM-001-TC-05 | Login with blank password | The login page is open; a valid username is available for testing. | 1. Enter a valid test username. 2. Leave Password blank. 3. Select Login. | Username: environment-provided test value; Password: blank. | Login is not completed. A required-field validation is shown for Password. |
| US-HRM-001-TC-06 | Login with invalid credentials | The login page is open. | 1. Enter a clearly invalid username. 2. Enter a clearly invalid password. 3. Select Login. | Use test values not associated with an account; do not reveal or guess real credentials. | Login is not completed and an authentication or invalid-credentials message is displayed. The user remains on or is returned to the login page. |
| US-HRM-001-TC-07 | Password field masks entered text | The login page is open. | 1. Enter text in the Password field. 2. Observe the field during entry. | Any non-sensitive disposable test text. | Entered password characters are masked and are not readable as plain text. |
| US-HRM-001-TC-08 | Access the forgot-password flow | The login page is open. | 1. Select Forgot your password? on the login page. | No credential input required for navigation. | The application opens its password-reset or password-reset-request flow. |
| US-HRM-001-TC-09 | Submit an empty forgot-password request | The forgot-password page is open. | 1. Leave Username blank. 2. Submit the password-reset request. | Username: blank. | The reset request is not submitted, and required-field validation is shown for Username. |
| US-HRM-001-TC-10 | Log out after a successful login | A user is successfully logged in. | 1. Open the user menu. 2. Select Logout. | Use the account from US-HRM-001-TC-02. | The session ends and the user is returned to the login page or another unauthenticated entry point. |
