// AUTO-GENERATED - DO NOT EDIT
// Generated from OpenAPI spec by scripts/generate-commands.ts

import { Command } from 'commander';
import { getClient, requireAuth } from '../lib/client.js';
import { output } from '../lib/output.js';

export function registerSearchCommands(program: Command): void {
  const group = program
    .command('search')
    .description('Search operations');

  group
    .command('create-similar-collections')
    .description('Find similar collections')
    .option('--data <json>', 'Request body as JSON')
    .option('--id <string>', 'Collection ID to find similar collections for (required)')
    .option('--limit <number>', 'Maximum results to return')
    .option('--refresh <boolean>', 'Force fresh query, bypassing cache')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['id']) body['id'] = String(options['id']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['refresh'] !== undefined) body['refresh'] = options['refresh'] === 'true' || options['refresh'] === true;
        if (options['expand']) body['expand'] = String(options['expand']);

        const { data, error } = await client.api.POST('/search/similar/collections' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('create-similar-items')
    .description('Find similar items across collections')
    .option('--data <json>', 'Request body as JSON')
    .option('--id <string>', 'Entity ID to find similar items for (required)')
    .option('--collection_id <string>', 'Entity\'s collection ID (required)')
    .option('--limit <number>', 'Maximum results to return')
    .option('--tier1_limit <number>', 'Number of similar collections to search')
    .option('--tier2_limit <number>', 'Items to fetch per collection')
    .option('--include_same_collection <boolean>', 'Include results from the same collection')
    .option('--refresh <boolean>', 'Force fresh query, bypassing cache')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['id']) body['id'] = String(options['id']);
        if (options['collection_id']) body['collection_id'] = String(options['collection_id']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['tier1_limit']) body['tier1_limit'] = Number(options['tier1_limit']);
        if (options['tier2_limit']) body['tier2_limit'] = Number(options['tier2_limit']);
        if (options['include_same_collection'] !== undefined) body['include_same_collection'] = options['include_same_collection'] === 'true' || options['include_same_collection'] === true;
        if (options['refresh'] !== undefined) body['refresh'] = options['refresh'] === 'true' || options['refresh'] === true;
        if (options['expand']) body['expand'] = String(options['expand']);

        const { data, error } = await client.api.POST('/search/similar/items' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('create-collections')
    .description('Search collections by text')
    .option('--data <json>', 'Request body as JSON')
    .option('--query <string>', 'Search query text (required)')
    .option('--limit <number>', 'Maximum results to return')
    .option('--types <array>', 'Filter by collection types')
    .option('--filter <object>', 'Filter by indexed metadata properties.  **Filterable Properties:** Only underscore-prefixed properties (`_year`, `_class`, etc.) are indexed as filterable metadata.  **Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$eq` | Equals | `{ "_year": { "$eq": 1905 } }` | | `$ne` | Not equals | `{ "_class": { "$ne": "draft" } }` | | `$gt` | Greater than | `{ "_year": { "$gt": 1900 } }` | | `$gte` | Greater than or equal | `{ "_year": { "$gte": 1900 } }` | | `$lt` | Less than | `{ "_year": { "$lt": 2000 } }` | | `$lte` | Less than or equal | `{ "_year": { "$lte": 2000 } }` | | `$in` | In array | `{ "_class": { "$in": ["letter", "memo"] } }` | | `$nin` | Not in array | `{ "_class": { "$nin": ["draft"] } }` | | `$exists` | Property exists | `{ "_ocr_text": { "$exists": true } }` |  **Logical Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$and` | All conditions must match | `{ "$and": [{ "_year": { "$gt": 1900 } }, { "_year": { "$lt": 2000 } }] }` | | `$or` | Any condition must match | `{ "$or": [{ "_class": "letter" }, { "_class": "memo" }] }` |  **Built-in Fields (always available):** - `type` - Entity type - `created_at` - ISO timestamp string - `updated_at` - ISO timestamp string  **Example - Find letters from 1800-1900:** ```json {   "$and": [     { "type": { "$eq": "letter" } },     { "_year": { "$gte": 1800 } },     { "_year": { "$lte": 1900 } }   ] } ```')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['query']) body['query'] = String(options['query']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['types']) {
          try { body['types'] = JSON.parse(String(options['types'])); } catch { /* ignore */ }
        }
        if (options['filter']) {
          try { body['filter'] = JSON.parse(String(options['filter'])); } catch { /* ignore */ }
        }
        if (options['expand']) body['expand'] = String(options['expand']);

        const { data, error } = await client.api.POST('/search/collections' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('create-tools')
    .description('Search tools (Rhiza workflows and Klados actions) by text')
    .option('--data <json>', 'Request body as JSON')
    .option('--query <string>', 'Search query text (required)')
    .option('--limit <number>', 'Maximum results to return')
    .option('--filter <object>', 'Filter by indexed metadata properties.  **Filterable Properties:** Only underscore-prefixed properties (`_year`, `_class`, etc.) are indexed as filterable metadata.  **Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$eq` | Equals | `{ "_year": { "$eq": 1905 } }` | | `$ne` | Not equals | `{ "_class": { "$ne": "draft" } }` | | `$gt` | Greater than | `{ "_year": { "$gt": 1900 } }` | | `$gte` | Greater than or equal | `{ "_year": { "$gte": 1900 } }` | | `$lt` | Less than | `{ "_year": { "$lt": 2000 } }` | | `$lte` | Less than or equal | `{ "_year": { "$lte": 2000 } }` | | `$in` | In array | `{ "_class": { "$in": ["letter", "memo"] } }` | | `$nin` | Not in array | `{ "_class": { "$nin": ["draft"] } }` | | `$exists` | Property exists | `{ "_ocr_text": { "$exists": true } }` |  **Logical Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$and` | All conditions must match | `{ "$and": [{ "_year": { "$gt": 1900 } }, { "_year": { "$lt": 2000 } }] }` | | `$or` | Any condition must match | `{ "$or": [{ "_class": "letter" }, { "_class": "memo" }] }` |  **Built-in Fields (always available):** - `type` - Entity type - `created_at` - ISO timestamp string - `updated_at` - ISO timestamp string  **Example - Find letters from 1800-1900:** ```json {   "$and": [     { "type": { "$eq": "letter" } },     { "_year": { "$gte": 1800 } },     { "_year": { "$lte": 1900 } }   ] } ```')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
    .option('--scope <string>', 'Search scope. "official" (default) searches only the pre-approved Arke tools collection. "all" searches all tools network-wide (not recommended - may include duplicates, outdated, or unapproved tools).')
    .option('--type <string>', 'Filter by tool type. "rhiza" for workflows only, "klados" for actions only, "all" for both.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['query']) body['query'] = String(options['query']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['filter']) {
          try { body['filter'] = JSON.parse(String(options['filter'])); } catch { /* ignore */ }
        }
        if (options['expand']) body['expand'] = String(options['expand']);
        if (options['scope']) body['scope'] = String(options['scope']);
        if (options['type']) body['type'] = String(options['type']);

        const { data, error } = await client.api.POST('/search/tools' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('list-tools-list')
    .description('List all official tools (no search query needed)')
    .option('--type <string>', ' (rhiza|klados|all)')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        const query: Record<string, string | undefined> = {};
        if (options['type']) query['type'] = String(options['type']);

        const { data, error } = await client.api.GET('/search/tools/list' as const, {
          params: { query: query as any },
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('create-entities')
    .description('Search entities within collection(s)')
    .option('--data <json>', 'Request body as JSON')
    .option('--collection_id <string>', 'Single collection ID to search within')
    .option('--collection_ids <array>', 'Multiple collection IDs to search (max 20)')
    .option('--query <string>', 'Search query text (required)')
    .option('--limit <number>', 'Maximum total results to return')
    .option('--types <array>', 'Filter by entity types')
    .option('--filter <object>', 'Filter by indexed metadata properties.  **Filterable Properties:** Only underscore-prefixed properties (`_year`, `_class`, etc.) are indexed as filterable metadata.  **Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$eq` | Equals | `{ "_year": { "$eq": 1905 } }` | | `$ne` | Not equals | `{ "_class": { "$ne": "draft" } }` | | `$gt` | Greater than | `{ "_year": { "$gt": 1900 } }` | | `$gte` | Greater than or equal | `{ "_year": { "$gte": 1900 } }` | | `$lt` | Less than | `{ "_year": { "$lt": 2000 } }` | | `$lte` | Less than or equal | `{ "_year": { "$lte": 2000 } }` | | `$in` | In array | `{ "_class": { "$in": ["letter", "memo"] } }` | | `$nin` | Not in array | `{ "_class": { "$nin": ["draft"] } }` | | `$exists` | Property exists | `{ "_ocr_text": { "$exists": true } }` |  **Logical Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$and` | All conditions must match | `{ "$and": [{ "_year": { "$gt": 1900 } }, { "_year": { "$lt": 2000 } }] }` | | `$or` | Any condition must match | `{ "$or": [{ "_class": "letter" }, { "_class": "memo" }] }` |  **Built-in Fields (always available):** - `type` - Entity type - `created_at` - ISO timestamp string - `updated_at` - ISO timestamp string  **Example - Find letters from 1800-1900:** ```json {   "$and": [     { "type": { "$eq": "letter" } },     { "_year": { "$gte": 1800 } },     { "_year": { "$lte": 1900 } }   ] } ```')
    .option('--per_collection_limit <number>', 'Max results per collection for diversity')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['collection_id']) body['collection_id'] = String(options['collection_id']);
        if (options['collection_ids']) {
          try { body['collection_ids'] = JSON.parse(String(options['collection_ids'])); } catch { /* ignore */ }
        }
        if (options['query']) body['query'] = String(options['query']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['types']) {
          try { body['types'] = JSON.parse(String(options['types'])); } catch { /* ignore */ }
        }
        if (options['filter']) {
          try { body['filter'] = JSON.parse(String(options['filter'])); } catch { /* ignore */ }
        }
        if (options['per_collection_limit']) body['per_collection_limit'] = Number(options['per_collection_limit']);
        if (options['expand']) body['expand'] = String(options['expand']);

        const { data, error } = await client.api.POST('/search/entities' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

  group
    .command('create-discover')
    .description('Discover entities across all collections')
    .option('--data <json>', 'Request body as JSON')
    .option('--query <string>', 'Search query text (required)')
    .option('--limit <number>', 'Maximum total results to return')
    .option('--types <array>', 'Filter by entity types')
    .option('--filter <object>', 'Filter by indexed metadata properties.  **Filterable Properties:** Only underscore-prefixed properties (`_year`, `_class`, etc.) are indexed as filterable metadata.  **Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$eq` | Equals | `{ "_year": { "$eq": 1905 } }` | | `$ne` | Not equals | `{ "_class": { "$ne": "draft" } }` | | `$gt` | Greater than | `{ "_year": { "$gt": 1900 } }` | | `$gte` | Greater than or equal | `{ "_year": { "$gte": 1900 } }` | | `$lt` | Less than | `{ "_year": { "$lt": 2000 } }` | | `$lte` | Less than or equal | `{ "_year": { "$lte": 2000 } }` | | `$in` | In array | `{ "_class": { "$in": ["letter", "memo"] } }` | | `$nin` | Not in array | `{ "_class": { "$nin": ["draft"] } }` | | `$exists` | Property exists | `{ "_ocr_text": { "$exists": true } }` |  **Logical Operators:** | Operator | Description | Example | |----------|-------------|---------| | `$and` | All conditions must match | `{ "$and": [{ "_year": { "$gt": 1900 } }, { "_year": { "$lt": 2000 } }] }` | | `$or` | Any condition must match | `{ "$or": [{ "_class": "letter" }, { "_class": "memo" }] }` |  **Built-in Fields (always available):** - `type` - Entity type - `created_at` - ISO timestamp string - `updated_at` - ISO timestamp string  **Example - Find letters from 1800-1900:** ```json {   "$and": [     { "type": { "$eq": "letter" } },     { "_year": { "$gte": 1800 } },     { "_year": { "$lte": 1900 } }   ] } ```')
    .option('--collection_limit <number>', 'Number of collections to search')
    .option('--per_collection_limit <number>', 'Max results per collection')
    .option('--expand <string>', 'Entity expansion mode. Default: "preview" for lightweight previews, "full" for complete manifests, "none" for no expansion.')
    .option('--json', 'Output as JSON')
    .action(async (options: Record<string, string | boolean | undefined>) => {
      try {
        await requireAuth();
        const client = await getClient();

        let body: Record<string, unknown> = {};

        // Parse --data if provided
        if (options.data) {
          try {
            body = JSON.parse(String(options.data));
          } catch {
            throw new Error('Invalid JSON in --data');
          }
        }

        // Override with individual field options
        if (options['query']) body['query'] = String(options['query']);
        if (options['limit']) body['limit'] = Number(options['limit']);
        if (options['types']) {
          try { body['types'] = JSON.parse(String(options['types'])); } catch { /* ignore */ }
        }
        if (options['filter']) {
          try { body['filter'] = JSON.parse(String(options['filter'])); } catch { /* ignore */ }
        }
        if (options['collection_limit']) body['collection_limit'] = Number(options['collection_limit']);
        if (options['per_collection_limit']) body['per_collection_limit'] = Number(options['per_collection_limit']);
        if (options['expand']) body['expand'] = String(options['expand']);

        const { data, error } = await client.api.POST('/search/discover' as const, {
          body: body as any,
        });

        if (error) {
          const errObj = error as { error?: unknown; message?: string };
          const errMsg = errObj.error ?? errObj.message ?? error;
          throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
        }

        output.result(data, !!options.json);
      } catch (err) {
        output.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
      }
    });

}