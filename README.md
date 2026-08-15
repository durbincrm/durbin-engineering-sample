# Durbin Engineering Sample

This repository contains a deliberately small, representative sample from Durbin's production codebase. It was prepared for technical review while keeping customer data, credentials, infrastructure configuration, proprietary workflows, and the wider application private.

## What is included

### Frontend: time input utilities

`frontend/time-picker-utils.ts` contains the validation and conversion logic behind reusable 12-hour and 24-hour time inputs. The accompanying tests cover boundary values, clamping, looping arrow-key behavior, and AM/PM conversion.

### Backend: privacy-safe SQL fingerprinting

`backend/sql-fingerprint.ts` turns executed SQL into stable, literal-free query fingerprints. It strips comments and values, normalizes placeholders and variable-length `IN` lists, and generates a compact hash. This allows performance monitoring to group equivalent query shapes without retaining user data in normalized query text.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm test
npm run typecheck
```

## Repository scope

This is not the full Durbin application and is not intended to run as a standalone product. It contains only selected utilities and tests that demonstrate frontend correctness, backend observability, privacy-aware design, and TypeScript testing practices.

## License

Copyright © 2026 Durbin. Shared publicly for evaluation and review. No license is granted for commercial reuse, redistribution, or incorporation into another product.

