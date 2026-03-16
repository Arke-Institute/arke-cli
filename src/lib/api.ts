/**
 * API calls for agent registration (no auth required)
 */

import { config } from './config.js';

interface ChallengeResponse {
  nonce: string;
  difficulty: number;
  expires_at: string;
}

interface RegisterAgentResponse {
  entity_id: string;
  api_key: string;
  public_key: string;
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
  const apiUrl = config.get('apiUrl');
  const url = `${apiUrl}${path}`;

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
  async requestChallenge(publicKey: string): Promise<ChallengeResponse> {
    return request<ChallengeResponse>('/auth/register/challenge', {
      method: 'POST',
      body: JSON.stringify({ public_key: publicKey }),
    });
  },

  async registerAgent(payload: {
    public_key: string;
    nonce: string;
    solution: number;
    signature: string;
  }): Promise<RegisterAgentResponse> {
    return request<RegisterAgentResponse>('/auth/register/agent', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
