# 0xnull Three Experiments

A `pnpm` + Turborepo monorepo for rapidly building small Three.js experiments in TypeScript. Vanilla Three.js is the default workflow, and React Three Fiber is available when a project benefits from React.

## Requirements

- Node.js 20+
- `pnpm` 10+

## Setup

```bash
pnpm install
```

## Repo Structure

```text
apps/
  starter-r3f/
  starter-vanilla/
packages/
  three-utils/
  typescript-config/
scripts/
  new-project.mjs
templates/
  r3f/
  vanilla/
```

- `apps/` contains runnable experiments.
- `packages/three-utils` contains small shared helpers that have already proven reusable.
- `packages/typescript-config` centralizes TS config presets.
- `templates/` powers project creation for both humans and agents.

## Root Commands

```bash
pnpm dev
pnpm build
pnpm typecheck
pnpm lint
pnpm clean
pnpm new
```

### Run a single experiment

```bash
pnpm turbo dev --filter starter-vanilla
pnpm turbo build --filter starter-r3f
pnpm turbo typecheck --filter my-new-project
```

You can also run commands from inside a specific app:

```bash
cd apps/starter-vanilla
pnpm dev
```

## Create a New Experiment

Project names must be unique kebab-case strings like `orbit-study` or `shader-lab`.

### Interactive mode

```bash
pnpm new
```

The command will ask for:

- project name
- template: `vanilla` or `r3f`

### Non-interactive one-liner

This is the agent-safe path because it never waits for terminal input when both flags are present.

```bash
pnpm new --name orbit-study --template vanilla
pnpm new --name particle-lab --template r3f
```

### What gets generated

Each new project includes:

- its own `package.json`
- `tsconfig.json`
- `vite.config.ts`
- starter source files
- matching dependencies for the selected template

After generating a new project, run `pnpm install` once so the workspace lockfile and dependencies include the new app before building or running it.

## Daily Workflow

1. Create a new experiment with `pnpm new --name <project-name> --template <vanilla|r3f>`.
2. Install dependencies with `pnpm install` if the lockfile changed or this is the first generated app in the session.
3. Run the new app with `pnpm turbo dev --filter <project-name>`.
4. Promote repeated logic into `packages/three-utils` only after it is useful in more than one experiment.

## When to Use `packages/three-utils`

Keep code inside an app when it is specific to that experiment.

Move code into `packages/three-utils` when:

- it has already been copied or reimplemented in multiple apps
- it is framework-agnostic or broadly useful
- it reduces setup friction without hiding important scene logic

Good shared candidates:

- renderer bootstrap
- animation loop helpers
- resize handling
- small scene utilities

Bad early shared candidates:

- experiment-specific scene composition
- app-specific materials/shaders
- abstractions that make simple experiments harder to read

## Starter Apps

- `starter-vanilla`: reference project for plain Three.js + TypeScript.
- `starter-r3f`: reference project for React + React Three Fiber + TypeScript.

Use them as living examples and as the source of truth for generated app structure.
