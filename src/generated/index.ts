// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';

import { registerOpsReferenceCommands } from './ops-reference.js';
import { registerAuthCommands } from './auth.js';
import { registerAlphaCommands } from './alpha.js';
import { registerAdminCommands } from './admin.js';
import { registerUsersCommands } from './users.js';
import { registerCollectionsCommands } from './collections.js';
import { registerEntitiesCommands } from './entities.js';
import { registerUpdatesCommands } from './updates.js';
import { registerVersionsCommands } from './versions.js';
import { registerPermissionsCommands } from './permissions.js';
import { registerKladoiCommands } from './kladoi.js';
import { registerRhizaiCommands } from './rhizai.js';
import { registerEventsCommands } from './events.js';
import { registerGraphCommands } from './graph.js';
import { registerQueryCommands } from './query.js';
import { registerSearchCommands } from './search.js';
import { registerChatCommands } from './chat.js';
import { registerAttestationsCommands } from './attestations.js';
import { registerFeedbackCommands } from './feedback.js';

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

  if (!options.skipExisting || !existingCommands.has('ops-reference')) {
    registerOpsReferenceCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('auth')) {
    registerAuthCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('alpha')) {
    registerAlphaCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('admin')) {
    registerAdminCommands(program);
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
  if (!options.skipExisting || !existingCommands.has('updates')) {
    registerUpdatesCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('versions')) {
    registerVersionsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('permissions')) {
    registerPermissionsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('kladoi')) {
    registerKladoiCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('rhizai')) {
    registerRhizaiCommands(program);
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
  if (!options.skipExisting || !existingCommands.has('chat')) {
    registerChatCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('attestations')) {
    registerAttestationsCommands(program);
  }
  if (!options.skipExisting || !existingCommands.has('feedback')) {
    registerFeedbackCommands(program);
  }
}

// Re-export individual group registrars
export { registerOpsReferenceCommands } from './ops-reference.js';
export { registerAuthCommands } from './auth.js';
export { registerAlphaCommands } from './alpha.js';
export { registerAdminCommands } from './admin.js';
export { registerUsersCommands } from './users.js';
export { registerCollectionsCommands } from './collections.js';
export { registerEntitiesCommands } from './entities.js';
export { registerUpdatesCommands } from './updates.js';
export { registerVersionsCommands } from './versions.js';
export { registerPermissionsCommands } from './permissions.js';
export { registerKladoiCommands } from './kladoi.js';
export { registerRhizaiCommands } from './rhizai.js';
export { registerEventsCommands } from './events.js';
export { registerGraphCommands } from './graph.js';
export { registerQueryCommands } from './query.js';
export { registerSearchCommands } from './search.js';
export { registerChatCommands } from './chat.js';
export { registerAttestationsCommands } from './attestations.js';
export { registerFeedbackCommands } from './feedback.js';