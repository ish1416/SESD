"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GreetCommand = void 0;
const Command_1 = require("./Command");
const chalk_1 = __importDefault(require("chalk"));
class GreetCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'greet <name>';
        this.description = 'Greet a user with their name';
    }
    async execute(name, options) {
        let message = `Hello, ${name}!`;
        if (options.shout) {
            message = message.toUpperCase();
        }
        console.log(chalk_1.default.green(message));
    }
}
exports.GreetCommand = GreetCommand;
//# sourceMappingURL=GreetCommand.js.map