// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerRelationshipsCommands(program: Command): void {
  const group = program
    .command('relationships')
    .description('Relationships operations');

  group
    .command('create')
    .description('Add relationship between entities')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--source_id <string>', 'Source entity ID (required)')
    .option('--target_id <string>', 'Target entity ID (required)')
    .option('--source_predicate <string>', 'Predicate on source entity pointing to target (required)')
    .option('--target_predicate <string>', 'Predicate on target entity pointing to source. If provided, creates bidirectional relationship.')
    .option('--expect_source_tip <string>', 'Expected current tip CID of source entity (required)')
    .option('--expect_target_tip <string>', 'Expected current tip CID of target entity. Required for bidirectional relationships if target is protected.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['note']) body['note'] = String(options['note']);
        if (options['source_id']) body['source_id'] = String(options['source_id']);
        if (options['target_id']) body['target_id'] = String(options['target_id']);
        if (options['source_predicate']) body['source_predicate'] = String(options['source_predicate']);
        if (options['target_predicate']) body['target_predicate'] = String(options['target_predicate']);
        if (options['expect_source_tip']) body['expect_source_tip'] = String(options['expect_source_tip']);
        if (options['expect_target_tip']) body['expect_target_tip'] = String(options['expect_target_tip']);

        const { data, error } = await client.api.POST('/relationships' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('delete')
    .description('Remove relationship between entities')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--source_id <string>', 'Source entity ID (required)')
    .option('--target_id <string>', 'Target entity ID (peer of the relationship to remove) (required)')
    .option('--source_predicate <string>', 'Predicate on source entity to remove (required)')
    .option('--target_predicate <string>', 'Predicate on target entity to remove. If provided, removes bidirectional relationship.')
    .option('--expect_source_tip <string>', 'Expected current tip CID of source entity (required)')
    .option('--expect_target_tip <string>', 'Expected current tip CID of target entity. Required for bidirectional relationships.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['note']) body['note'] = String(options['note']);
        if (options['source_id']) body['source_id'] = String(options['source_id']);
        if (options['target_id']) body['target_id'] = String(options['target_id']);
        if (options['source_predicate']) body['source_predicate'] = String(options['source_predicate']);
        if (options['target_predicate']) body['target_predicate'] = String(options['target_predicate']);
        if (options['expect_source_tip']) body['expect_source_tip'] = String(options['expect_source_tip']);
        if (options['expect_target_tip']) body['expect_target_tip'] = String(options['expect_target_tip']);

        const { data, error } = await client.api.DELETE('/relationships' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

}