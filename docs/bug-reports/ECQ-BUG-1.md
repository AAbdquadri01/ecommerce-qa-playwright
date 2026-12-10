# Bug Report: ECQ-BUG-1 — Session Cookie Missing `HttpOnly` Security Attribute

## Defect Metadata
* **Bug ID:** ECQ-BUG-1
* **Related Story / Test Case:** `ECQ-4` / `@SEC-T2` (`tests/security-checks.spec.js`)
* **Target Environment:** `https://www.saucedemo.com` (Production Demo)
* **Severity:** Medium
* **Priority:** P2
* **Status:** Open (Documented via Automated Security Verification)

## Summary
After authenticating as `standard_user`, the application sets the `session-username` cookie via client-side JavaScript without the `HttpOnly` flag, exposing session state to `document.cookie`.

## Steps to Reproduce
1. Navigate to `https://www.saucedemo.com/`.
2. Log in using valid credentials (`standard_user` / `secret_sauce`).
3. Open browser DevTools (`Application` → `Cookies`) or inspect `context.cookies()` in Playwright (`@SEC-T2`).
4. Inspect the attributes of the `session-username` cookie.

## Expected Result
Session-tracking cookies should be issued by the server via the `Set-Cookie` HTTP response header with `HttpOnly`, `Secure`, and `SameSite=Strict` (or `Lax`) attributes enabled so client-side scripts cannot read them.

## Actual Result
The `session-username` cookie is created client-side with `httpOnly: false`, making it directly accessible via `document.cookie` in the browser console.

## Security Impact
If a Cross-Site Scripting (XSS) vulnerability is introduced anywhere on the domain, malicious JavaScript can read `document.cookie` to exfiltrate session identifiers or impersonate active user sessions.

## Recommended Remediation
Move session issuance from client-side JavaScript to an authenticated server-side endpoint returning:
```http
Set-Cookie: session-username=<token>; Path=/; Secure; HttpOnly; SameSite=Strict
