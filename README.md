# Dataset Governance

Dataset lineage, consent, license, sensitivity, retention, access.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `datasets.datasets`
- `datasets.versions`
- `datasets.lineage`
- `datasets.consent-records`
- `datasets.license-terms`
- `datasets.retention-policies`
- `datasets.access-requests`

## Hard dependencies

- `auth-core`
- `entitlements-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.
