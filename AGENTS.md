# Agent Instructions - Crawler TS

This document provides essential guidelines and workflows for AI agents working on this project.

## Core Principles
- **No Broken Code:** Never commit code that fails to compile or passes tests.
- **Conventional Commits:** Use the [Conventional Commits](https://www.conventionalcommits.org/) specification for all commit messages.
- **ESM First:** This project uses ECMAScript Modules (ESM). Always use `.js` extensions in relative imports within `.ts` files.

## Mandatory Pre-Commit Workflow
Before performing any `git commit`, you MUST execute the following validation steps:

1. **Type Check:** Run `npx tsc --noEmit` to ensure there are no TypeScript errors.
2. **Build:** Run `npx tsc` to verify the project builds correctly into the `dist/` directory.
3. **Test:** Run `npm test` to ensure all unit tests pass.
4. **Manual Verification (Optional but Recommended):** Run the crawler against a live URL:
   ```bash
   node dist/index.js https://example.com
   ```

If any of these steps fail, do NOT commit. Fix the issues and restart the validation process.

## Project Structure
- `src/`: Source code (`.ts`).
- `tests/`: Unit tests using Jest (`.test.ts`).
- `dist/`: Compiled output (ignored by git).
- `jest.config.cjs`: Jest configuration for ESM support.
- `tsconfig.json`: TypeScript configuration.

## Common Tasks
- **Running Tests:** `$env:NODE_OPTIONS='--experimental-vm-modules'; npm test` (Windows PowerShell) or `NODE_OPTIONS='--experimental-vm-modules' npm test` (Linux/macOS).
- **Building:** `npx tsc`
- **Execution:** `node dist/index.js <url>`
