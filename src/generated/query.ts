// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerQueryCommands(program: Command): void {
  const group = program
    .command('query')
    .description('Query operations');

  group
    .command('create')
    .description('Execute Argo query')
    .option('--data <json>', 'Request body as JSON')
    .option('--path <string>', 'Argo query string (required)')
    .option('--k <integer>', 'Maximum number of results to return')
    .option('--k_explore <integer>', 'Beam width for exploration (default: k * 3)')
    .option('--collection <string>', 'Scope query to collection PI')
    .option('--expand <string>', 'Control entity expansion in results and path steps. - **omitted/preview** (default): Attach lightweight preview data (label, timestamps, truncated description/text) - **full**: Attach complete entity manifest (all properties, relationships, version info) - **none**: No expansion - return only Pinecone metadata (fastest, smallest payload)')
    .option('--filter <object>', 'Filter by indexed metadata properties during semantic search.  Only underscore-prefixed properties (`_year`, `_class`, etc.) are indexed as filterable metadata.  **Operators:** `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`, `$exists`, `$and`, `$or`  **Example - Find letters from the 1800s:** ```json { "_year": { "$gte": 1800, "$lte": 1899 } } ```')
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
        if (options['path']) body['path'] = String(options['path']);
        if (options['k']) body['k'] = Number(options['k']);
        if (options['k_explore']) body['k_explore'] = Number(options['k_explore']);
        if (options['collection']) body['collection'] = String(options['collection']);
        if (options['expand']) body['expand'] = String(options['expand']);
        if (options['filter']) {
          try { body['filter'] = JSON.parse(String(options['filter'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/query' as const, {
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