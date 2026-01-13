// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';

import { registerAuthCommands } from './auth.js';
import { registerUsersCommands } from './users.js';
import { registerCollectionsCommands } from './collections.js';
import { registerEntitiesCommands } from './entities.js';
import { registerRelationshipsCommands } from './relationships.js';
import { registerConnectCommands } from './connect.js';
import { registerFilesCommands } from './files.js';
import { registerFoldersCommands } from './folders.js';
import { registerVersionsCommands } from './versions.js';
import { registerPermissionsCommands } from './permissions.js';
import { registerAgentsCommands } from './agents.js';
import { registerEventsCommands } from './events.js';
import { registerGraphCommands } from './graph.js';
import { registerQueryCommands } from './query.js';
import { registerSearchCommands } from './search.js';
import { registerAttestationsCommands } from './attestations.js';

/**
 * Register all auto-generated API commands
 * @param program - Commander program instance
 * @param options - Options for registration
 */
export function registerApiCommands(
  program: Command,
  options: { skipExisting?: boolean } = {}
): void {
  const existingCommands = new Set(
    program.commands.map(c => c.name())
  );

  if (!options.skipExisting || !existingCommands.has('auth')) {
    registerAuthCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('users')) {
    registerUsersCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('collections')) {
    registerCollectionsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('entities')) {
    registerEntitiesCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('relationships')) {
    registerRelationshipsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('connect')) {
    registerConnectCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('files')) {
    registerFilesCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('folders')) {
    registerFoldersCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('versions')) {
    registerVersionsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('permissions')) {
    registerPermissionsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('agents')) {
    registerAgentsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('events')) {
    registerEventsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('graph')) {
    registerGraphCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('query')) {
    registerQueryCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('search')) {
    registerSearchCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('attestations')) {
    registerAttestationsCommands(program);
  }
}

// Re-export individual group registrars
export { registerAuthCommands } from './auth.js';
export { registerUsersCommands } from './users.js';
export { registerCollectionsCommands } from './collections.js';
export { registerEntitiesCommands } from './entities.js';
export { registerRelationshipsCommands } from './relationships.js';
export { registerConnectCommands } from './connect.js';
export { registerFilesCommands } from './files.js';
export { registerFoldersCommands } from './folders.js';
export { registerVersionsCommands } from './versions.js';
export { registerPermissionsCommands } from './permissions.js';
export { registerAgentsCommands } from './agents.js';
export { registerEventsCommands } from './events.js';
export { registerGraphCommands } from './graph.js';
export { registerQueryCommands } from './query.js';
export { registerSearchCommands } from './search.js';
export { registerAttestationsCommands } from './attestations.js';