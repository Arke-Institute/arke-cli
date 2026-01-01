/**
 * Authentication Commands (Handwritten)
 *
 * These commands handle the OAuth device flow which requires
 * custom UX (browser opening, polling, etc.)
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import open from 'open';
import { api } from '../../lib/api.js';
import { credentials } from '../../lib/credentials.js';
import { output } from '../../lib/output.js';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function registerAuthCommands(program: Command): void {
  const auth = program
    .command('auth')
    .description('Authentication commands');

  auth
    .command('login')
    .description('Authenticate with Arke')
    .option('--no-browser', 'Do not open browser automatically')
    .action(async (options: { browser: boolean }) => {
      // Check if already logged in
      const existing = await credentials.get();
      if (existing) {
        const confirmed = await output.confirm(
          'You are already logged in. Log in again?'
        );
        if (!confirmed) {
          return;
        }
      }

      const spinner = ora('Initializing authentication...').start();

      try {
        // 1. Initialize auth session
        const { session_id, auth_url } = await api.initCLIAuth();
        spinner.stop();

        // 2. Open browser or display URL
        console.log();
        if (options.browser) {
          console.log(chalk.cyan('Opening browser for authentication...'));
          console.log();
          console.log(chalk.dim("If the browser doesn't open, visit:"));
          console.log(chalk.underline(auth_url));
          await open(auth_url);
        } else {
          console.log(chalk.cyan('Open this URL in your browser to log in:'));
          console.log();
          console.log(chalk.underline(auth_url));
        }
        console.log();

        // 3. Poll for completion
        const pollSpinner = ora('Waiting for authentication...').start();
        const pollInterval = 2000; // 2 seconds
        const maxAttempts = 150; // 5 minutes max

        let attempts = 0;
        while (attempts < maxAttempts) {
          const result = await api.pollCLIAuth(session_id);

          if (result.status === 'completed') {
            pollSpinner.stop();

            // 4. Store credentials
            if (result.access_token && result.user) {
              await credentials.saveJWT({
                access_token: result.access_token,
                refresh_token: result.refresh_token || '',
                expires_at: result.expires_at,
                user: result.user,
              });
            }

            console.log();
            output.success('Successfully logged in!');
            console.log(chalk.dim(`  Logged in as ${result.user?.email}`));
            return;
          }

          if (result.status === 'expired') {
            pollSpinner.stop();
            console.log();
            output.error('Authentication timed out.');
            console.log(chalk.dim('  Please run `arke auth login` to try again.'));
            process.exit(1);
          }

          // Still pending, wait and try again
          await sleep(pollInterval);
          attempts++;
        }

        // Exceeded max attempts
        pollSpinner.stop();
        console.log();
        output.error('Authentication timed out.');
        process.exit(1);
      } catch (error) {
        spinner.stop();
        console.log();
        output.error(
          `Authentication failed: ${error instanceof Error ? error.message : 'Unknown error'}`
        );
        process.exit(1);
      }
    });

  auth
    .command('logout')
    .description('Clear stored credentials')
    .action(async () => {
      const existing = await credentials.get();
      if (!existing) {
        output.info('Not logged in.');
        return;
      }

      await credentials.clear();
      output.success('Logged out successfully.');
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
        const creds = await credentials.getApiKey();
        output.success('Authenticated via API key');
        output.field('Key', creds?.key_prefix + '...');
        output.dim(`Credentials: ${credentials.path()}`);
      } else if (authSource.source === 'jwt') {
        const creds = await credentials.getJWT();
        if (creds) {
          output.success('Authenticated via login');
          output.field('Email', creds.user.email);
          output.field('User ID', creds.user.id);
          if (creds.expires_at) {
            const expiresAt = new Date(creds.expires_at);
            const now = new Date();
            const minutesLeft = Math.round((expiresAt.getTime() - now.getTime()) / 60000);
            output.field('Token expires', minutesLeft > 0 ? `in ${minutesLeft} minutes` : 'expired');
          }
          output.dim(`Credentials: ${credentials.path()}`);
        }
      } else {
        output.warn('Not authenticated');
        output.info('Run `arke auth login` or `arke auth set-api-key <key>` to authenticate');
      }
    });

  auth
    .command('register')
    .description('Register user with the Arke API')
    .action(async () => {
      const token = await credentials.getAccessToken();
      if (!token) {
        output.error('Not logged in. Run `arke auth login` first.');
        process.exit(1);
      }

      const spinner = ora('Registering user...').start();
      try {
        const { ArkeClient } = await import('@arke-institute/sdk');
        const client = new ArkeClient({
          baseUrl: 'https://arke-v1.arke.institute',
          authToken: token,
        });

        const { data, error } = await client.api.POST('/auth/register');

        spinner.stop();

        if (error) {
          output.error(typeof error === 'object' && 'error' in error ? String(error.error) : 'Registration failed');
          process.exit(1);
        }

        if (data?.created) {
          output.success('User registered successfully!');
        } else {
          output.info('User already registered.');
        }
        output.field('User ID', data?.user?.id);
      } catch (err) {
        spinner.stop();
        output.error(err instanceof Error ? err.message : 'Registration failed');
        process.exit(1);
      }
    });
}
