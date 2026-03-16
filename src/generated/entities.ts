// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerEntitiesCommands(program: Command): void {
  const group = program
    .command('entities')
    .description('Entities operations');

  group
    .command('create')
    .description('Create a new entity')
    .option('--validate_relationships <string>', 'Validate that relationship targets exist. Defaults to true for single entity operations, false for batch. When true, requests with >500 unique relationship targets are rejected. (true|false)')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--id <string>', 'Custom entity ID (generated if not provided)')
    .option('--type <string>', 'Entity type identifier (required)')
    .option('--properties <object>', 'Entity properties (type-specific). Text properties may contain inline entity references using the arke: URI scheme (e.g., [Label](arke:01JENTITY123...)) for domain-agnostic linking.')
    .option('--relationships <array>', 'Entity relationships')
    .option('--collection <string>', 'Parent collection ID (creates collection relationship)')
    .option('--sync_index <boolean>', 'Wait for collection index update before returning. Use when checking for duplicates immediately after creation. Adds ~1-5ms latency per collection.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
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
        if (options['note']) body['note'] = String(options['note']);
        if (options['id']) body['id'] = String(options['id']);
        if (options['type']) body['type'] = String(options['type']);
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['relationships']) {
          try { body['relationships'] = JSON.parse(String(options['relationships'])); } catch { /* ignore */ }
        }
        if (options['collection']) body['collection'] = String(options['collection']);
        if (options['sync_index'] !== undefined) body['sync_index'] = options['sync_index'] === 'true' || options['sync_index'] === true;

        const { data, error } = await client.api.POST('/entities' as const, {
          params: { query: query as any },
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
    .command('create-batch')
    .description('Batch create entities')
    .option('--validate_relationships <string>', 'Validate that relationship targets exist. Defaults to true for single entity operations, false for batch. When true, requests with >500 unique relationship targets are rejected. (true|false)')
    .option('--data <json>', 'Request body as JSON')
    .option('--entities <array>', 'Array of entities to create (1-100) (required)')
    .option('--default_collection <string>', 'Default collection for entities that do not specify one')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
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
        if (options['entities']) {
          try { body['entities'] = JSON.parse(String(options['entities'])); } catch { /* ignore */ }
        }
        if (options['default_collection']) body['default_collection'] = String(options['default_collection']);

        const { data, error } = await client.api.POST('/entities/batch' as const, {
          params: { query: query as any },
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
    .command('create-batch-get')
    .description('Batch get entities by ID')
    .option('--data <json>', 'Request body as JSON')
    .option('--ids <array>', 'Entity IDs to fetch (max 100) (required)')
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
        if (options['ids']) {
          try { body['ids'] = JSON.parse(String(options['ids'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/entities/batch-get' as const, {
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
    .command('get <id>')
    .description('Get entity by ID')
    .option('--expand <string>', 'Comma-separated list of fields to expand. Supports: relationships[:preview|full]')
    .option('--expand_limit <integer>', 'Maximum number of relationships to expand (1-500, default 100). When exceeded, relationships beyond the limit are returned without peer data.')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['expand']) query['expand'] = String(options['expand']);
        if (options['expand_limit']) query['expand_limit'] = String(options['expand_limit']);

        const { data, error } = await client.api.GET('/entities/{id}' as const, {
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
    .command('update <id>')
    .description('Update entity')
    .option('--validate_relationships <string>', 'Validate that relationship targets exist. Defaults to true for single entity operations, false for batch. When true, requests with >500 unique relationship targets are rejected. (true|false)')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove. Use string[] for top-level keys (e.g., ["old_field"]), or nested objects for deep removal (e.g., { config: { options: ["debug"] } }). Dot notation like "config.options.debug" is NOT supported.')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--sync_index <boolean>', 'Wait for collection index update before returning. Use when checking index immediately after update.')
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
        if (options['sync_index'] !== undefined) body['sync_index'] = options['sync_index'] === 'true' || options['sync_index'] === true;

        const { data, error } = await client.api.PUT('/entities/{id}' as const, {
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
    .command('delete <id>')
    .description('Delete entity')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--reason <string>', 'Reason for deleting the entity')
    .option('--sync_index <boolean>', 'Wait for collection index removal before returning. Use when checking index immediately after deletion.')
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
        if (options['note']) body['note'] = String(options['note']);
        if (options['reason']) body['reason'] = String(options['reason']);
        if (options['sync_index'] !== undefined) body['sync_index'] = options['sync_index'] === 'true' || options['sync_index'] === true;

        const { data, error } = await client.api.DELETE('/entities/{id}' as const, {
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
    .command('list-preview <id>')
    .description('Get entity preview')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/entities/{id}/preview' as const, {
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
    .command('list-tip <id>')
    .description('Get entity tip CID')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/entities/{id}/tip' as const, {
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
    .command('delete-cascade <id>')
    .description('Cascade delete entity and related entities')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--collection_id <string>', 'Collection to scope the cascade delete. Only entities in this collection will be deleted. Permission check is performed on this collection. (required)')
    .option('--cascade_predicates <array>', 'Predicate patterns to follow during cascade traversal. Supports wildcards: - `"child"` - exact match only - `"has_*"` - matches has_document, has_image, etc. - `"*_copy"` - matches file_copy, document_copy, etc. - `"*"` - matches ALL predicates  **Important:** The `collection` predicate NEVER cascades, even if `"*"` is specified. This protects the collection structure from accidental deletion. (required)')
    .option('--edited_by_filter <string>', 'Only delete entities where edited_by.user_id matches this PI. Useful for cleaning up entities created by a specific agent.')
    .option('--max_depth <integer>', 'Maximum relationship depth to traverse (default: 10, max: 20)')
    .option('--reason <string>', 'Reason for deleting the entities (applied to all deleted entities)')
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
        if (options['note']) body['note'] = String(options['note']);
        if (options['collection_id']) body['collection_id'] = String(options['collection_id']);
        if (options['cascade_predicates']) {
          try { body['cascade_predicates'] = JSON.parse(String(options['cascade_predicates'])); } catch { /* ignore */ }
        }
        if (options['edited_by_filter']) body['edited_by_filter'] = String(options['edited_by_filter']);
        if (options['max_depth']) body['max_depth'] = Number(options['max_depth']);
        if (options['reason']) body['reason'] = String(options['reason']);

        const { data, error } = await client.api.DELETE('/entities/{id}/cascade' as const, {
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
    .command('create-restore <id>')
    .description('Restore deleted entity')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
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
        if (options['note']) body['note'] = String(options['note']);

        const { data, error } = await client.api.POST('/entities/{id}/restore' as const, {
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
    .command('list-collection <id>')
    .description('Get entity collection')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/entities/{id}/collection' as const, {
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
    .command('list-tree <id>')
    .description('Get entity tree')
    .option('--depth <integer>', '')
    .option('--collection <string>', '')
    .option('--predicates <string>', '')
    .option('--limit <integer>', '')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['depth']) query['depth'] = String(options['depth']);
        if (options['collection']) query['collection'] = String(options['collection']);
        if (options['predicates']) query['predicates'] = String(options['predicates']);
        if (options['limit']) query['limit'] = String(options['limit']);

        const { data, error } = await client.api.GET('/entities/{id}/tree' as const, {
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
    .command('list-diff <id>')
    .description('Get diff between entity versions')
    .option('--from <string>', 'CID of the "from" version. Defaults to prev of "to" version.')
    .option('--to <string>', 'CID of the "to" version. Defaults to current tip.')
    .option('--format <string>', 'Output format: "semantic" (default) or "patch" (RFC 6902) (semantic|patch)')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['from']) query['from'] = String(options['from']);
        if (options['to']) query['to'] = String(options['to']);
        if (options['format']) query['format'] = String(options['format']);

        const { data, error } = await client.api.GET('/entities/{id}/diff' as const, {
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
    .command('list-permissions <id>')
    .description('Get your permissions for an entity')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.GET('/entities/{id}/permissions' as const, {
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
    .command('create-content <id>')
    .description('Upload content for any entity')
    .option('--key <string>', '')
    .option('--filename <string>', '')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['key']) query['key'] = String(options['key']);
        if (options['filename']) query['filename'] = String(options['filename']);

        const { data, error } = await client.api.POST('/entities/{id}/content' as const, {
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
    .command('list-content <id>')
    .description('Download content for any entity')
    .option('--key <string>', '')
    .option('--cid <string>', '')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['key']) query['key'] = String(options['key']);
        if (options['cid']) query['cid'] = String(options['cid']);

        const { data, error } = await client.api.GET('/entities/{id}/content' as const, {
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
    .command('delete-content <id>')
    .description('Remove content by key or CID')
    .option('--key <string>', '')
    .option('--cid <string>', '')
    .option('--expect_tip <string>', '')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['key']) query['key'] = String(options['key']);
        if (options['cid']) query['cid'] = String(options['cid']);
        if (options['expect_tip']) query['expect_tip'] = String(options['expect_tip']);

        const { data, error } = await client.api.DELETE('/entities/{id}/content' as const, {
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
    .command('update-content <id>')
    .description('Rename content key')
    .option('--data <json>', 'Request body as JSON')
    .option('--old_key <string>', 'Current content key to rename (required)')
    .option('--new_key <string>', 'New key name (required)')
    .option('--expect_tip <string>', 'Expected current tip CID for CAS protection (required)')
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
        if (options['old_key']) body['old_key'] = String(options['old_key']);
        if (options['new_key']) body['new_key'] = String(options['new_key']);
        if (options['expect_tip']) body['expect_tip'] = String(options['expect_tip']);

        const { data, error } = await client.api.PATCH('/entities/{id}/content' as const, {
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
    .command('create-content-upload-url <id>')
    .description('Get presigned URL for direct upload')
    .option('--data <json>', 'Request body as JSON')
    .option('--cid <string>', 'Content-addressed identifier (computed by client before upload) (required)')
    .option('--content_type <string>', 'MIME type of the content to upload (required)')
    .option('--size <integer>', 'Expected file size in bytes (max 500 MB) (required)')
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
        if (options['cid']) body['cid'] = String(options['cid']);
        if (options['content_type']) body['content_type'] = String(options['content_type']);
        if (options['size']) body['size'] = Number(options['size']);

        const { data, error } = await client.api.POST('/entities/{id}/content/upload-url' as const, {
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
    .command('create-content-complete <id>')
    .description('Complete presigned URL upload')
    .option('--data <json>', 'Request body as JSON')
    .option('--key <string>', 'Version key used in upload-url request (required)')
    .option('--cid <string>', 'Content-addressed identifier computed by client (required)')
    .option('--size <integer>', 'Actual file size in bytes (required)')
    .option('--content_type <string>', 'MIME type of the uploaded content (required)')
    .option('--filename <string>', 'Original filename for Content-Disposition')
    .option('--expect_tip <string>', 'Expected current tip CID for CAS protection (required)')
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
        if (options['key']) body['key'] = String(options['key']);
        if (options['cid']) body['cid'] = String(options['cid']);
        if (options['size']) body['size'] = Number(options['size']);
        if (options['content_type']) body['content_type'] = String(options['content_type']);
        if (options['filename']) body['filename'] = String(options['filename']);
        if (options['expect_tip']) body['expect_tip'] = String(options['expect_tip']);

        const { data, error } = await client.api.POST('/entities/{id}/content/complete' as const, {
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
    .command('list-attestation <id>')
    .description('Get latest attestation')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/entities/{id}/attestation' as const, {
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

}