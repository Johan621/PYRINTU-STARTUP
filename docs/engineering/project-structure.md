# Project Structure Standard

Version: 1.0

Status: Active

Owner: Engineering

---

# Purpose

This document defines the standard structure for all software projects developed by Pyrintu.

A consistent project structure improves maintainability, onboarding, automation, documentation, and engineering quality.

Every project should feel familiar regardless of its domain or implementation technology.

---

# Objectives

The project structure should:

- Promote consistency.
- Encourage separation of concerns.
- Scale from small projects to enterprise systems.
- Support reusable engineering patterns.
- Reduce cognitive load for contributors.
- Enable automation and tooling.

---

# Principles

## Predictability

Engineers should know where code belongs without searching through the repository.

---

## Single Responsibility

Each directory should have one clearly defined responsibility.

---

## Scalability

Project organization should continue to work as the project grows in complexity.

---

## Explicitness

Directory names should communicate their purpose clearly.

Avoid ambiguous or temporary naming.

---

## Reusability

Shared logic should be extracted into reusable modules rather than duplicated.

---

# Standard Repository Layout

A typical Pyrintu project should be organized into logical areas such as:

- Application source
- Shared modules
- Static assets
- Configuration
- Documentation
- Tests
- Automation scripts
- Infrastructure
- Build artifacts (generated)
- Tooling

The exact directory names may vary based on technology, but responsibilities must remain consistent.

---

# Source Organization

Application code should be organized by responsibility rather than by arbitrary grouping.

Examples of responsibilities include:

- User Interface
- Business Logic
- Domain Models
- Data Access
- Services
- Integrations
- Utilities
- Configuration

Mixing unrelated responsibilities within the same module should be avoided.

---

# Documentation

Every project should include documentation that explains:

- Purpose
- Architecture
- Setup
- Development workflow
- Deployment
- Important decisions

Documentation should evolve alongside implementation.

---

# Configuration

Configuration should be centralized and version controlled.

Environment-specific values should remain external to the repository where appropriate.

---

# Testing

Tests should be organized in a consistent manner that reflects the structure of the application.

The testing strategy is defined separately in the Testing Strategy document.

---

# Generated Files

Generated files should never become the source of truth.

Whenever practical, generated artifacts should be reproducible from source.

---

# Naming Conventions

Project structures should favor:

- Clear names
- Consistent terminology
- Stable organization
- Descriptive directories

Avoid names such as:

- temp
- misc
- new
- old
- final
- backup

These names indicate unclear ownership and reduce maintainability.

---

# Evolution

Project structures should evolve intentionally.

Significant organizational changes should be documented through an Architecture Decision Record (ADR).

---

# Success Criteria

A project structure is considered successful when:

- New contributors can navigate it quickly.
- Responsibilities are clearly separated.
- Growth does not require major reorganization.
- Documentation aligns with implementation.
- Automation can rely on predictable conventions.

---

End of Document