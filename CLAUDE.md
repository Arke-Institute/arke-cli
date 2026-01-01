# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is `@arke-institute/cli` - a command-line interface for the Arke API. Commands are **auto-generated from the OpenAPI spec** with handwritten overrides for complex flows.

## Key Commands

```bash
npm run generate    # Generate CLI commands from OpenAPI spec
npm run build       # Generate + build with tsup
npm run start       # Run the CLI
npm run typecheck   # TypeScript validation
```

## Architecture

```
arke-cli-v2/
├── scripts/
│   └── generate-commands.ts    # Reads OpenAPI spec, generates commands
├── src/
│   ├── index.ts                # Main entry, registers all commands
│   ├── commands/               # HANDWRITTEN overrides
│   │   └── auth/               # Custom auth flow (device flow, etc.)
│   ├── generated/              # AUTO-GENERATED (DO NOT EDIT)
│   │   ├── index.ts            # Registers all API commands
│   │   ├── collections.ts      # Collection CRUD commands
│   │   ├── entities.ts         # Entity commands
│   │   └── ...                 # One file per API tag
│   └── lib/
│       ├── client.ts           # SDK client wrapper
│       ├── config.ts           # CLI configuration
│       └── output.ts           # Terminal output utilities
```

## How Auto-Generation Works

1. **Source**: OpenAPI spec from `@arke-institute/sdk/spec` (or local during dev)
2. **Generator**: `scripts/generate-commands.ts` parses spec and outputs TypeScript
3. **Output**: Commander.js commands in `src/generated/`
4. **Override**: Handwritten commands in `src/commands/` take precedence

The generator extracts:
- Endpoint paths and methods
- Parameter names and descriptions
- Request body fields
- Auth requirements (`x-arke-auth`)
- Tag grouping

## Adding Custom Commands

1. Create a file in `src/commands/<group>/index.ts`
2. Export a `register<Group>Commands(program: Command)` function
3. Import and register in `src/index.ts` **before** `registerApiCommands`
4. The generated version will be skipped due to `skipExisting: true`

Example:
```typescript
// src/commands/upload/index.ts
export function registerUploadCommands(program: Command): void {
  program
    .command('upload')
    .description('Upload files with progress')
    .action(async () => {
      // Custom implementation with ora spinners, SDK uploadTree, etc.
    });
}
```

## Critical Rules

- **Never edit `src/generated/*.ts`** - they are auto-generated
- Run `npm run generate` after API spec changes
- Handwritten commands must be registered before `registerApiCommands`

## Authentication

Currently uses `ARKE_AUTH_TOKEN` environment variable.

TODO: Implement proper device flow:
1. `arke auth login` opens browser
2. Polls for completion
3. Stores credentials via `conf` package

## Dependencies

- `@arke-institute/sdk` - Type-safe API client
- `commander` - CLI framework
- `chalk` - Terminal colors
- `ora` - Progress spinners
- `conf` - Encrypted config storage
