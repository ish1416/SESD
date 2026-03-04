"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DivCommand = void 0;
const Command_1 = require("./Command");
const chalk_1 = __importDefault(require("chalk"));
class DivCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'div <n1> <n2>';
        this.description = 'Divide two numbers';
    }
    async execute(n1, n2) {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error(chalk_1.default.red('Error: Please provide valid numbers.'));
            return;
        }
        if (num2 === 0) {
            console.error(chalk_1.default.red('Error: Division by zero is not allowed.'));
            return;
        }
        console.log(chalk_1.default.cyan(`Result: ${num1 / num2}`));
    }
}
exports.DivCommand = DivCommand;
//# sourceMappingURL=DivCommand.js.map