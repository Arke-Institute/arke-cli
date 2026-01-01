import chalk from 'chalk';
import * as readline from 'readline';

export const output = {
  success(message: string) {
    console.log(chalk.green('✓'), message);
  },

  error(message: string) {
    console.error(chalk.red('✗'), message);
  },

  warn(message: string) {
    console.log(chalk.yellow('⚠'), message);
  },

  info(message: string) {
    console.log(chalk.blue('ℹ'), message);
  },

  dim(message: string) {
    console.log(chalk.dim(message));
  },

  json(data: unknown) {
    console.log(JSON.stringify(data, null, 2));
  },

  field(label: string, value: string | number | boolean | null | undefined) {
    console.log(`${chalk.bold(label)}: ${value ?? chalk.dim('(none)')}`);
  },

  header(text: string) {
    console.log();
    console.log(chalk.bold.underline(text));
    console.log();
  },

  table(headers: string[], rows: (string | number | null | undefined)[][]) {
    if (rows.length === 0) {
      output.dim('No results');
      return;
    }

    // Calculate column widths
    const widths = headers.map((h, i) => {
      const maxData = Math.max(...rows.map(r => String(r[i] ?? '').length));
      return Math.max(h.length, maxData);
    });

    // Print header
    const headerLine = headers.map((h, i) => h.padEnd(widths[i])).join('  ');
    console.log(chalk.bold(headerLine));
    console.log(chalk.dim('-'.repeat(headerLine.length)));

    // Print rows
    for (const row of rows) {
      const line = row.map((cell, i) => String(cell ?? '').padEnd(widths[i])).join('  ');
      console.log(line);
    }
  },

  /**
   * Output result in JSON or formatted mode
   */
  result<T>(
    data: T,
    jsonMode: boolean,
    formatter?: (data: T) => void
  ) {
    if (jsonMode) {
      output.json(data);
    } else if (formatter) {
      formatter(data);
    } else {
      output.json(data);
    }
  },

  /**
   * Prompt for yes/no confirmation
   */
  async confirm(message: string): Promise<boolean> {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    return new Promise((resolve) => {
      rl.question(`${message} ${chalk.dim('(y/N)')} `, (answer) => {
        rl.close();
        resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
      });
    });
  },
};
