"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MulCommand = void 0;
const Command_1 = require("./Command");
const chalk_1 = __importDefault(require("chalk"));
class MulCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'mul <n1> <n2>';
        this.description = 'Multiply two numbers';
    }
    async execute(n1, n2) {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error(chalk_1.default.red('Error: Please provide valid numbers.'));
            return;
        }
        console.log(chalk_1.default.cyan(`Result: ${num1 * num2}`));
    }
}
exports.MulCommand = MulCommand;
//# sourceMappingURL=MulCommand.js.map