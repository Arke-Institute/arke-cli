// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerPermissionsCommands(program: Command): void {
  const group = program
    .command('permissions')
    .description('Permissions operations');

  group
    .command('list')
    .description('Get permission system metadata')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query = {};
        const { data, error } = await client.api.GET('/permissions' as const, {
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