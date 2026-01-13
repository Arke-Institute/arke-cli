// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerAgentsCommands(program: Command): void {
  const group = program
    .command('agents')
    .description('Agents operations');

  group
    .command('create')
    .description('Create an agent')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--id <string>', 'Custom entity ID (generated if not provided)')
    .option('--label <string>', 'Agent display name (required)')
    .option('--endpoint <string>', 'Agent service base URL (required)')
    .option('--actions_required <array>', 'Actions this agent requires on target collections (required)')
    .option('--collection <string>', 'Collection to place agent in (required)')
    .option('--description <string>', 'Agent description')
    .option('--uses_agents <array>', 'Sub-agents used by this orchestrator')
    .option('--input_schema <object>', 'JSON Schema for input validation')
    .option('--output_schema <object>', 'JSON Schema for output description')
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
        if (options['collection']) body['collection'] = String(options['collection']);
        if (options['description']) body['description'] = String(options['description']);
        if (options['uses_agents']) {
          try { body['uses_agents'] = JSON.parse(String(options['uses_agents'])); } catch { /* ignore */ }
        }
        if (options['input_schema']) {
          try { body['input_schema'] = JSON.parse(String(options['input_schema'])); } catch { /* ignore */ }
        }
        if (options['output_schema']) {
          try { body['output_schema'] = JSON.parse(String(options['output_schema'])); } catch { /* ignore */ }
        }
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['relationships']) {
          try { body['relationships'] = JSON.parse(String(options['relationships'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/agents' as const, {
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
    .description('Get agent by ID')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/agents/{id}' as const, {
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
    .description('Update agent')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--label <string>', 'Updated agent display name')
    .option('--description <string>', 'Updated agent description')
    .option('--endpoint <string>', 'Updated agent service URL')
    .option('--actions_required <array>', 'Actions this agent requires on target collections')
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
        if (options['uses_agents']) {
          try { body['uses_agents'] = JSON.parse(String(options['uses_agents'])); } catch { /* ignore */ }
        }
        if (options['input_schema']) {
          try { body['input_schema'] = JSON.parse(String(options['input_schema'])); } catch { /* ignore */ }
        }
        if (options['output_schema']) {
          try { body['output_schema'] = JSON.parse(String(options['output_schema'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.PUT('/agents/{id}' as const, {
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
    .description('Invoke an agent')
    .option('--data <json>', 'Request body as JSON')
    .option('--target <string>', 'Target collection ID to operate on (required)')
    .option('--job_collection <string>', 'Job collection where agent should write logs. If not provided, creates new root collection.')
    .option('--input <object>', 'Input data for the agent (validated against agent input_schema)')
    .option('--expires_in <integer>', 'Permission duration in seconds (60-86400, default: 3600)')
    .option('--confirm <boolean>', 'false = preview grants, true = execute agent')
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
        if (options['target']) body['target'] = String(options['target']);
        if (options['job_collection']) body['job_collection'] = String(options['job_collection']);
        if (options['input']) {
          try { body['input'] = JSON.parse(String(options['input'])); } catch { /* ignore */ }
        }
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);
        if (options['confirm'] !== undefined) body['confirm'] = options['confirm'] === 'true' || options['confirm'] === true;

        const { data, error } = await client.api.POST('/agents/{id}/invoke' as const, {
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
    .description('Create API key for agent')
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

        const { data, error } = await client.api.POST('/agents/{id}/keys' as const, {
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
    .command('get-keys <id>')
    .description('List API keys for agent')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.GET('/agents/{id}/keys' as const, {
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
    .command('delete-keys <id> <prefix>')
    .description('Revoke API key')
    .option('--json', 'Output as JSON')
    .action(async (id, prefix, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.DELETE('/agents/{id}/keys/{prefix}' as const, {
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