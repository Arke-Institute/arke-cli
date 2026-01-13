// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerFilesCommands(program: Command): void {
  const group = program
    .command('files')
    .description('Files operations');

  group
    .command('create')
    .description('Create file entity')
    .option('--data <json>', 'Request body as JSON')
    .option('--key <string>', 'Storage key in R2. Best practice: use the CID. (required)')
    .option('--filename <string>', 'Original filename (required)')
    .option('--content_type <string>', 'MIME type of the file (required)')
    .option('--size <integer>', 'Expected file size in bytes (verified on upload) (required)')
    .option('--label <string>', 'Display label for the file. Defaults to filename if not provided.')
    .option('--description <string>', 'Description of the file')
    .option('--properties <object>', 'Additional properties to store')
    .option('--relationships <array>', 'Relationships to create')
    .option('--collection <string>', 'Collection to add this file to (for permissions). Shortcut for adding a collection relationship.')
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
        if (options['key']) body['key'] = String(options['key']);
        if (options['filename']) body['filename'] = String(options['filename']);
        if (options['content_type']) body['content_type'] = String(options['content_type']);
        if (options['size']) body['size'] = Number(options['size']);
        if (options['label']) body['label'] = String(options['label']);
        if (options['description']) body['description'] = String(options['description']);
        if (options['properties']) {
          try { body['properties'] = JSON.parse(String(options['properties'])); } catch { /* ignore */ }
        }
        if (options['relationships']) {
          try { body['relationships'] = JSON.parse(String(options['relationships'])); } catch { /* ignore */ }
        }
        if (options['collection']) body['collection'] = String(options['collection']);

        const { data, error } = await client.api.POST('/files' as const, {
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
    .description('Get file metadata')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/files/{id}' as const, {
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
    .description('Update file metadata')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--properties <object>', 'Properties to add or update (deep merged)')
    .option('--properties_remove <string>', 'Properties to remove')
    .option('--relationships_add <array>', 'Relationships to add or update (upsert semantics)')
    .option('--relationships_remove <array>', 'Relationships to remove')
    .option('--key <string>', 'New storage key. Must already exist in R2 (for regression to old version).')
    .option('--filename <string>', 'New filename')
    .option('--content_type <string>', 'New MIME type')
    .option('--size <integer>', 'New file size in bytes')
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
        if (options['key']) body['key'] = String(options['key']);
        if (options['filename']) body['filename'] = String(options['filename']);
        if (options['content_type']) body['content_type'] = String(options['content_type']);
        if (options['size']) body['size'] = Number(options['size']);
        if (options['label']) body['label'] = String(options['label']);
        if (options['description']) body['description'] = String(options['description']);

        const { data, error } = await client.api.PUT('/files/{id}' as const, {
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
    .command('create-content <id>')
    .description('Upload file content')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.POST('/files/{id}/content' as const, {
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
    .command('get-content <id>')
    .description('Download file content')
    .option('--json', 'Output as JSON')
    .action(async (id, options: Record<string, string | boolean | undefined>) => {
      try {
        const client = await getClient();


        const { data, error } = await client.api.GET('/files/{id}/content' as const, {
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
    .command('create-reupload <id>')
    .description('Prepare for new file version')
    .option('--data <json>', 'Request body as JSON')
    .option('--expect_tip <string>', 'Current tip CID for CAS validation. Request fails with 409 if this does not match. (required)')
    .option('--note <string>', 'Optional note describing this change')
    .option('--key <string>', 'New storage key. Must NOT already exist in R2. (required)')
    .option('--content_type <string>', 'MIME type of the new file (required)')
    .option('--size <integer>', 'Expected size of the new file in bytes (verified on upload) (required)')
    .option('--filename <string>', 'New filename (optional, keeps current if not provided)')
    .option('--label <string>', 'New display label (optional, keeps current if not provided)')
    .option('--description <string>', 'New description')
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
        if (options['key']) body['key'] = String(options['key']);
        if (options['content_type']) body['content_type'] = String(options['content_type']);
        if (options['size']) body['size'] = Number(options['size']);
        if (options['filename']) body['filename'] = String(options['filename']);
        if (options['label']) body['label'] = String(options['label']);
        if (options['description']) body['description'] = String(options['description']);

        const { data, error } = await client.api.POST('/files/{id}/reupload' as const, {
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