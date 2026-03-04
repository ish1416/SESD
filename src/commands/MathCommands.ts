import chalk from 'chalk';

export class MathCommands {
  add(n1: string, n2: string) {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    if (isNaN(num1) || isNaN(num2)) {
      console.error(chalk.red('Error: Please provide valid numbers.'));
      return;
    }
    console.log(chalk.cyan(`Result: ${num1 + num2}`));
  }

  sub(n1: string, n2: string) {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    if (isNaN(num1) || isNaN(num2)) {
      console.error(chalk.red('Error: Please provide valid numbers.'));
      return;
    }
    console.log(chalk.cyan(`Result: ${num1 - num2}`));
  }

  mul(n1: string, n2: string) {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    if (isNaN(num1) || isNaN(num2)) {
      console.error(chalk.red('Error: Please provide valid numbers.'));
      return;
    }
    console.log(chalk.cyan(`Result: ${num1 * num2}`));
  }

  div(n1: string, n2: string) {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    if (isNaN(num1) || isNaN(num2)) {
      console.error(chalk.red('Error: Please provide valid numbers.'));
      return;
    }
    if (num2 === 0) {
      console.error(chalk.red('Error: Division by zero is not allowed.'));
      return;
    }
    console.log(chalk.cyan(`Result: ${num1 / num2}`));
  }
}
