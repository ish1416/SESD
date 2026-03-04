#!/usr/bin/env node
import { Command } from 'commander';
import { MathCommands } from './commands/MathCommands';
import { SystemCommands } from './commands/SystemCommands';
import { ApiCommands } from './commands/ApiCommands';

const program = new Command();
const math = new MathCommands();
const sys = new SystemCommands();
const api = new ApiCommands();

program
  .name('mycli')
  .description('A powerful CLI tool for the SESD Workshop')
  .version('1.0.0');

// Register Math Commands
program.command('add <n1> <n2>').description('Add two numbers').action((n1, n2) => math.add(n1, n2));
program.command('sub <n1> <n2>').description('Subtract two numbers').action((n1, n2) => math.sub(n1, n2));
program.command('mul <n1> <n2>').description('Multiply two numbers').action((n1, n2) => math.mul(n1, n2));
program.command('div <n1> <n2>').description('Divide two numbers').action((n1, n2) => math.div(n1, n2));

// Register System Commands
program.command('greet <name>')
  .description('Greet a user')
  .option('--shout', 'Shout the greeting')
  .action((name, options) => sys.greet(name, options));

program.command('fileinfo <path>')
  .description('Get file information')
  .action((path) => sys.fileinfo(path));

program.command('sysinfo')
  .description('Get system information')
  .option('--simple', 'Show only platform')
  .action((options) => sys.sysinfo(options));

// Register API Commands
program.command('quote').description('Get a random quote').action(() => api.quote());
program.command('pokemon <name>').description('Get pokemon info').action((name) => api.pokemon(name));
program.command('joke').description('Get a random joke').action(() => api.joke());
program.command('github <username>').description('Get github user info').action((username) => api.github(username));

program.parse(process.argv);
