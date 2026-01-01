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
    .command('get-me')
    .description('Get current user')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query = {};
        const { data, error } = await client.api.GET('/users/me' as const, {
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

  group
    .command('get <id>')
    .description('Get user by ID')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query = {};
        const { data, error } = await client.api.GET('/users/{id}' as const, {
          params: { path: { id }, query },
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

  group
    .command('update <id>')
    .description('Update user profile')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--label <string>', 'Updated display name')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query = {};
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
        if (options['expect_tip']) body['expect_tip'] = String(options['expect_tip']);
        if (options['note']) body['note'] = String(options['note']);
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['properties_remove']) body['properties_remove'] = String(options['properties_remove']);
        if (options['relationships_add']) body['relationships_add'] = String(options['relationships_add']);
        if (options['relationships_remove']) body['relationships_remove'] = String(options['relationships_remove']);
        if (options['label']) body['label'] = String(options['label']);

        const { data, error } = await client.api.PUT('/users/{id}' as const, {
          params: { path: { id }, query },
          body,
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

        const query = {};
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
          body,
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

  group
    .command('get-me-keys')
    .description('List API keys')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query = {};
        const { data, error } = await client.api.GET('/users/me/keys' as const, {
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

  group
    .command('delete-me-keys <prefix>')
    .description('Revoke API key')
    .option('--json', 'Output as JSON')
    .action(async (prefix, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query = {};
        const { data, error } = await client.api.DELETE('/users/me/keys/{prefix}' as const, {
          params: { path: { prefix }, query },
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