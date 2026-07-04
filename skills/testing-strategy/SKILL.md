---
name: testing-strategy
description: Design test strategies and test plans. Use when the user asks how to test, what tests are needed, or how to balance coverage, speed, and maintenance.
---

# Testing Strategy

Design effective testing strategies that balance coverage, speed, confidence, and maintenance cost.

## Testing Pyramid

```text
        /  E2E  \          Few, slower, high confidence
       / Integration \      Some, medium speed
      /   Unit Tests  \     Many, fast, focused
```

## Strategy By Component

- API endpoints: unit tests for business logic, integration tests for HTTP behavior, contract tests for consumers.
- Data pipelines: input validation, transformation correctness, idempotency, replay behavior, and bad-data cases.
- Frontend: component tests, interaction tests, accessibility checks, and visual regression where UI stability matters.
- Infrastructure: smoke tests, deployment checks, load tests, and controlled failure testing.

## What To Cover

Prioritize:

- Business-critical paths.
- Error handling.
- Edge cases.
- Security boundaries.
- Data integrity.
- Cross-service contracts.

Usually skip:

- Trivial getters and setters.
- Framework behavior.
- One-off scripts with no meaningful risk.

## Output

Produce a test plan with:

- Areas to test.
- Test type for each area.
- Coverage targets.
- Example test cases.
- Existing coverage gaps.
- The smallest useful next test to write first.
