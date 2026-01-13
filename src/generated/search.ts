// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerSearchCommands(program: Command): void {
  const group = program
    .command('search')
    .description('Search operations');

  group
    .command('create-similar-collections')
    .description('Find similar collections')
    .option('--data <json>', 'Request body as JSON')
    .option('--pi <string>', 'Collection PI to find similar collections for (required)')
    .option('--limit <number>', 'Maximum results to return')
    .option('--refresh <boolean>', 'Force fresh query, bypassing cache')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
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
        if (options['pi']) body['pi'] = String(options['pi']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['refresh'] !== undefined) body['refresh'] = options['refresh'] === 'true' || options['refresh'] === true;

        const { data, error } = await client.api.POST('/search/similar/collections' as const, {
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
    .command('create-similar-items')
    .description('Find similar items across collections')
    .option('--data <json>', 'Request body as JSON')
    .option('--pi <string>', 'Entity PI to find similar items for (required)')
    .option('--collection_pi <string>', 'Entity\'s collection PI (required)')
    .option('--limit <number>', 'Maximum results to return')
    .option('--tier1_limit <number>', 'Number of similar collections to search')
    .option('--tier2_limit <number>', 'Items to fetch per collection')
    .option('--include_same_collection <boolean>', 'Include results from the same collection')
    .option('--refresh <boolean>', 'Force fresh query, bypassing cache')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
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
        if (options['pi']) body['pi'] = String(options['pi']);
        if (options['collection_pi']) body['collection_pi'] = String(options['collection_pi']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['tier1_limit']) body['tier1_limit'] = Number(options['tier1_limit']);
        if (options['tier2_limit']) body['tier2_limit'] = Number(options['tier2_limit']);
        if (options['include_same_collection'] !== undefined) body['include_same_collection'] = options['include_same_collection'] === 'true' || options['include_same_collection'] === true;
        if (options['refresh'] !== undefined) body['refresh'] = options['refresh'] === 'true' || options['refresh'] === true;

        const { data, error } = await client.api.POST('/search/similar/items' as const, {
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