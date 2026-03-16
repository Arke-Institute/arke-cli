// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerUsersCommands(program: Command): void {
  const group = program
    .command('users')
    .description('Users operations');

  group
    .command('list-me')
    .description('Get current user')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.GET('/users/me' as const, {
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
    .command('create-me-keys')
    .description('Create API key')
    .option('--data <json>', 'Request body as JSON')
    .option('--label <string>', 'Human-readable label for the key')
    .option('--expires_in <integer>', 'Time until expiration in seconds (default: 90 days, max: 365 days)')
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
        if (options['label']) body['label'] = String(options['label']);
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);

        const { data, error } = await client.api.POST('/users/me/keys' as const, {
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
    .command('list-me-keys')
    .description('List API keys')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.GET('/users/me/keys' as const, {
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
    .command('delete-me-key <prefix>')
    .description('Revoke API key')
    .option('--json', 'Output as JSON')
    .action(async (prefix, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.DELETE('/users/me/keys/{prefix}' as const, {
          params: { path: { prefix } },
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
    .command('list-my-collections')
    .description('List current user\'s collections')
    .option('--role <string>', '')
    .option('--include_expired <string>', '')
    .option('--limit <string>', '')
    .option('--offset <string>', '')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['role']) query['role'] = String(options['role']);
        if (options['include_expired']) query['include_expired'] = String(options['include_expired']);
        if (options['limit']) query['limit'] = String(options['limit']);
        if (options['offset']) query['offset'] = String(options['offset']);

        const { data, error } = await client.api.GET('/users/my/collections' as const, {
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
    .command('create-me-search')
    .description('Search across user collections')
    .option('--data <json>', 'Request body as JSON')
    .option('--query <string>', 'Search query text for semantic matching (required)')
    .option('--type <string>', 'Filter results to specific entity type')
    .option('--role <string>', 'Filter collections by user role (only search collections where user has this role)')
    .option('--include_public <boolean>', 'Include results from public-domain namespace (default: false)')
    .option('--limit <integer>', 'Maximum number of results to return (default: 20, max: 100)')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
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
        if (options['query']) body['query'] = String(options['query']);
        if (options['type']) body['type'] = String(options['type']);
        if (options['role']) body['role'] = String(options['role']);
        if (options['include_public'] !== undefined) body['include_public'] = options['include_public'] === 'true' || options['include_public'] === true;
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['expand']) body['expand'] = String(options['expand']);

        const { data, error } = await client.api.POST('/users/me/search' as const, {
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