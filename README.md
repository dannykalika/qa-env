# qa-env

A CLI utility built with Node.js. This tool orchestrates local microservice test environments, validates network health boundaries, seeds mock database states, and executes automated quality gates via a single command interface.

## The Intent

In complex microservice architectures, engineers frequently suffer from "local environment friction," flaky test suites caused by hitting APIs before they are fully booted up, misconfigured local Docker networks, or desynchronized database states.

This project eliminates the problem by abstracting environment readiness into a deterministic, automated workflow. By building a unified gateway command (`qa-env bootstrap`), the platform:
1. **Orchestrates Infrastructure:** Programmatically spins up isolated container infrastructure.
2. **Validates Health Boundaries:** Implements a network polling circuit to guarantee services are responsive before proceeding.
3. **Guarantees State Baseline:** Triggers localized data seeding scripts to reset transactions to a known baseline.
4. **Executes Quality Gates:** Conditionally handles headless parallel validation via automated smoke suites.

## Tech Stack & Dependencies

*   **Runtime Engine:** Node.js (v18+)
*   **Containerization:** Docker
*   **CLI Framework:** Commander.js
*   **Terminal Interface:** Chalk
*   **Process Execution:** Execa
*   **Compilation/Execution Engine:** TypeScript Compiler (`tsc`) & `tsx`

## Setup & Usage

- Clone the repo
- Install dependencies
  - `npm install`
- Build the project
  - `npm run build`
- Register globals
  - `npm link`
- Run the CLI
  - `qa-env bootstrap` 
- Run with quality gates
  - `qa-env bootstrap --smoke` 