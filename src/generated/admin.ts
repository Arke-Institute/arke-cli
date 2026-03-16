// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerAdminCommands(program: Command): void {
  const group = program
    .command('admin')
    .description('Admin operations');

  group
    .command('list-stats-overview')
    .description('Network overview stats')
    .option('--network <string>', ' (main|test)')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['network']) query['network'] = String(options['network']);

        const { data, error } = await client.api.GET('/admin/stats/overview' as const, {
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

  group
    .command('list-stats-activity')
    .description('Network activity over time')
    .option('--period <string>', '')
    .option('--network <string>', ' (main|test)')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['period']) query['period'] = String(options['period']);
        if (options['network']) query['network'] = String(options['network']);

        const { data, error } = await client.api.GET('/admin/stats/activity' as const, {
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