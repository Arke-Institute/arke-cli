/**
 * Proof-of-Work Solver & Ed25519 Utilities
 *
 * Generates Ed25519 keypairs, signs nonces, and solves SHA-256
 * proof-of-work challenges for agent registration.
 */

import * as ed25519 from '@noble/ed25519';

// Node.js >=18 needs this for ed25519 to use crypto.subtle
import { webcrypto } from 'node:crypto';
if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto });
}

export interface KeyPair {
  publicKey: string; // base64
  privateKey: string; // base64
}

/**
 * Generate an Ed25519 keypair.
 */
export async function generateKeypair(): Promise<KeyPair> {
  const privateKeyBytes = ed25519.utils.randomSecretKey();
  const publicKeyBytes = await ed25519.getPublicKeyAsync(privateKeyBytes);

  return {
    publicKey: Buffer.from(publicKeyBytes).toString('base64'),
    privateKey: Buffer.from(privateKeyBytes).toString('base64'),
  };
}

/**
 * Sign a nonce with an Ed25519 private key.
 */
export async function signNonce(nonce: string, privateKeyBase64: string): Promise<string> {
  const privateKey = Buffer.from(privateKeyBase64, 'base64');
  const message = new TextEncoder().encode(nonce);
  const signature = await ed25519.signAsync(message, privateKey);
  return Buffer.from(signature).toString('base64');
}

/**
 * Solve a proof-of-work challenge.
 *
 * Finds a counter such that SHA-256(nonce + publicKey + counter)
 * has >= difficulty leading zero bits.
 */
export async function solveChallenge(
  nonce: string,
  publicKey: string,
  difficulty: number
): Promise<number> {
  const prefix = new TextEncoder().encode(`${nonce}${publicKey}`);

  for (let counter = 0; ; counter++) {
    const suffix = new TextEncoder().encode(String(counter));
    const input = new Uint8Array(prefix.length + suffix.length);
    input.set(prefix);
    input.set(suffix, prefix.length);

    const hashBuffer = await crypto.subtle.digest('SHA-256', input);
    const hashBytes = new Uint8Array(hashBuffer);

    if (countLeadingZeroBits(hashBytes) >= difficulty) {
      return counter;
    }
  }
}

/**
 * Count leading zero bits in a byte array.
 * Matches the API's implementation exactly.
 */
function countLeadingZeroBits(bytes: Uint8Array): number {
  let count = 0;
  for (let i = 0; i < bytes.length; i++) {
    const byte = bytes[i];
    if (byte === 0) {
      count += 8;
      continue;
    }
    count += Math.clz32(byte) - 24;
    break;
  }
  return count;
}
