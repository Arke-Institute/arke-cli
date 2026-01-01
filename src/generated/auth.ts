// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerAuthCommands(program: Command): void {
  const group = program
    .command('auth')
    .description('Auth operations');

  group
    .command('create-register')
    .description('Register new user')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query = {};
        const { data, error } = await client.api.POST('/auth/register' as const, {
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