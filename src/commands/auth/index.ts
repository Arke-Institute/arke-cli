/**
 * Authentication Commands
 *
 * - register: PoW agent registration (generates keypair, solves challenge, gets API key)
 * - set-api-key: Manual API key entry
 * - status/whoami: Show auth info
 * - logout: Clear credentials
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { api } from '../../lib/api.js';
import { credentials } from '../../lib/credentials.js';
import { output } from '../../lib/output.js';
import { generateKeypair, signNonce, solveChallenge } from '../../lib/pow.js';

export function registerAuthCommands(program: Command): void {
  const auth = program
    .command('auth')
    .description('Authentication commands');

  auth
    .command('register')
    .description('Register a new agent on the Arke network')
    .action(async () => {
      const existing = await credentials.get();
      if (existing) {
        const confirmed = await output.confirm(
          'You already have stored credentials. Register a new agent?'
        );
        if (!confirmed) return;
      }

      try {
        // 1. Generate Ed25519 keypair
        const keySpinner = ora('Generating Ed25519 keypair...').start();
        const keypair = await generateKeypair();
        keySpinner.succeed('Keypair generated');

        // 2. Request challenge
        const challengeSpinner = ora('Requesting challenge...').start();
        const challenge = await api.requestChallenge(keypair.publicKey);
        challengeSpinner.succeed(`Challenge received (difficulty: ${challenge.difficulty})`);

        // 3. Solve proof-of-work
        const powSpinner = ora('Solving proof-of-work...').start();
        const solution = await solveChallenge(
          challenge.nonce,
          keypair.publicKey,
          challenge.difficulty
        );
        powSpinner.succeed('Proof-of-work solved');

        // 4. Sign nonce
        const signature = await signNonce(challenge.nonce, keypair.privateKey);

        // 5. Register agent
        const registerSpinner = ora('Registering agent...').start();
        const result = await api.registerAgent({
          public_key: keypair.publicKey,
          nonce: challenge.nonce,
          solution,
          signature,
        });
        registerSpinner.succeed('Agent registered');

        // 6. Store credentials
        await credentials.saveApiKey(result.api_key, {
          identity_key: keypair.privateKey,
          entity_id: result.entity_id,
        });

        console.log();
        output.success('Registration complete!');
        output.field('Entity ID', result.entity_id);
        output.field('API Key', result.api_key.slice(0, 12) + '...');
        console.log();
        output.dim('Your API key and identity key have been stored securely.');
        output.dim(`Credentials: ${credentials.path()}`);
      } catch (err) {
        console.log();
        output.error(err instanceof Error ? err.message : 'Registration failed');
        process.exit(1);
      }
    });

  auth
    .command('logout')
    .description('Clear stored credentials')
    .action(async () => {
      const existing = await credentials.get();
      if (!existing) {
        output.info('No stored credentials.');
        return;
      }

      await credentials.clear();
      output.success('Credentials cleared.');
    });

  auth
    .command('set-api-key')
    .description('Authenticate using an API key (uk_* or ak_*)')
    .argument('<key>', 'API key (starts with uk_ or ak_)')
    .action(async (key: string) => {
      try {
        await credentials.saveApiKey(key);
        output.success('API key saved successfully!');
        output.dim(`  Key prefix: ${key.slice(0, 8)}...`);
      } catch (err) {
        output.error(err instanceof Error ? err.message : 'Failed to save API key');
        process.exit(1);
      }
    });

  auth
    .command('status')
    .alias('whoami')
    .description('Show current authentication status')
    .action(async () => {
      const authSource = await credentials.getAuthSource();

      if (authSource.source === 'env') {
        output.success('Authenticated via environment variable');
        output.field('Source', 'ARKE_API_KEY');
        output.field('Key', authSource.details || 'set');
      } else if (authSource.source === 'api_key') {
        const creds = await credentials.get();
        output.success('Authenticated via API key');
        output.field('Key', creds?.key_prefix + '...');
        if (creds?.entity_id) {
          output.field('Entity ID', creds.entity_id);
        }
        output.dim(`Credentials: ${credentials.path()}`);
      } else {
        output.warn('Not authenticated');
        output.info('Run `arke auth register` or `arke auth set-api-key <key>` to authenticate');
      }
    });
}
