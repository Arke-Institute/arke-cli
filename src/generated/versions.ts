// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerVersionsCommands(program: Command): void {
  const group = program
    .command('versions')
    .description('Versions operations');

  group
    .command('get <id>')
    .description('List version history')
    .option('--limit <integer>', 'Maximum versions to return (1-10, default 10)')
    .option('--from <string>', 'CID to start from (for pagination)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['limit']) query['limit'] = String(options['limit']);
        if (options['from']) query['from'] = String(options['from']);

        const { data, error } = await client.api.GET('/versions/{id}' as const, {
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

  group
    .command('get-manifest <cid>')
    .description('Get manifest by CID')
    .option('--json', 'Output as JSON')
    .action(async (cid, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/versions/manifest/{cid}' as const, {
          params: { path: { cid } },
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
    .command('list-attestation <id> <ver>')
    .description('Get version attestation')
    .option('--json', 'Output as JSON')
    .action(async (id, ver, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/versions/{id}/{ver}/attestation' as const, {
          params: { path: { id, ver } },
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