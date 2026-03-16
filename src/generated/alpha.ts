// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerAlphaCommands(program: Command): void {
  const group = program
    .command('alpha')
    .description('Alpha operations');

  group
    .command('create-invite')
    .description('Invite a user to the alpha')
    .option('--data <json>', 'Request body as JSON')
    .option('--email <string>', 'Email address to invite (required)')
    .option('--invited_by <string>', 'Who is sending the invite (defaults to "admin")')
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
        if (options['email']) body['email'] = String(options['email']);
        if (options['invited_by']) body['invited_by'] = String(options['invited_by']);

        const { data, error } = await client.api.POST('/alpha/invite' as const, {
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
    .command('list-invites')
    .description('List all alpha invites')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/alpha/invites' as const, {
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
    .command('delete-invite <email>')
    .description('Revoke an alpha invite')
    .option('--json', 'Output as JSON')
    .action(async (email, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.DELETE('/alpha/invite/{email}' as const, {
          params: { path: { email } },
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