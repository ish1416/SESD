"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SysInfoCommand = void 0;
const Command_1 = require("./Command");
const os_1 = __importDefault(require("os"));
const chalk_1 = __importDefault(require("chalk"));
class SysInfoCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'sysinfo';
        this.description = 'Display system information';
    }
    async execute(options) {
        console.log(chalk_1.default.magenta('--- System Information ---'));
        console.log(`Platform: ${os_1.default.platform()}`);
        if (!options.simple) {
            console.log(`Architecture: ${os_1.default.arch()}`);
            console.log(`Free Memory: ${(os_1.default.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`Total Memory: ${(os_1.default.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`Uptime: ${(os_1.default.uptime() / 3600).toFixed(2)} hours`);
        }
    }
}
exports.SysInfoCommand = SysInfoCommand;
//# sourceMappingURL=SysInfoCommand.js.map