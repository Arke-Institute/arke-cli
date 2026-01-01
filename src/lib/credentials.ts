/**
 * Credentials Storage
 *
 * Supports two auth methods:
 * - JWT tokens (from OAuth device flow login)
 * - API keys (uk_* for users, ak_* for agents)
 */

import Conf from 'conf';
import { isApiKey } from '@arke-institute/sdk';
import { config } from './config.js';

export interface StoredJWTCredentials {
  type: 'jwt';
  access_token: string;
  refresh_token: string;
  expires_at?: string;
  user: {
    id: string;
    email: string;
  };
}

export interface StoredApiKeyCredentials {
  type: 'api_key';
  key: string;
  key_prefix: string;
}

export type StoredCredentials = StoredJWTCredentials | StoredApiKeyCredentials;

/** @deprecated Use StoredJWTCredentials instead */
export interface LegacyStoredCredentials {
  access_token: string;
  refresh_token: string;
  expires_at?: string;
  user: {
    id: string;
    email: string;
  };
}

export class AuthError extends Error {
  constructor(
    message: string,
    public code: 'not_logged_in' | 'session_expired'
  ) {
    super(message);
    this.name = 'AuthError';
  }
}

const store = new Conf<{ credentials?: StoredCredentials | LegacyStoredCredentials }>({
  projectName: 'arke',
  configName: 'credentials',
  encryptionKey: 'arke-cli-v2-credentials',
});

/**
 * Migrate legacy credentials (without type field) to new format
 */
function migrateCredentials(creds: StoredCredentials | LegacyStoredCredentials): StoredCredentials {
  if ('type' in creds) {
    return creds;
  }
  // Legacy JWT credentials without type field
  return {
    type: 'jwt',
    ...creds,
  };
}

export const credentials = {
  async get(): Promise<StoredCredentials | null> {
    const creds = store.get('credentials');
    if (!creds) return null;
    return migrateCredentials(creds);
  },

  async getJWT(): Promise<StoredJWTCredentials | null> {
    const creds = await this.get();
    if (creds?.type === 'jwt') return creds;
    return null;
  },

  async getApiKey(): Promise<StoredApiKeyCredentials | null> {
    const creds = await this.get();
    if (creds?.type === 'api_key') return creds;
    return null;
  },

  async save(creds: StoredCredentials): Promise<void> {
    store.set('credentials', creds);
  },

  async saveJWT(jwt: Omit<StoredJWTCredentials, 'type'>): Promise<void> {
    await this.save({ type: 'jwt', ...jwt });
  },

  async saveApiKey(key: string): Promise<void> {
    if (!isApiKey(key)) {
      throw new Error('Invalid API key format. Expected uk_* or ak_* prefix.');
    }
    await this.save({
      type: 'api_key',
      key,
      key_prefix: key.slice(0, 8),
    });
  },

  async clear(): Promise<void> {
    store.delete('credentials');
  },

  async getAccessToken(): Promise<string | null> {
    // Priority: env var > stored credentials
    const envKey = process.env.ARKE_API_KEY;
    if (envKey) {
      return envKey;
    }

    const creds = await this.get();
    if (!creds) return null;

    if (creds.type === 'api_key') {
      return creds.key;
    }

    // JWT credentials - check expiry and refresh if needed
    if (creds.expires_at) {
      const expiresAt = new Date(creds.expires_at);
      const now = new Date();

      // If expired or expiring in < 5 minutes, refresh
      if (expiresAt.getTime() - now.getTime() < 5 * 60 * 1000) {
        const refreshed = await this.refresh();
        if (refreshed) {
          return refreshed.access_token;
        }
        return null;
      }
    }

    return creds.access_token;
  },

  async requireAuth(): Promise<string> {
    // Priority: env var > stored credentials
    const envKey = process.env.ARKE_API_KEY;
    if (envKey) {
      return envKey;
    }

    const creds = await this.get();
    if (!creds) {
      throw new AuthError('Not logged in. Run: arke auth login', 'not_logged_in');
    }

    if (creds.type === 'api_key') {
      return creds.key;
    }

    // JWT credentials - check expiry and refresh if needed
    if (creds.expires_at) {
      const expiresAt = new Date(creds.expires_at);
      const now = new Date();

      // If expired or expiring in < 5 minutes, refresh
      if (expiresAt.getTime() - now.getTime() < 5 * 60 * 1000) {
        const refreshed = await this.refresh();
        if (refreshed) {
          return refreshed.access_token;
        }
        throw new AuthError('Session expired. Run: arke auth login', 'session_expired');
      }
    }

    return creds.access_token;
  },

  async refresh(): Promise<StoredJWTCredentials | null> {
    const creds = await this.getJWT();
    if (!creds?.refresh_token) return null;

    const supabaseUrl = config.get('supabaseUrl');
    const supabaseAnonKey = config.get('supabaseAnonKey');

    if (!supabaseAnonKey) {
      return null;
    }

    try {
      const response = await fetch(
        `${supabaseUrl}/auth/v1/token?grant_type=refresh_token`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseAnonKey,
          },
          body: JSON.stringify({
            refresh_token: creds.refresh_token,
          }),
        }
      );

      if (!response.ok) {
        await this.clear();
        return null;
      }

      const data = (await response.json()) as {
        access_token: string;
        refresh_token: string;
        expires_in: number;
      };

      const newCreds: StoredJWTCredentials = {
        type: 'jwt',
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: new Date(Date.now() + data.expires_in * 1000).toISOString(),
        user: creds.user,
      };

      await this.save(newCreds);
      return newCreds;
    } catch {
      return null;
    }
  },

  /**
   * Get auth source info for status display
   */
  async getAuthSource(): Promise<{ source: 'env' | 'api_key' | 'jwt' | null; details?: string }> {
    if (process.env.ARKE_API_KEY) {
      const key = process.env.ARKE_API_KEY;
      return { source: 'env', details: key.slice(0, 8) + '...' };
    }
    const creds = await this.get();
    if (!creds) return { source: null };
    if (creds.type === 'api_key') {
      return { source: 'api_key', details: creds.key_prefix + '...' };
    }
    return { source: 'jwt', details: creds.user.email };
  },

  path(): string {
    return store.path;
  },
};
