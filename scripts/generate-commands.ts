/**
 * CLI Command Generator
 *
 * Reads the OpenAPI spec from @arke-institute/sdk and generates
 * Commander.js commands for each API endpoint.
 */

import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Import spec from the published SDK package
import spec from '@arke-institute/sdk/spec' with { type: 'json' };

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, '..', 'src', 'generated');

interface OpenAPISpec {
  paths: Record<string, Record<string, OpenAPIOperation>>;
  tags?: Array<{ name: string; description: string }>;
  components?: {
    schemas?: Record<string, OpenAPISchema>;
  };
}

interface OpenAPIOperation {
  tags?: string[];
  summary?: string;
  description?: string;
  operationId?: string;
  parameters?: OpenAPIParameter[];
  requestBody?: {
    content?: {
      'application/json'?: {
        schema?: OpenAPISchema;
      };
    };
  };
  responses?: Record<string, unknown>;
  security?: Array<Record<string, string[]>>;
  'x-arke-auth'?: 'required' | 'optional';
}

interface OpenAPIParameter {
  name: string;
  in: 'path' | 'query' | 'header';
  required?: boolean;
  description?: string;
  schema?: {
    type?: string;
    enum?: string[];
    default?: unknown;
    example?: unknown;
  };
}

interface OpenAPISchema {
  type?: string;
  properties?: Record<string, OpenAPISchema>;
  required?: string[];
  description?: string;
  example?: unknown;
  $ref?: string;
}

interface GeneratedCommand {
  group: string;
  action: string;
  method: string;
  path: string;
  summary: string;
  description: string;
  requiresAuth: boolean;
  pathParams: Array<{ name: string; description: string }>;
  queryParams: Array<{
    name: string;
    description: string;
    required: boolean;
    type: string;
    enumValues?: string[];
  }>;
  hasRequestBody: boolean;
  requestBodyFields: Array<{
    name: string;
    description: string;
    required: boolean;
    type: string;
  }>;
}

/**
 * Convert operationId or path to CLI command parts
 * e.g., "listCollections" -> { group: "collections", action: "list" }
 * e.g., "/collections/{id}" GET -> { group: "collections", action: "get" }
 */
function parseCommandName(
  path: string,
  method: string,
  operationId?: string
): { group: string; action: string } {
  // Use operationId if available
  if (operationId) {
    // Common patterns: listCollections, getCollection, createCollection, updateCollection, deleteCollection
    const match = operationId.match(/^(list|get|create|update|delete|add|remove|invoke|download|reupload)(.+)$/i);
    if (match) {
      const action = match[1].toLowerCase();
      let group = match[2].toLowerCase();
      // Pluralize for list operations
      if (action === 'list' && !group.endsWith('s')) {
        group = group + 's';
      }
      // Singularize for single-item operations
      if (action !== 'list' && group.endsWith('s') && !group.endsWith('ss')) {
        group = group.slice(0, -1);
      }
      return { group, action };
    }
  }

  // Fallback: derive from path and method
  const allSegments = path.split('/').filter(s => s);
  const segments = allSegments.filter(s => !s.startsWith('{'));
  const group = segments[0] || 'api';
  const lastSegmentIsParam = allSegments.length > 0 && allSegments[allSegments.length - 1].startsWith('{');

  // Map HTTP method to action — distinguish list vs get for GET requests
  const getAction = lastSegmentIsParam ? 'get' : (segments.length > 1 ? 'list' : 'list');
  const methodActions: Record<string, string> = {
    get: getAction,
    post: 'create',
    put: 'update',
    patch: 'update',
    delete: 'delete',
  };

  const action = methodActions[method] || method;

  // Check for nested resources
  if (segments.length > 1) {
    let nested = segments.slice(1).join('-');
    // Singularize for single-item operations (get, update, delete with path param)
    if (lastSegmentIsParam && nested.endsWith('s') && !nested.endsWith('ss')) {
      nested = nested.slice(0, -1);
    }
    return { group, action: `${action}-${nested}` };
  }

  return { group, action };
}

/**
 * Resolve $ref to schema
 */
function resolveRef(ref: string, spec: OpenAPISpec): OpenAPISchema | undefined {
  // e.g., "#/components/schemas/CreateCollectionRequest"
  const parts = ref.replace('#/', '').split('/');
  let result: unknown = spec;
  for (const part of parts) {
    result = (result as Record<string, unknown>)?.[part];
  }
  return result as OpenAPISchema | undefined;
}

/**
 * Extract request body fields from schema
 */
function extractRequestBodyFields(
  operation: OpenAPIOperation,
  spec: OpenAPISpec
): GeneratedCommand['requestBodyFields'] {
  const jsonContent = operation.requestBody?.content?.['application/json'];
  if (!jsonContent?.schema) return [];

  let schema = jsonContent.schema;

  // Resolve $ref if present
  if (schema.$ref) {
    const resolved = resolveRef(schema.$ref, spec);
    if (!resolved) return [];
    schema = resolved;
  }

  const fields: GeneratedCommand['requestBodyFields'] = [];
  const required = new Set(schema.required || []);

  for (const [name, prop] of Object.entries(schema.properties || {})) {
    fields.push({
      name,
      description: prop.description || '',
      required: required.has(name),
      type: prop.type || 'string',
    });
  }

  return fields;
}

/**
 * Generate kebab-case from camelCase
 */
function toKebabCase(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Parse all operations from spec
 */
function parseOperations(spec: OpenAPISpec): GeneratedCommand[] {
  const commands: GeneratedCommand[] = [];

  for (const [path, methods] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(methods)) {
      if (method === 'parameters') continue; // Skip path-level parameters

      const op = operation as OpenAPIOperation;
      const { group, action } = parseCommandName(path, method, op.operationId);

      const pathParams: GeneratedCommand['pathParams'] = [];
      const queryParams: GeneratedCommand['queryParams'] = [];

      for (const param of op.parameters || []) {
        if (param.in === 'path') {
          pathParams.push({
            name: param.name,
            description: param.description || '',
          });
        } else if (param.in === 'query') {
          queryParams.push({
            name: param.name,
            description: param.description || '',
            required: param.required || false,
            type: param.schema?.type || 'string',
            enumValues: param.schema?.enum,
          });
        }
      }

      commands.push({
        group,
        action,
        method: method.toUpperCase(),
        path,
        summary: op.summary || '',
        description: op.description || op.summary || '',
        requiresAuth: op['x-arke-auth'] === 'required' || !!op.security?.length,
        pathParams,
        queryParams,
        hasRequestBody: !!op.requestBody,
        requestBodyFields: extractRequestBodyFields(op, spec),
      });
    }
  }

  return commands;
}

/**
 * Group commands by their group name
 */
function groupCommands(commands: GeneratedCommand[]): Map<string, GeneratedCommand[]> {
  const groups = new Map<string, GeneratedCommand[]>();
  for (const cmd of commands) {
    const existing = groups.get(cmd.group) || [];
    existing.push(cmd);
    groups.set(cmd.group, existing);
  }
  return groups;
}

/**
 * Generate TypeScript code for a command group
 */
function generateGroupCode(groupName: string, commands: GeneratedCommand[]): string {
  const lines: string[] = [];

  lines.push(`// AUTO-GENERATED - DO NOT EDIT`);
  lines.push(`// Generated from OpenAPI spec by scripts/generate-commands.ts`);
  lines.push(``);
  lines.push(`import { Command } from 'commander';`);
  lines.push(`import { getClient, requireAuth } from '../lib/client.js';`);
  lines.push(`import { output } from '../lib/output.js';`);
  lines.push(``);
  lines.push(`export function register${capitalize(groupName)}Commands(program: Command): void {`);
  lines.push(`  const group = program`);
  lines.push(`    .command('${groupName}')`);
  lines.push(`    .description('${capitalize(groupName)} operations');`);
  lines.push(``);

  for (const cmd of commands) {
    lines.push(generateCommandCode(cmd));
  }

  lines.push(`}`);

  return lines.join('\n');
}

/**
 * Generate code for a single command
 */
function generateCommandCode(cmd: GeneratedCommand): string {
  const lines: string[] = [];
  const indent = '  ';

  // Build command signature
  const pathArguments = cmd.pathParams.map(p => `<${p.name}>`).join(' ');
  const cmdSignature = pathArguments ? `${cmd.action} ${pathArguments}` : cmd.action;

  lines.push(`${indent}group`);
  lines.push(`${indent}  .command('${cmdSignature}')`);
  lines.push(`${indent}  .description('${escapeString(cmd.summary || cmd.description)}')`);

  // Add query param options
  for (const param of cmd.queryParams) {
    const flag = `--${toKebabCase(param.name)} <${param.type}>`;
    const desc = escapeString(param.description);
    if (param.enumValues) {
      lines.push(`${indent}  .option('${flag}', '${desc} (${param.enumValues.join('|')})')`);
    } else {
      lines.push(`${indent}  .option('${flag}', '${desc}')`);
    }
  }

  // Add request body options
  if (cmd.hasRequestBody) {
    // Add --data option for full JSON body
    lines.push(`${indent}  .option('--data <json>', 'Request body as JSON')`);

    // Add individual field options for common fields
    for (const field of cmd.requestBodyFields.slice(0, 10)) { // Limit to avoid too many options
      const flag = `--${toKebabCase(field.name)} <${field.type}>`;
      const desc = escapeString(field.description);
      const reqMarker = field.required ? ' (required)' : '';
      lines.push(`${indent}  .option('${flag}', '${desc}${reqMarker}')`);
    }
  }

  // Add common options
  lines.push(`${indent}  .option('--json', 'Output as JSON')`);

  // Add action handler
  lines.push(`${indent}  .action(async (${generateActionParams(cmd)}) => {`);
  lines.push(`${indent}    try {`);

  // Auth check
  if (cmd.requiresAuth) {
    lines.push(`${indent}      await requireAuth();`);
  }

  lines.push(`${indent}      const client = await getClient();`);
  lines.push(``);

  // Build params
  lines.push(generateParamsCode(cmd, indent + '      '));

  // Make API call - cast query and body to any since CLI input is validated at runtime by the API
  lines.push(`${indent}      const { data, error } = await client.api.${cmd.method}('${cmd.path}' as const, {`);
  if (cmd.pathParams.length > 0 && cmd.queryParams.length > 0) {
    lines.push(`${indent}        params: { path: { ${cmd.pathParams.map(p => p.name).join(', ')} }, query: query as any },`);
  } else if (cmd.pathParams.length > 0) {
    lines.push(`${indent}        params: { path: { ${cmd.pathParams.map(p => p.name).join(', ')} } },`);
  } else if (cmd.queryParams.length > 0) {
    lines.push(`${indent}        params: { query: query as any },`);
  }
  if (cmd.hasRequestBody) {
    lines.push(`${indent}        body: body as any,`);
  }
  lines.push(`${indent}      });`);
  lines.push(``);
  lines.push(`${indent}      if (error) {`);
  lines.push(`${indent}        const errObj = error as { error?: unknown; message?: string };`);
  lines.push(`${indent}        const errMsg = errObj.error ?? errObj.message ?? error;`);
  lines.push(`${indent}        throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));`);
  lines.push(`${indent}      }`);
  lines.push(``);
  lines.push(`${indent}      output.result(data, !!options.json);`);
  lines.push(`${indent}    } catch (err) {`);
  lines.push(`${indent}      output.error(err instanceof Error ? err.message : String(err));`);
  lines.push(`${indent}      process.exit(1);`);
  lines.push(`${indent}    }`);
  lines.push(`${indent}  });`);
  lines.push(``);

  return lines.join('\n');
}

/**
 * Generate action handler parameters
 */
function generateActionParams(cmd: GeneratedCommand): string {
  const params = cmd.pathParams.map(p => p.name);
  params.push('options: Record<string, string | boolean | undefined>');
  return params.join(', ');
}

/**
 * Generate query params and body building code
 */
function generateParamsCode(cmd: GeneratedCommand, indent: string): string {
  const lines: string[] = [];

  // Build query params (only if there are query params for this endpoint)
  if (cmd.queryParams.length > 0) {
    lines.push(`${indent}const query: Record<string, string | undefined> = {};`);
    for (const param of cmd.queryParams) {
      const optName = toCamelCase(toKebabCase(param.name));
      lines.push(`${indent}if (options['${optName}']) query['${param.name}'] = String(options['${optName}']);`);
    }
    lines.push(``);
  }

  // Build request body
  if (cmd.hasRequestBody) {
    lines.push(`${indent}let body: Record<string, unknown> = {};`);
    lines.push(``);
    lines.push(`${indent}// Parse --data if provided`);
    lines.push(`${indent}if (options.data) {`);
    lines.push(`${indent}  try {`);
    lines.push(`${indent}    body = JSON.parse(String(options.data));`);
    lines.push(`${indent}  } catch {`);
    lines.push(`${indent}    throw new Error('Invalid JSON in --data');`);
    lines.push(`${indent}  }`);
    lines.push(`${indent}}`);
    lines.push(``);
    lines.push(`${indent}// Override with individual field options`);
    for (const field of cmd.requestBodyFields) {
      const optName = toCamelCase(toKebabCase(field.name));
      if (field.type === 'object' || field.type === 'array') {
        lines.push(`${indent}if (options['${optName}']) {`);
        lines.push(`${indent}  try { body['${field.name}'] = JSON.parse(String(options['${optName}'])); } catch { /* ignore */ }`);
        lines.push(`${indent}}`);
      } else if (field.type === 'boolean') {
        lines.push(`${indent}if (options['${optName}'] !== undefined) body['${field.name}'] = options['${optName}'] === 'true' || options['${optName}'] === true;`);
      } else if (field.type === 'integer' || field.type === 'number') {
        lines.push(`${indent}if (options['${optName}']) body['${field.name}'] = Number(options['${optName}']);`);
      } else {
        lines.push(`${indent}if (options['${optName}']) body['${field.name}'] = String(options['${optName}']);`);
      }
    }
    lines.push(``);
  }

  return lines.join('\n');
}

/**
 * Generate the main index file that registers all command groups
 */
function generateIndexCode(groups: Map<string, GeneratedCommand[]>): string {
  const lines: string[] = [];

  lines.push(`// AUTO-GENERATED - DO NOT EDIT`);
  lines.push(`// Generated from OpenAPI spec by scripts/generate-commands.ts`);
  lines.push(``);
  lines.push(`import { Command } from 'commander';`);
  lines.push(``);

  for (const groupName of groups.keys()) {
    lines.push(`import { register${capitalize(groupName)}Commands } from './${groupName}.js';`);
  }

  lines.push(``);
  lines.push(`/**`);
  lines.push(` * Register all auto-generated API commands`);
  lines.push(` * @param program - Commander program instance`);
  lines.push(` * @param options - Options for registration`);
  lines.push(` */`);
  lines.push(`export function registerApiCommands(`);
  lines.push(`  program: Command,`);
  lines.push(`  options: { skipExisting?: boolean } = {}`);
  lines.push(`): void {`);
  lines.push(`  const existingCommands = new Set(`);
  lines.push(`    program.commands.map(c => c.name())`);
  lines.push(`  );`);
  lines.push(``);

  for (const groupName of groups.keys()) {
    lines.push(`  if (!options.skipExisting || !existingCommands.has('${groupName}')) {`);
    lines.push(`    register${capitalize(groupName)}Commands(program);`);
    lines.push(`  }`);
  }

  lines.push(`}`);
  lines.push(``);

  // Export individual registrars
  lines.push(`// Re-export individual group registrars`);
  for (const groupName of groups.keys()) {
    lines.push(`export { register${capitalize(groupName)}Commands } from './${groupName}.js';`);
  }

  return lines.join('\n');
}

// Helpers
function capitalize(str: string): string {
  return str.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
}

function escapeString(str: string): string {
  return str.replace(/'/g, "\\'").replace(/\n/g, ' ').trim();
}

function toCamelCase(str: string): string {
  return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

// Main
function main() {
  console.log('Generating CLI commands from OpenAPI spec...');

  const commands = parseOperations(spec as OpenAPISpec);
  console.log(`Found ${commands.length} operations`);

  const groups = groupCommands(commands);
  console.log(`Grouped into ${groups.size} command groups: ${[...groups.keys()].join(', ')}`);

  // Ensure output directory exists
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Generate each group file
  for (const [groupName, cmds] of groups) {
    const code = generateGroupCode(groupName, cmds);
    const filePath = join(OUTPUT_DIR, `${groupName}.ts`);
    writeFileSync(filePath, code);
    console.log(`  Generated ${filePath}`);
  }

  // Generate index file
  const indexCode = generateIndexCode(groups);
  const indexPath = join(OUTPUT_DIR, 'index.ts');
  writeFileSync(indexPath, indexCode);
  console.log(`  Generated ${indexPath}`);

  console.log('Done!');
}

main();
