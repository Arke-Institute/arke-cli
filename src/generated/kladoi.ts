// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerKladoiCommands(program: Command): void {
  const group = program
    .command('kladoi')
    .description('Kladoi operations');

  group
    .command('create')
    .description('Create a klados')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--id <string>', 'Custom entity ID (generated if not provided)')
    .option('--label <string>', 'Klados display name (required)')
    .option('--endpoint <string>', 'Klados service base URL (required)')
    .option('--actions_required <array>', 'Actions this klados requires on target collections (required)')
    .option('--accepts <object>', 'What this klados accepts as input (required)')
    .option('--produces <object>', 'What this klados produces as output (required)')
    .option('--collection <string>', 'Collection to place klados in (required)')
    .option('--description <string>', 'Klados description')
    .option('--input_schema <object>', 'JSON Schema for input validation')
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
        if (options['endpoint']) body['endpoint'] = String(options['endpoint']);
        if (options['actions_required']) {
          try { body['actions_required'] = JSON.parse(String(options['actions_required'])); } catch { /* ignore */ }
        }
        if (options['accepts']) {
          try { body['accepts'] = JSON.parse(String(options['accepts'])); } catch { /* ignore */ }
        }
        if (options['produces']) {
          try { body['produces'] = JSON.parse(String(options['produces'])); } catch { /* ignore */ }
        }
        if (options['collection']) body['collection'] = String(options['collection']);
        if (options['description']) body['description'] = String(options['description']);
        if (options['input_schema']) {
          try { body['input_schema'] = JSON.parse(String(options['input_schema'])); } catch { /* ignore */ }
        }
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['relationships']) {
          try { body['relationships'] = JSON.parse(String(options['relationships'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/kladoi' as const, {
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
    .description('Get klados by ID')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/kladoi/{id}' as const, {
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
    .description('Update klados')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove. Use string[] for top-level keys (e.g., ["old_field"]), or nested objects for deep removal (e.g., { config: { options: ["debug"] } }). Dot notation like "config.options.debug" is NOT supported.')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--label <string>', 'Updated klados display name')
    .option('--description <string>', 'Updated klados description')
    .option('--endpoint <string>', 'Updated klados service URL. Changing this clears endpoint_verified_at.')
    .option('--actions_required <array>', 'Actions this klados requires on target collections')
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
        if (options['endpoint']) body['endpoint'] = String(options['endpoint']);
        if (options['actions_required']) {
          try { body['actions_required'] = JSON.parse(String(options['actions_required'])); } catch { /* ignore */ }
        }
        if (options['status']) body['status'] = String(options['status']);
        if (options['accepts']) {
          try { body['accepts'] = JSON.parse(String(options['accepts'])); } catch { /* ignore */ }
        }
        if (options['produces']) {
          try { body['produces'] = JSON.parse(String(options['produces'])); } catch { /* ignore */ }
        }
        if (options['input_schema']) {
          try { body['input_schema'] = JSON.parse(String(options['input_schema'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.PUT('/kladoi/{id}' as const, {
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
    .command('create-invoke <id>')
    .description('Invoke a klados')
    .option('--data <json>', 'Request body as JSON')
    .option('--target_entity <string>', 'Single entity to process (required when klados.accepts.cardinality = "one")')
    .option('--target_entities <array>', 'Multiple entities to process (required when klados.accepts.cardinality = "many")')
    .option('--target_collection <string>', 'Collection for permission grant. Klados receives temporal permissions on this collection. (required)')
    .option('--job_collection <string>', 'Job collection where klados should write logs. If not provided, creates new collection.')
    .option('--input <object>', 'Input data for the klados (validated against input_schema)')
    .option('--expires_in <integer>', 'Permission duration in seconds (60-86400, default: 3600)')
    .option('--confirm <boolean>', 'false = preview grants, true = execute klados')
    .option('--rhiza <object>', 'Rhiza context for workflow invocations')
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
        if (options['target_entity']) body['target_entity'] = String(options['target_entity']);
        if (options['target_entities']) {
          try { body['target_entities'] = JSON.parse(String(options['target_entities'])); } catch { /* ignore */ }
        }
        if (options['target_collection']) body['target_collection'] = String(options['target_collection']);
        if (options['job_collection']) body['job_collection'] = String(options['job_collection']);
        if (options['input']) {
          try { body['input'] = JSON.parse(String(options['input'])); } catch { /* ignore */ }
        }
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);
        if (options['confirm'] !== undefined) body['confirm'] = options['confirm'] === 'true' || options['confirm'] === true;
        if (options['rhiza']) {
          try { body['rhiza'] = JSON.parse(String(options['rhiza'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/kladoi/{id}/invoke' as const, {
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
    .command('create-invoke-batch <id>')
    .description('Batch invoke a klados')
    .option('--data <json>', 'Request body as JSON')
    .option('--invocations <array>', 'Array of invocations to execute (1-10,000 items) (required)')
    .option('--target_collection <string>', 'Collection for permission grant. Klados receives temporal permissions on this collection. (required)')
    .option('--input <object>', 'Shared input data merged into each invocation (per-item input wins on conflict)')
    .option('--expires_in <integer>', 'Permission duration in seconds (60-86400, default: 3600)')
    .option('--confirm <boolean>', 'false = preview grants, true = execute batch')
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
        if (options['invocations']) {
          try { body['invocations'] = JSON.parse(String(options['invocations'])); } catch { /* ignore */ }
        }
        if (options['target_collection']) body['target_collection'] = String(options['target_collection']);
        if (options['input']) {
          try { body['input'] = JSON.parse(String(options['input'])); } catch { /* ignore */ }
        }
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);
        if (options['confirm'] !== undefined) body['confirm'] = options['confirm'] === 'true' || options['confirm'] === true;

        const { data, error } = await client.api.POST('/kladoi/{id}/invoke/batch' as const, {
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
    .command('create-verify <id>')
    .description('Verify klados endpoint ownership')
    .option('--data <json>', 'Request body as JSON')
    .option('--confirm <boolean>', 'Set to true to perform verification. Omit or false to generate verification token.')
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
        if (options['confirm'] !== undefined) body['confirm'] = options['confirm'] === 'true' || options['confirm'] === true;

        const { data, error } = await client.api.POST('/kladoi/{id}/verify' as const, {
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
    .command('create-reinvoke <id>')
    .description('Reinvoke a failed klados job')
    .option('--data <json>', 'Request body as JSON')
    .option('--log_id <string>', 'Log file entity ID containing the failed invocation to retry (required)')
    .option('--expires_in <integer>', 'Permission duration in seconds (60-86400, default: 3600)')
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
        if (options['log_id']) body['log_id'] = String(options['log_id']);
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);

        const { data, error } = await client.api.POST('/kladoi/{id}/reinvoke' as const, {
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
    .command('create-keys <id>')
    .description('Create API key for klados')
    .option('--data <json>', 'Request body as JSON')
    .option('--label <string>', 'Human-readable label for the key')
    .option('--expires_in_days <integer>', 'Key expiration in days (1-365, default: 365)')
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
        if (options['label']) body['label'] = String(options['label']);
        if (options['expires_in_days']) body['expires_in_days'] = Number(options['expires_in_days']);

        const { data, error } = await client.api.POST('/kladoi/{id}/keys' as const, {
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
    .command('list-keys <id>')
    .description('List API keys for klados')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.GET('/kladoi/{id}/keys' as const, {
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
    .command('delete-key <id> <prefix>')
    .description('Revoke API key')
    .option('--json', 'Output as JSON')
    .action(async (id, prefix, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.DELETE('/kladoi/{id}/keys/{prefix}' as const, {
          params: { path: { id, prefix } },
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