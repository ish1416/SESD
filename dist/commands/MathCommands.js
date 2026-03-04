"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MathCommands = void 0;
const chalk_1 = __importDefault(require("chalk"));
class MathCommands {
    add(n1, n2) {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error(chalk_1.default.red('Error: Please provide valid numbers.'));
            return;
        }
        console.log(chalk_1.default.cyan(`Result: ${num1 + num2}`));
    }
    sub(n1, n2) {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error(chalk_1.default.red('Error: Please provide valid numbers.'));
            return;
        }
        console.log(chalk_1.default.cyan(`Result: ${num1 - num2}`));
    }
    mul(n1, n2) {
        const num1 = parseFloat(n1);
        const num2 = parseFloat(n2);
        if (isNaN(num1) || isNaN(num2)) {
            console.error(chalk_1.default.red('Error: Please provide valid numbers.'));
            return;
        }
        console.log(chalk_1.default.cyan(`Result: ${num1 * num2}`));
    }
    div(n1, n2) {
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
exports.MathCommands = MathCommands;
//# sourceMappingURL=MathCommands.js.map