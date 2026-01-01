/**
 * CLI Configuration
 */

import Conf from 'conf';

interface ConfigSchema {
  gatewayUrl: string;
  homeUrl: string;
  apiUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

const store = new Conf<ConfigSchema>({
  projectName: 'arke',
  configName: 'config',
  defaults: {
    gatewayUrl: 'https://gateway.arke.institute',
    homeUrl: 'https://home.arke.institute',
    apiUrl: 'https://arke-v1.arke.institute',
    supabaseUrl: 'https://adenrseebkdtpipwhdgj.supabase.co',
    supabaseAnonKey: 'sb_publishable_ZnRPc0dR11SCGd4e2NvdvQ_6eGPd_yI',
  },
});

export const config = {
  get<K extends keyof ConfigSchema>(key: K): ConfigSchema[K] {
    return store.get(key);
  },

  set<K extends keyof ConfigSchema>(key: K, value: ConfigSchema[K]): void {
    store.set(key, value);
  },

  getAll(): ConfigSchema {
    return store.store;
  },

  reset(): void {
    store.clear();
  },

  path(): string {
    return store.path;
  },
};
