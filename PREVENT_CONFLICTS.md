# Merge Conflict Prevention Analysis

This document outlines strategies to minimize merge conflicts and enable parallel development by multiple agents in the Sticker Dream codebase. The primary goal is to achieve a modular architecture where components are small, focused, and loosely coupled.

## Analysis of Current State

### 1. Monolithic Files
The current codebase relies heavily on two large files:
- **`src/client.ts`**: Contains all frontend logic, including DOM manipulation, audio recording, API interaction, and event handling. This is a high-risk area for conflicts as multiple features (e.g., UI updates, new audio features) would modify this single file.
- **`src/server.ts`**: Handles server setup, API routing, and image generation logic. While smaller than `client.ts`, it combines routing and business logic, making it prone to conflicts if multiple endpoints are added or modified simultaneously.

### 2. Lack of Typed Specifications
There is no shared type definition for the API communication between the client and server.
- The client sends `{ prompt }` to `/api/generate`.
- The server expects `{ prompt }` but types it implicitly.
- **Risk**: If one side changes the contract (e.g., adding a new field), the other side might break without warning, leading to runtime errors and integration conflicts.

### 3. Architecture
- **Frontend**: Currently written in Vanilla TypeScript with direct DOM manipulation. This makes it difficult to reuse components or logic, increasing the likelihood of code duplication and conflicts when refactoring.
- **Backend**: Uses Hono with a single file structure.
- **Recommendation**: The `vite.config.ts` file contains a TODO to "Upgrade this project to use the Astro Framework with React". This is a strong architectural direction that aligns with conflict prevention by encouraging component-based development.

### 4. Testing
- **Current**: Basic end-to-end test with Playwright (`tests/verify.spec.ts`) that takes a screenshot.
- **Gap**: Lack of unit tests for individual modules (e.g., audio processing, image generation). Refactoring without these tests carries a high risk of regression.

## Discrete Action Items

To improve productivity and prevent conflicts, the following steps should be taken:

### Phase 1: Foundation & Typing

1.  **Create Shared Types** (Completed on 2026-02-22):
    -   Create a `src/shared` directory (or a separate package if using a monorepo structure).
    -   Define API request/response types in `src/shared/types.ts`.
    -   Import these types in both `src/client.ts` and `src/server.ts` to ensure contract consistency.

2.  **Explicitly Discourage Barrel Files**:
    -   Do not use `index.ts` files to re-export modules. Import directly from the specific file (e.g., `import { Type } from './shared/types'` instead of `import { Type } from './shared'`).
    -   **Reason**: Barrel files can cause circular dependency issues and make tree-shaking harder, leading to complex merge conflicts during refactoring.

### Phase 2: Modularization

3.  **Refactor `src/client.ts`**:
    -   Break down the monolith into smaller, focused modules:
        -   `src/client/audio.ts`: Logic for `MediaRecorder` and audio processing.
        -   `src/client/ui.ts`: Functions for updating the DOM (e.g., `updateStatus`, `showImage`).
        -   `src/client/api.ts`: API client functions using the shared types.
    -   Keep `src/client.ts` as a thin entry point that orchestrates these modules.

4.  **Refactor `src/server.ts`** (Completed on 2026-02-23):
    -   Extract image generation logic into `src/server/ai.ts` or `src/services/ai.ts`.
    -   Keep `src/server.ts` focused on route definitions and server configuration.

### Phase 3: Component Architecture (Astro + React)

5.  **Adopt Astro + React**:
    -   Follow the `vite.config.ts` TODO to migrate to Astro.
    -   Create React components for the UI (e.g., `<RecordButton />`, `<Transcript />`, `<ImageDisplay />`).
    -   This naturally isolates UI logic and styles, significantly reducing the chance of conflicts when working on different parts of the interface.

### Phase 4: Testing

6.  **Add Unit Tests**:
    -   Write unit tests for the newly created modules (e.g., testing `api.ts` with mocks, testing `ai.ts` logic).
    -   Ensure tests run quickly and reliably to catch regressions early.

## Workflow Guidelines

-   **Small, Focused PRs**: Agents should work on one specific module or component at a time.
-   **No "Catch-all" Files**: Avoid creating files like `utils.ts` or `helpers.ts` which tend to become dumping grounds. Name files by their specific domain (e.g., `date-formatting.ts`, `string-manipulation.ts`).
-   **Type-First Development**: When adding a new feature, define the types first in the shared directory before implementing the logic.
