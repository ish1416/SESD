"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JokeCommand = void 0;
const Command_1 = require("./Command");
const ApiClient_1 = require("../api/ApiClient");
const chalk_1 = __importDefault(require("chalk"));
class JokeCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'joke';
        this.description = 'Get a random joke';
    }
    async execute() {
        try {
            const joke = await ApiClient_1.ApiClient.getJoke();
            console.log(chalk_1.default.green(`\nSetup: ${joke.setup}`));
            console.log(chalk_1.default.bold(`Punchline: ${joke.punchline}\n`));
        }
        catch (error) {
            console.error(chalk_1.default.red('Error: Failed to fetch joke.'));
        }
    }
}
exports.JokeCommand = JokeCommand;
//# sourceMappingURL=JokeCommand.js.map