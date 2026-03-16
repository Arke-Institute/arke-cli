// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerGraphCommands(program: Command): void {
  const group = program
    .command('graph')
    .description('Graph operations');

  group
    .command('create-paths')
    .description('Find paths between entities')
    .option('--expand <string>', 'Entity expansion mode. Omit for preview (default), "full" for complete manifests, "none" to disable (preview|full|none)')
    .option('--data <json>', 'Request body as JSON')
    .option('--source_ids <array>', 'Starting entity PIs (required)')
    .option('--target_ids <array>', 'Target entity PIs (required)')
    .option('--max_depth <integer>', 'Maximum path depth (1-4)')
    .option('--direction <string>', 'Relationship traversal direction')
    .option('--limit <integer>', 'Maximum number of paths to return')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['expand']) query['expand'] = String(options['expand']);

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
        if (options['source_ids']) {
          try { body['source_ids'] = JSON.parse(String(options['source_ids'])); } catch { /* ignore */ }
        }
        if (options['target_ids']) {
          try { body['target_ids'] = JSON.parse(String(options['target_ids'])); } catch { /* ignore */ }
        }
        if (options['max_depth']) body['max_depth'] = Number(options['max_depth']);
        if (options['direction']) body['direction'] = String(options['direction']);
        if (options['limit']) body['limit'] = Number(options['limit']);

        const { data, error } = await client.api.POST('/graph/paths' as const, {
          params: { query: query as any },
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
    .command('create-reachable')
    .description('Find reachable entities (exhaustive)')
    .option('--expand <string>', 'Entity expansion mode. Omit for preview (default), "full" for complete manifests, "none" to disable (preview|full|none)')
    .option('--data <json>', 'Request body as JSON')
    .option('--source_ids <array>', 'Starting entity PIs (required)')
    .option('--target_type <string>', 'Target entity type to find (required)')
    .option('--max_depth <integer>', 'Maximum path depth (1-4)')
    .option('--direction <string>', 'Relationship traversal direction')
    .option('--limit <integer>', 'Maximum number of results to return')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['expand']) query['expand'] = String(options['expand']);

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
        if (options['source_ids']) {
          try { body['source_ids'] = JSON.parse(String(options['source_ids'])); } catch { /* ignore */ }
        }
        if (options['target_type']) body['target_type'] = String(options['target_type']);
        if (options['max_depth']) body['max_depth'] = Number(options['max_depth']);
        if (options['direction']) body['direction'] = String(options['direction']);
        if (options['limit']) body['limit'] = Number(options['limit']);

        const { data, error } = await client.api.POST('/graph/reachable' as const, {
          params: { query: query as any },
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
    .command('get-entity <id>')
    .description('Get entity from graph')
    .option('--expand <string>', 'Entity expansion mode. Omit for preview (default), "full" for complete manifests, "none" to disable (preview|full|none)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['expand']) query['expand'] = String(options['expand']);

        const { data, error } = await client.api.GET('/graph/entity/{id}' as const, {
          params: { path: { id }, query: query as any },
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