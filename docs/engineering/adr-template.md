# Architecture Decision Record (ADR) Template

Version: 1.0

Status: Active

Owner: Engineering

---

# Purpose

Architecture Decision Records (ADRs) capture significant engineering decisions that have long-term impact on Pyrintu's systems.

They preserve the reasoning behind decisions so future contributors understand the context without relying on tribal knowledge.

ADRs should be concise, factual, and focused on one decision.

---

# Naming Convention

ADR files use the following format:

adr-0001-short-title.md

Examples:

adr-0001-monorepo-architecture.md

adr-0002-design-system-governance.md

adr-0003-api-versioning.md

Numbers are sequential and never reused.

---

# Template

## Title

A short, descriptive name for the decision.

---

## Status

One of:

- Proposed
- Accepted
- Superseded
- Deprecated

---

## Date

Date the decision was accepted.

---

## Context

Describe the problem, constraints, and background that led to this decision.

Focus on facts rather than opinions.

---

## Decision

Describe the chosen solution clearly and unambiguously.

This section should answer:

"What are we doing?"

---

## Alternatives Considered

Summarize the main alternatives that were evaluated and explain why they were not selected.

---

## Consequences

Document the expected outcomes of the decision.

Include both benefits and trade-offs.

---

## Follow-up Actions

List any implementation work, documentation updates, or future reviews required.

---

# Writing Guidelines

An ADR should:

- Describe one decision.
- Remain concise.
- Avoid implementation details.
- Be understandable without external context.
- Reference related ADRs when appropriate.

---

# Governance

An ADR is required for decisions that:

- Change system architecture.
- Introduce major infrastructure.
- Affect multiple products.
- Modify engineering standards.
- Establish long-term technical direction.

Routine implementation decisions do not require ADRs.

---

# Lifecycle

1. Draft
2. Review
3. Accept
4. Implement
5. Revisit if superseded

Historical ADRs are never deleted.

If a decision changes, create a new ADR that supersedes the previous one.

---

# Success Criteria

A successful ADR allows a future engineer to understand:

- The problem.
- The decision.
- The reasoning.
- The alternatives.
- The long-term implications.

without requiring additional explanation.

---

End of Template