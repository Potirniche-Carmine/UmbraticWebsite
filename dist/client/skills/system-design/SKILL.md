---
name: system-design
description: Design systems, services, APIs, data models, and architecture. Use for architecture planning, service boundaries, scaling decisions, and design trade-offs.
---

# System Design

Use this skill to design systems and evaluate architectural decisions clearly.

## Framework

### 1. Requirements

- Functional requirements: what the system must do.
- Non-functional requirements: scale, latency, availability, cost, security, privacy.
- Constraints: team size, timeline, existing stack, regulatory needs.

### 2. High-Level Design

- Major components.
- Data flow.
- API contracts.
- Storage choices.
- External dependencies.

### 3. Deep Dive

- Data model.
- API shape: REST, GraphQL, gRPC, events, or a mix.
- Caching strategy.
- Queue or event design.
- Error handling and retry behavior.
- Consistency model.

### 4. Scale And Reliability

- Load estimates.
- Bottlenecks.
- Horizontal versus vertical scaling.
- Failover and redundancy.
- Monitoring, alerting, and runbooks.

### 5. Trade-Offs

Make trade-offs explicit:

- Complexity.
- Cost.
- Team familiarity.
- Time to market.
- Maintainability.
- Operational risk.

## Output

Produce a structured design document with:

- Assumptions.
- Proposed architecture.
- Data flow.
- APIs and storage.
- Trade-off analysis.
- Risks.
- What to revisit as the system grows.
