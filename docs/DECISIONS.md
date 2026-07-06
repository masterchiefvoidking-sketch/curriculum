# Architecture Decisions

## ADR-001: Local-First Library

**Decision:** Curriculum is a TypeScript library with no server, no UI, and no persistence.

**Rationale:** Consistent with sibling knowledge machines (encyclopedia, library, citations). Downstream systems (workbench, learning-workbench) provide interfaces and persistence.

**Consequences:** All state is in-memory. Consumers manage storage and lifecycle.

## ADR-002: Knowledge References, Not Duplication

**Decision:** Lessons reference external knowledge objects via `KnowledgeReference` rather than embedding content.

**Rationale:** Curriculum structures learning; it does not own source knowledge. Encyclopedia articles, library texts, and research notes remain authoritative in their respective repositories.

**Consequences:** No content sync needed. References may become stale if source objects are deleted.

## ADR-003: Assessment Types Without Execution

**Decision:** Nine assessment types are modeled (`quiz`, `worksheet`, `project`, etc.) but no quiz engine is implemented.

**Rationale:** Curriculum defines what verification methods exist. Execution belongs in future learning-workbench or a dedicated assessment engine.

**Consequences:** Assessment objects are structural metadata only.

## ADR-004: Immutable-Style Mutations

**Decision:** All update functions return new objects rather than mutating in place.

**Rationale:** Consistent with encyclopedia and citations patterns. Enables predictable state management for consumers.

**Consequences:** Slightly more allocation; consumers must reassign results.

## ADR-005: Validation as Separate Concern

**Decision:** `validateCurriculum()` operates on a `CurriculumContext` containing all related entities, not on individual objects.

**Rationale:** Curriculum rules span entity boundaries (lessons reference objectives, paths reference modules). Cross-entity validation requires full context.

**Consequences:** Consumers must assemble context before validating.

## ADR-006: Health Scoring

**Decision:** Health score (0–100) combines completeness ratio with error/warning penalties.

**Rationale:** Provides a single metric for curriculum quality without requiring full validation pass/fail.

**Consequences:** Score is heuristic; thresholds for "healthy" are consumer-defined.

## ADR-007: Six-Stage Lifecycle

**Decision:** Curriculum entities use `draft → review → active → published → deprecated → archived`.

**Rationale:** Extends the four-stage lifecycle used by encyclopedia with `active` (approved but not yet published) and `review` (under design review).

**Consequences:** Consumers must handle six states; no enforced transition rules in the library.

## ADR-008: ESM with .js Extensions

**Decision:** Use ES modules with `.js` import extensions and `NodeNext` module resolution.

**Rationale:** Consistent with all sibling TypeScript knowledge machines. Future-proofs for Node.js native ESM.

**Consequences:** Import paths use `.js` even in `.ts` source files.

## ADR-009: Zero Production Dependencies

**Decision:** No runtime dependencies; only devDependencies for TypeScript, Vitest, and ESLint.

**Rationale:** Minimal footprint for a structural library. No framework lock-in.

**Consequences:** Consumers bring their own utilities (e.g., persistence, HTTP).

## ADR-010: ProgressionMap as First-Class Entity

**Decision:** Progression maps are separate from learning paths, allowing multiple progression views of the same curriculum.

**Rationale:** A learning path defines module sequence; a progression map can span paths, modules, and lessons in a flat ordered list with prerequisite edges.

**Consequences:** Some redundancy between path module order and progression sequence; consumers choose which to use.
