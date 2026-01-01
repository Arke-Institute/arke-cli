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
    .description('List events')
    .option('--limit <integer>', 'Maximum events to return (1-100, default 50)')
    .option('--cursor <string>', 'Event CID to continue from (for pagination)')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['limit']) query['limit'] = String(options['limit']);
        if (options['cursor']) query['cursor'] = String(options['cursor']);

        const { data, error } = await client.api.GET('/events' as const, {
          params: { query },
        });

        if (error) {
          throw new Error(typeof error === 'object' && 'error' in error ? String(error.error) : 'Request failed');
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

}