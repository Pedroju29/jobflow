
# Contributing to JobFlow

## Overview

JobFlow follows a structured development workflow focused on maintainability, code quality and clear version control practices.

## Development Workflow

1. Update the main branch.
2. Create a new branch for the task.
3. Implement the required changes.
4. Test and validate the implementation.
5. Create meaningful commits.
6. Push the branch to GitHub.
7. Open a pull request.
8. Review and merge the changes.
9. Synchronise the local main branch.

## Branch Naming

Use descriptive branch names with an appropriate prefix.

| Prefix | Purpose |
| --- | --- |
| feature/ | New functionality |
| fix/ | Bug fixes |
| docs/ | Documentation |
| refactor/ | Code restructuring |
| test/ | Automated testing |
| chore/ | Maintenance tasks |

Examples:

- feature/dashboard
- fix/login-validation
- docs/update-readme
- refactor/api-services
- test/authentication

## Commit Messages

JobFlow follows the Conventional Commits format.

```text
type(scope): description
```

The scope is optional.

### Commit Types

| Type | Purpose |
| --- | --- |
| feat | New functionality |
| fix | Bug fixes |
| docs | Documentation changes |
| style | Code formatting changes |
| refactor | Code restructuring |
| test | Testing changes |
| chore | Maintenance tasks |
| build | Build system changes |
| ci | Continuous integration changes |

### Examples

```text
feat(dashboard): add application statistics
fix(auth): handle expired sessions
docs: update installation instructions
refactor(api): simplify request handling
test(auth): add login validation tests
chore: update dependencies
```

## Code Quality

- Use TypeScript for type safety.
- Follow consistent naming conventions.
- Create reusable and focused components.
- Avoid unnecessary code duplication.
- Maintain separation of concerns.
- Consider accessibility and responsive design.
- Never commit credentials or sensitive information.
- Keep documentation up to date.

## Frontend Validation

Run the following commands from the client directory before submitting frontend changes:

```bash
npm run lint
npm run build
```

Automated testing requirements will be added as the project develops.

## Pull Requests

Pull requests should include:

- A clear title.
- A summary of the changes.
- The reason for the changes.
- Testing and validation details.
- Screenshots when relevant to interface changes.

Changes should be reviewed before merging into the main branch.

## Security

Never commit:

- Environment files containing secrets.
- API keys.
- Database credentials.
- Authentication secrets.
- Personal user information.

Use environment variables for sensitive configuration.

## Documentation

Update the README and relevant documentation whenever significant functionality or architectural changes are introduced.
