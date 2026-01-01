/**
 * Gateway API calls (for auth)
 */

import { config } from './config.js';

interface InitAuthResponse {
  session_id: string;
  auth_url: string;
  expires_at: string;
}

interface PollAuthResponse {
  status: 'pending' | 'completed' | 'expired';
  access_token?: string;
  refresh_token?: string;
  expires_at?: string;
  user?: {
    id: string;
    email: string;
  };
}

export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = 'APIError';
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const gatewayUrl = config.get('gatewayUrl');
  const url = `${gatewayUrl}${path}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = (await response.json().catch(() => ({}))) as { error?: string };
    throw new APIError(
      error.error || `Request failed: ${response.statusText}`,
      response.status
    );
  }

  return response.json() as Promise<T>;
}

export const api = {
  async initCLIAuth(): Promise<InitAuthResponse> {
    return request<InitAuthResponse>('/cli/auth/init', {
      method: 'POST',
      body: JSON.stringify({
        client_name: 'arke-cli',
        client_version: '0.1.0',
      }),
    });
  },

  async pollCLIAuth(sessionId: string): Promise<PollAuthResponse> {
    return request<PollAuthResponse>(`/cli/auth/poll/${sessionId}`);
  },
};
