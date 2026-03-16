// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerFeedbackCommands(program: Command): void {
  const group = program
    .command('feedback')
    .description('Feedback operations');

  group
    .command('create')
    .description('Submit feedback')
    .option('--data <json>', 'Request body as JSON')
    .option('--category <string>', 'Category of feedback (required)')
    .option('--content <string>', 'Feedback content (required)')
    .option('--metadata <object>', 'Optional metadata for additional context (JSON object)')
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
        if (options['category']) body['category'] = String(options['category']);
        if (options['content']) body['content'] = String(options['content']);
        if (options['metadata']) {
          try { body['metadata'] = JSON.parse(String(options['metadata'])); } catch { /* ignore */ }
        }

        const { data, error } = await client.api.POST('/feedback' as const, {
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