// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerEventsCommands(program: Command): void {
  const group = program
    .command('events')
    .description('Events operations');

  group
    .command('list')
    .description('List entity change events')
    .option('--since <integer>', 'Return events with id > since, ascending order (oldest first). Use for forward polling from a known position.')
    .option('--until <integer>', 'Return events with id < until, descending order (newest first). Use for browsing history backward.')
    .option('--cursor <integer>', 'Deprecated: alias for until. Return events older than this id (from previous response cursor)')
    .option('--limit <integer>', 'Maximum number of events to return (default: 100, max: 1000)')
    .option('--network <string>', 'Network to query (default: main) (main|test)')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['since']) query['since'] = String(options['since']);
        if (options['until']) query['until'] = String(options['until']);
        if (options['cursor']) query['cursor'] = String(options['cursor']);
        if (options['limit']) query['limit'] = String(options['limit']);
        if (options['network']) query['network'] = String(options['network']);

        const { data, error } = await client.api.GET('/events' as const, {
          params: { query: query as any },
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