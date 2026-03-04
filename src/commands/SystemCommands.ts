import chalk from 'chalk';
import * as fs from 'fs';
import path from 'path';
import os from 'os';

export class SystemCommands {
  greet(name: string, options: { shout?: boolean }) {
    let message = `Hello, ${name}!`;
    if (options.shout) {
      message = message.toUpperCase();
    }
    console.log(chalk.green(message));
  }

  fileinfo(filePath: string) {
    try {
      const stats = fs.statSync(filePath);
      console.log(chalk.blue(`File Info for: ${path.basename(filePath)}`));
      console.log(`Size: ${stats.size} bytes`);
      console.log(`Created: ${stats.birthtime}`);
    } catch (error) {
      console.error(chalk.red(`Error: Could not read file info for ${filePath}`));
    }
  }

  sysinfo(options: { simple?: boolean }) {
    console.log(chalk.magenta('--- System Information ---'));
    console.log(`Platform: ${os.platform()}`);
    if (!options.simple) {
      console.log(`Architecture: ${os.arch()}`);
      console.log(`Free Memory: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
    }
  }
}
