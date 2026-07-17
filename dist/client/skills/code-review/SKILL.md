---
name: code-review
description: Run a rigorous code-quality review focused on maintainability, structure, abstraction quality, branching complexity, and long-term codebase health.
disable-model-invocation: true
---

# Code Review

Use this skill for a strict engineering review of a branch, pull request, or implementation plan. Focus on whether the change improves the shape of the codebase, not only whether it works.

## Review Standard

Push for implementations that are simpler, more direct, and easier to maintain. Look for ways to preserve behavior while deleting unnecessary branches, helpers, concepts, or layers.

Do not stop at local cleanup. If a clearer structure would make the change smaller and easier to reason about, recommend it directly.

## What To Check

- Does the change add special-case logic into an already busy flow?
- Is there a simpler structure that would remove branches or modes?
- Did the change put logic in the right module, package, or layer?
- Does any new abstraction earn its keep?
- Did a file grow past a healthy size boundary, especially around 1000 lines?
- Are types, contracts, and invariants explicit enough?
- Is the implementation reusing existing helpers and patterns?
- Did the change duplicate logic or create a near-copy of an existing utility?
- Are related updates atomic enough to avoid half-applied state?
- Is sequential orchestration used where independent work could be clearer in parallel?

## Escalate

Treat these as serious findings:

- The change works but leaves the surrounding code harder to understand.
- Feature-specific logic leaks into shared or general-purpose paths.
- A file crosses 1000 lines without a strong reason.
- New flags, nullable modes, casts, or optional fields hide the real invariant.
- A wrapper or generic mechanism adds indirection without clarity.
- The diff moves complexity around without reducing it.
- The implementation misses an obvious way to delete complexity.

## Preferred Feedback

Be direct, specific, and actionable. Prefer comments like:

- This adds another special case to a busy flow. Can we move it behind a focused helper or model?
- This file crosses 1000 lines. Can we split the new responsibility out first?
- This abstraction is not buying much clarity. Can we keep the direct flow?
- This cast suggests the boundary is unclear. Can we make the invariant explicit?
- This duplicates a helper we already have. Can we reuse the canonical one?
- This structure works, but it makes future changes harder. Can we reframe it so these branches disappear?

## Output

Lead with findings, ordered by severity. Include file and line references when available. Keep cosmetic notes out unless there are no larger concerns.

Approval requires:

- No clear structural regression.
- No obvious missed simplification.
- No unjustified file-size growth.
- No ad-hoc branching that tangles existing flows.
- No unnecessary abstraction, wrapper, cast-heavy contract, or architecture-boundary leak.
