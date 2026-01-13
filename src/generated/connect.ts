// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerConnectCommands(program: Command): void {
  const group = program
    .command('connect')
    .description('Connect operations');

  group
    .command('create')
    .description('Connect two entities')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--source_id <string>', 'Source entity ID (the entity you\'re connecting FROM) (required)')
    .option('--target_id <string>', 'Target entity ID (the entity you\'re connecting TO) (required)')
    .option('--expect_tip <string>', 'Expected current tip CID of source entity (required)')
    .option('--predicate <string>', 'Relationship predicate. Defaults to "connects_to".')
    .option('--label <string>', 'Optional display label for this connection')
    .option('--description <string>', 'Optional description explaining why this connection exists')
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
        if (options['expect_tip']) body['expect_tip'] = String(options['expect_tip']);
        if (options['predicate']) body['predicate'] = String(options['predicate']);
        if (options['label']) body['label'] = String(options['label']);
        if (options['description']) body['description'] = String(options['description']);

        const { data, error } = await client.api.POST('/connect' as const, {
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
    .command('create-disconnect')
    .description('Disconnect two entities')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--source_id <string>', 'Source entity ID (required)')
    .option('--target_id <string>', 'Target entity ID (peer of the connection to remove) (required)')
    .option('--expect_tip <string>', 'Expected current tip CID of source entity (required)')
    .option('--predicate <string>', 'Relationship predicate to remove. Defaults to "connects_to".')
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
        if (options['expect_tip']) body['expect_tip'] = String(options['expect_tip']);
        if (options['predicate']) body['predicate'] = String(options['predicate']);

        const { data, error } = await client.api.POST('/connect/disconnect' as const, {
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