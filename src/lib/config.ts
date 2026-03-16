/**
 * CLI Configuration
 */

import Conf from 'conf';

interface ConfigSchema {
  homeUrl: string;
  apiUrl: string;
}

const store = new Conf<ConfigSchema>({
  projectName: 'arke',
  configName: 'config',
  defaults: {
    homeUrl: 'https://home.arke.institute',
    apiUrl: 'https://arke-v1.arke.institute',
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
