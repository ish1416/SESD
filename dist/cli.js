#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const MathCommands_1 = require("./commands/MathCommands");
const SystemCommands_1 = require("./commands/SystemCommands");
const ApiCommands_1 = require("./commands/ApiCommands");
const program = new commander_1.Command();
const math = new MathCommands_1.MathCommands();
const sys = new SystemCommands_1.SystemCommands();
const api = new ApiCommands_1.ApiCommands();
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
//# sourceMappingURL=cli.js.map