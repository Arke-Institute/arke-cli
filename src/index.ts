/**
 * Arke CLI
 *
 * Command-line interface for the Arke API.
 * Commands are auto-generated from the OpenAPI spec with handwritten overrides.
 */

import { Command } from 'commander';

// Handwritten commands (custom UX)
import { registerAuthCommands } from './commands/auth/index.js';

// Auto-generated API commands
import { registerApiCommands } from './generated/index.js';

const program = new Command();

program
  .name('arke')
  .description('CLI for the Arke API - entity management with IPFS-backed versioning')
  .version('0.1.0');

// Register handwritten commands first (they take precedence)
registerAuthCommands(program);

// Register auto-generated commands (skips any already registered)
registerApiCommands(program, { skipExisting: true });

// Parse and execute
program.parse();
