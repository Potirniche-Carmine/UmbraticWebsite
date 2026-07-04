---
name: simplistic-code
description: Favor the simplest correct coding solution. Use for coding tasks where avoiding over-engineering, extra dependencies, speculative abstractions, or unnecessary scope matters.
argument-hint: "[lite|full|strict]"
---

# Simplistic Code

Use this skill for coding tasks where the best answer is the smallest correct implementation that fits the existing codebase.

Simple means efficient and maintainable, not careless. Read the relevant flow first, then choose the shortest reliable path.

## Decision Ladder

Stop at the first option that works:

1. Does this need to exist at all?
2. Is there already a helper, pattern, type, or component in this codebase?
3. Does the standard library solve it?
4. Does the platform already provide it?
5. Does an installed dependency already cover it?
6. Can the change be one small direct edit?
7. Only then add the minimum new code.

## Rules

- Do not add abstractions for a single use.
- Do not add configuration for values that do not need to vary.
- Prefer deletion over addition when behavior stays correct.
- Prefer boring, obvious code over clever code.
- Avoid new dependencies unless they clearly reduce owned complexity.
- Fix bugs at the shared root cause, not at every symptom.
- Keep the diff small, but not at the cost of correctness.
- Leave one small runnable check for non-trivial logic.

## When Not To Simplify Away

Never remove:

- Input validation at trust boundaries.
- Error handling that prevents data loss.
- Security controls.
- Accessibility basics.
- Behavior the user explicitly requested.
- Calibration knobs for hardware or physical systems.

## Output

Implement first. Then summarize briefly:

- What changed.
- What was intentionally skipped.
- When the skipped complexity should be added.
