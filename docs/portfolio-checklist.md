# Portfolio readiness

This is an historical prototype, not a production-ready service.

## Changes in this branch

- Local-only example environment; remove tracked frontend environment file.
- Loopback-only Docker port bindings and configurable CORS allowlist.
- Remove request body logging from login.
- Require a valid JWT and active database user for protected route groups; restrict user administration to existing administrator roles.
- Keep the original main branch unchanged while reviewing.

## Verification gates

- Run npm ci and compile both applications; resolve any existing errors.
- Verify mock frontend behavior with no external network dependency.
- Test unauthenticated, expired-token, inactive-user and role-denied requests.
- Add object-level authorization and site/tenant scoping; current route guard is only a baseline.
- Review token renewal, password handling, registration, email delivery, logging, dependency advisories and rate limits.
- Remove corporate images, names, mock customer identifiers and any hardcoded endpoints after checking references. Obtain authorization to publish the underlying code.
- Review Git history for sensitive material. Removing a file from a branch does not erase prior commits. Rotate any exposed credentials.
- Verify a fully synthetic demo; document screenshots, API schemas and automated tests only after validation.
