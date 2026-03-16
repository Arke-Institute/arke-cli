// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerRhizaiCommands(program: Command): void {
  const group = program
    .command('rhizai')
    .description('Rhizai operations');

  group
    .command('create')
    .description('Create a rhiza workflow')
    .option('--data <json>', 'Request body as JSON')
    .option('--note <string>', 'Optional note describing this change')
    .option('--id <string>', 'Custom entity ID (generated if not provided)')
    .option('--label <string>', 'Rhiza display name (required)')
    .option('--version <string>', 'Semantic version (required)')
    .option('--entry <string>', 'Entry point step name (must exist as a key in flow) (required)')
    .option('--flow <object>', 'Flow definition mapping step names to their klados references and handoff specifications. Step names are arbitrary strings that identify each step in the workflow. (required)')
    .option('--collection <string>', 'Collection to place rhiza in (required)')
    .option('--description <string>', 'Rhiza description')
    .option('--properties <object>', 'Additional properties to store')
    .option('--relationships <array>', 'Relationships to create')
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
        if (options['version']) body['version'] = String(options['version']);
        if (options['entry']) body['entry'] = String(options['entry']);
        if (options['flow']) {
          try { body['flow'] = JSON.parse(String(options['flow'])); } catch { /* ignore */ }
        }
        if (options['collection']) body['collection'] = String(options['collection']);
        if (options['description']) body['description'] = String(options['description']);
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['relationships']) {
          try { body['relationships'] = JSON.parse(String(options['relationships'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/rhizai' as const, {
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
    .description('Get rhiza by ID')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/rhizai/{id}' as const, {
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
    .description('Update rhiza')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove. Use string[] for top-level keys (e.g., ["old_field"]), or nested objects for deep removal (e.g., { config: { options: ["debug"] } }). Dot notation like "config.options.debug" is NOT supported.')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--label <string>', 'Updated rhiza display name')
    .option('--description <string>', 'Updated rhiza description')
    .option('--version <string>', 'Updated semantic version')
    .option('--entry <string>', 'Updated entry point step name (must exist as a key in flow)')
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
        if (options['version']) body['version'] = String(options['version']);
        if (options['entry']) body['entry'] = String(options['entry']);
        if (options['flow']) {
          try { body['flow'] = JSON.parse(String(options['flow'])); } catch { /* ignore */ }
        }
        if (options['status']) body['status'] = String(options['status']);

        const { data, error } = await client.api.PUT('/rhizai/{id}' as const, {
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
    .description('Invoke a rhiza workflow')
    .option('--data <json>', 'Request body as JSON')
    .option('--target_entity <string>', 'Single entity to process (required when entry klados.accepts.cardinality = "one")')
    .option('--target_entities <array>', 'Multiple entities to process (required when entry klados.accepts.cardinality = "many")')
    .option('--target_collection <string>', 'Collection for permission grant. All kladoi in workflow receive temporal permissions on this collection. (required)')
    .option('--input <object>', 'Optional input data forwarded to every klados in the workflow via request.input. Supports three-level priority merging: (1) flow-level step defaults (lowest), (2) global keys here (middle), (3) per-step overrides via a "steps" key (highest). Example: { "custom_instructions": "global override", "steps": { "describe": { "style": "brief" } } } — global keys apply to all steps, while steps.describe only applies to the "describe" step, overriding both global and flow defaults.')
    .option('--expires_in <integer>', 'Permission duration in seconds (60-86400, default: 3600)')
    .option('--confirm <boolean>', 'false = preview grants, true = execute workflow')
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
        if (options['input']) {
          try { body['input'] = JSON.parse(String(options['input'])); } catch { /* ignore */ }
        }
        if (options['expires_in']) body['expires_in'] = Number(options['expires_in']);
        if (options['confirm'] !== undefined) body['confirm'] = options['confirm'] === 'true' || options['confirm'] === true;

        const { data, error } = await client.api.POST('/rhizai/{id}/invoke' as const, {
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

}