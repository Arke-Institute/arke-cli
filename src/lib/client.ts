import { ArkeClient, type ArkeClientConfig } from '@arke-institute/sdk';
import { config } from './config.js';
import { credentials, AuthError } from './credentials.js';

let clientInstance: ArkeClient | null = null;
let lastToken: string | null = null;

/**
 * Get or create the Arke client instance
 */
export async function getClient(options?: Partial<ArkeClientConfig>): Promise<ArkeClient> {
  const token = await credentials.getAccessToken();

  // Create new client if token changed or doesn't exist
  if (!clientInstance || token !== lastToken) {
    lastToken = token;
    clientInstance = new ArkeClient({
      baseUrl: config.get('apiUrl'),
      authToken: token || undefined,
      ...options,
    });
  }

  return clientInstance;
}

/**
 * Check if we have auth configured
 */
export async function isAuthenticated(): Promise<boolean> {
  const token = await credentials.getAccessToken();
  return !!token;
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth(): Promise<void> {
  await credentials.requireAuth();
}

// Re-export AuthError for use in generated commands
export { AuthError };
