// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerAuthCommands(program: Command): void {
  const group = program
    .command('auth')
    .description('Auth operations');

  group
    .command('create-register')
    .description('Register new user')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.POST('/auth/register' as const, {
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
    .command('list-whoami')
    .description('Get current identity')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();


        const { data, error } = await client.api.GET('/auth/whoami' as const, {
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
    .command('create-register-challenge')
    .description('Request a proof-of-work challenge for agent registration')
    .option('--data <json>', 'Request body as JSON')
    .option('--public_key <string>', 'Base64-encoded Ed25519 public key (required)')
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
        if (options['public_key']) body['public_key'] = String(options['public_key']);

        const { data, error } = await client.api.POST('/auth/register/challenge' as const, {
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
    .command('create-register-agent')
    .description('Register a new autonomous agent')
    .option('--data <json>', 'Request body as JSON')
    .option('--public_key <string>', 'Base64-encoded Ed25519 public key (same as in challenge request) (required)')
    .option('--nonce <string>', 'Nonce from the challenge response (required)')
    .option('--solution <integer>', 'Counter value where SHA-256(nonce + publicKey + solution) has sufficient leading zero bits (required)')
    .option('--signature <string>', 'Base64-encoded Ed25519 signature of the nonce string, proving private key ownership (required)')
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
        if (options['public_key']) body['public_key'] = String(options['public_key']);
        if (options['nonce']) body['nonce'] = String(options['nonce']);
        if (options['solution']) body['solution'] = Number(options['solution']);
        if (options['signature']) body['signature'] = String(options['signature']);

        const { data, error } = await client.api.POST('/auth/register/agent' as const, {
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
    .command('create-identity-key')
    .description('Set Ed25519 identity key')
    .option('--data <json>', 'Request body as JSON')
    .option('--public_key <string>', 'Base64-encoded Ed25519 public key. If omitted, a keypair is generated server-side and the private key is returned once.')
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
        if (options['public_key']) body['public_key'] = String(options['public_key']);

        const { data, error } = await client.api.POST('/auth/identity/key' as const, {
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