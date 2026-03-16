/**
 * Credentials Storage
 *
 * Stores API keys and optional Ed25519 identity keys.
 * Auth methods: environment variable (ARKE_API_KEY) or stored API key.
 */

import Conf from 'conf';
import { isApiKey } from '@arke-institute/sdk';

export interface StoredApiKeyCredentials {
  type: 'api_key';
  key: string;
  key_prefix: string;
  identity_key?: string; // base64-encoded Ed25519 private key
  entity_id?: string;
}

export type StoredCredentials = StoredApiKeyCredentials;

export class AuthError extends Error {
  constructor(
    message: string,
    public code: 'not_logged_in' | 'session_expired'
  ) {
    super(message);
    this.name = 'AuthError';
  }
}

const store = new Conf<{ credentials?: StoredCredentials }>({
  projectName: 'arke',
  configName: 'credentials',
  encryptionKey: 'arke-cli-v2-credentials',
});

export const credentials = {
  async get(): Promise<StoredCredentials | null> {
    const creds = store.get('credentials');
    if (!creds) return null;
    // Ignore legacy JWT credentials
    if (creds.type !== 'api_key') return null;
    return creds;
  },

  async save(creds: StoredCredentials): Promise<void> {
    store.set('credentials', creds);
  },

  async saveApiKey(key: string, options?: { identity_key?: string; entity_id?: string }): Promise<void> {
    if (!isApiKey(key)) {
      throw new Error('Invalid API key format. Expected uk_* or ak_* prefix.');
    }
    await this.save({
      type: 'api_key',
      key,
      key_prefix: key.slice(0, 8),
      identity_key: options?.identity_key,
      entity_id: options?.entity_id,
    });
  },

  async clear(): Promise<void> {
    store.delete('credentials');
  },

  async getAccessToken(): Promise<string | null> {
    const envKey = process.env.ARKE_API_KEY;
    if (envKey) return envKey;

    const creds = await this.get();
    if (!creds) return null;
    return creds.key;
  },

  async requireAuth(): Promise<string> {
    const envKey = process.env.ARKE_API_KEY;
    if (envKey) return envKey;

    const creds = await this.get();
    if (!creds) {
      throw new AuthError('Not authenticated. Run: arke auth register', 'not_logged_in');
    }
    return creds.key;
  },

  async getAuthSource(): Promise<{ source: 'env' | 'api_key' | null; details?: string }> {
    if (process.env.ARKE_API_KEY) {
      const key = process.env.ARKE_API_KEY;
      return { source: 'env', details: key.slice(0, 8) + '...' };
    }
    const creds = await this.get();
    if (!creds) return { source: null };
    return { source: 'api_key', details: creds.key_prefix + '...' };
  },

  async getIdentityKey(): Promise<string | null> {
    const creds = await this.get();
    return creds?.identity_key ?? null;
  },

  async getEntityId(): Promise<string | null> {
    const creds = await this.get();
    return creds?.entity_id ?? null;
  },

  path(): string {
    return store.path;
  },
};
