// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerCollectionsCommands(program: Command): void {
  const group = program
    .command('collections')
    .description('Collections operations');

  group
    .command('create')
    .description('Create a new collection')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--id <string>', 'Custom entity ID (generated if not provided)')
    .option('--label <string>', 'Collection display name (required)')
    .option('--description <string>', 'Collection description')
    .option('--display_image_url <string>', 'URL for collection display image')
    .option('--use_roles_default <boolean>', 'Whether to merge with default roles (true) or use only provided roles (false). Public role with *:view is always ensured.')
    .option('--roles <object>', 'Role definitions. When use_roles_default is true (default), these merge with defaults. When false, these replace defaults entirely.')
    .option('--properties <object>', 'Additional properties to store')
    .option('--relationships <array>', 'Initial relationships')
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
        if (options['note']) body['note'] = String(options['note']);
        if (options['id']) body['id'] = String(options['id']);
        if (options['label']) body['label'] = String(options['label']);
        if (options['description']) body['description'] = String(options['description']);
        if (options['display_image_url']) body['display_image_url'] = String(options['display_image_url']);
        if (options['use_roles_default'] !== undefined) body['use_roles_default'] = options['use_roles_default'] === 'true' || options['use_roles_default'] === true;
        if (options['roles']) {
          try { body['roles'] = JSON.parse(String(options['roles'])); } catch { /* ignore */ }
        }
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['relationships']) {
          try { body['relationships'] = JSON.parse(String(options['relationships'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/collections' as const, {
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
    .command('list-catalog')
    .description('List all collections for catalog/sitemap')
    .option('--limit <number>', '')
    .option('--offset <number>', '')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['limit']) query['limit'] = String(options['limit']);
        if (options['offset']) query['offset'] = String(options['offset']);

        const { data, error } = await client.api.GET('/collections/catalog' as const, {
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
    .command('get <id>')
    .description('Get collection by ID')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/collections/{id}' as const, {
          params: { path: { id } },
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
    .command('update <id>')
    .description('Update collection properties')
    .option('--validate_relationships <string>', 'Validate that relationship targets exist. Defaults to true for single entity operations, false for batch. When true, requests with >500 unique relationship targets are rejected. (true|false)')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove. Use string[] for top-level keys (e.g., ["old_field"]), or nested objects for deep removal (e.g., { config: { options: ["debug"] } }). Dot notation like "config.options.debug" is NOT supported.')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--label <string>', 'Updated collection display name')
    .option('--description <string>', 'Updated collection description')
    .option('--display_image_url <string>', 'Updated display image URL')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['validate_relationships']) query['validate_relationships'] = String(options['validate_relationships']);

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
        if (options['relationships_add']) {
          try { body['relationships_add'] = JSON.parse(String(options['relationships_add'])); } catch { /* ignore */ }
        }
        if (options['relationships_remove']) {
          try { body['relationships_remove'] = JSON.parse(String(options['relationships_remove'])); } catch { /* ignore */ }
        }
        if (options['label']) body['label'] = String(options['label']);
        if (options['description']) body['description'] = String(options['description']);
        if (options['display_image_url']) body['display_image_url'] = String(options['display_image_url']);

        const { data, error } = await client.api.PUT('/collections/{id}' as const, {
          params: { path: { id }, query: query as any },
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
    .command('create-roles <id>')
    .description('Add a new role')
    .option('--data <json>', 'Request body as JSON')
    .option('--role <string>', 'Name of the new role (required)')
    .option('--actions <array>', 'Actions this role can perform (required)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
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
        if (options['role']) body['role'] = String(options['role']);
        if (options['actions']) {
          try { body['actions'] = JSON.parse(String(options['actions'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/collections/{id}/roles' as const, {
          params: { path: { id } },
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
    .command('update-role <id> <role>')
    .description('Update role actions')
    .option('--data <json>', 'Request body as JSON')
    .option('--actions <array>', 'Updated actions for this role (required)')
    .option('--json', 'Output as JSON')
    .action(async (id, role, options: Record<string, string | boolean | undefined>) => {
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
        if (options['actions']) {
          try { body['actions'] = JSON.parse(String(options['actions'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.PUT('/collections/{id}/roles/{role}' as const, {
          params: { path: { id, role } },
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
    .command('delete-role <id> <role>')
    .description('Delete a role')
    .option('--json', 'Output as JSON')
    .action(async (id, role, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.DELETE('/collections/{id}/roles/{role}' as const, {
          params: { path: { id, role } },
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
    .command('list-members <id>')
    .description('List collection members')
    .option('--include_expired <string>', ' (true|false)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['include_expired']) query['include_expired'] = String(options['include_expired']);

        const { data, error } = await client.api.GET('/collections/{id}/members' as const, {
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
    .command('create-members <id>')
    .description('Assign user to role')
    .option('--data <json>', 'Request body as JSON')
    .option('--user_id <string>', 'User entity ID to assign the role to (required)')
    .option('--role <string>', 'Role name to assign (required)')
    .option('--expires_in <integer>', 'Seconds until this role assignment expires (omit for permanent access)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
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
        if (options['user_id']) body['user_id'] = String(options['user_id']);
        if (options['role']) body['role'] = String(options['role']);
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);

        const { data, error } = await client.api.POST('/collections/{id}/members' as const, {
          params: { path: { id } },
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
    .command('delete-member <id> <userId>')
    .description('Remove user from role')
    .option('--role <string>', 'Role to remove user from')
    .option('--json', 'Output as JSON')
    .action(async (id, userId, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['role']) query['role'] = String(options['role']);

        const { data, error } = await client.api.DELETE('/collections/{id}/members/{userId}' as const, {
          params: { path: { id, userId }, query: query as any },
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
    .command('update-root <id>')
    .description('Set root entity')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--entity_id <string>', 'Entity ID to set as the root of this collection. Entity must already have a collection relationship pointing to this collection. (required)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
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
        if (options['expect_tip']) body['expect_tip'] = String(options['expect_tip']);
        if (options['entity_id']) body['entity_id'] = String(options['entity_id']);

        const { data, error } = await client.api.PUT('/collections/{id}/root' as const, {
          params: { path: { id } },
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
    .command('list-entities <id>')
    .description('List entities in a collection (paginated)')
    .option('--type <string>', '')
    .option('--filter <string>', '')
    .option('--limit <integer>', '')
    .option('--offset <integer>', '')
    .option('--expand <string>', ' (preview|full)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['type']) query['type'] = String(options['type']);
        if (options['filter']) query['filter'] = String(options['filter']);
        if (options['limit']) query['limit'] = String(options['limit']);
        if (options['offset']) query['offset'] = String(options['offset']);
        if (options['expand']) query['expand'] = String(options['expand']);

        const { data, error } = await client.api.GET('/collections/{id}/entities' as const, {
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
    .command('list-entities-lookup <id>')
    .description('Lookup entities by exact label or type')
    .option('--label <string>', '')
    .option('--type <string>', '')
    .option('--limit <integer>', '')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['label']) query['label'] = String(options['label']);
        if (options['type']) query['type'] = String(options['type']);
        if (options['limit']) query['limit'] = String(options['limit']);

        const { data, error } = await client.api.GET('/collections/{id}/entities/lookup' as const, {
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
    .command('list-entities-search <id>')
    .description('Search within a collection (semantic or keyword)')
    .option('--q <string>', '')
    .option('--similar_to <string>', '')
    .option('--type <string>', '')
    .option('--limit <integer>', '')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['q']) query['q'] = String(options['q']);
        if (options['similar_to']) query['similar_to'] = String(options['similar_to']);
        if (options['type']) query['type'] = String(options['type']);
        if (options['limit']) query['limit'] = String(options['limit']);

        const { data, error } = await client.api.GET('/collections/{id}/entities/search' as const, {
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

}