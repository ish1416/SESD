"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuoteCommand = void 0;
const Command_1 = require("./Command");
const ApiClient_1 = require("../api/ApiClient");
const chalk_1 = __importDefault(require("chalk"));
class QuoteCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'quote';
        this.description = 'Get a random motivational quote';
    }
    async execute() {
        try {
            const quote = await ApiClient_1.ApiClient.getQuote();
            console.log(chalk_1.default.yellow(`\n"${quote.q}"`));
            console.log(chalk_1.default.italic(`- ${quote.a}\n`));
        }
        catch (error) {
            console.error(chalk_1.default.red('Error: Failed to fetch quote.'));
        }
    }
}
exports.QuoteCommand = QuoteCommand;
//# sourceMappingURL=QuoteCommand.js.map