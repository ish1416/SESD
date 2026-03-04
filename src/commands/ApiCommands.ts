import { ApiClient } from '../api/ApiClient';
import chalk from 'chalk';

export class ApiCommands {
  async quote() {
    try {
      const quote = await ApiClient.getQuote();
      console.log(chalk.yellow(`\n"${quote.q}"`));
      console.log(chalk.italic(`- ${quote.a}\n`));
    } catch (error) {
      console.error(chalk.red('Error: Failed to fetch quote.'));
    }
  }

  async pokemon(name: string) {
    try {
      const pokemon = await ApiClient.getPokemon(name);
      console.log(chalk.blue(`--- ${pokemon.name.toUpperCase()} ---`));
      console.log(`Height: ${pokemon.height}`);
      console.log(`Abilities: ${pokemon.abilities.map((a: any) => a.ability.name).join(', ')}`);
    } catch (error) {
      console.error(chalk.red(`Error: Could not find Pokémon "${name}"`));
    }
  }

  async joke() {
    try {
      const joke = await ApiClient.getJoke();
      console.log(chalk.green(`\nSetup: ${joke.setup}`));
      console.log(chalk.bold(`Punchline: ${joke.punchline}\n`));
    } catch (error) {
      console.error(chalk.red('Error: Failed to fetch joke.'));
    }
  }

  async github(username: string) {
    try {
      const user = await ApiClient.getGithubUser(username);
      console.log(chalk.white(`--- GitHub User: ${user.login} ---`));
      console.log(`Name: ${user.name || 'N/A'}`);
      console.log(`Public Repos: ${user.public_repos}`);
      console.log(`Followers: ${user.followers}`);
    } catch (error) {
      console.error(chalk.red(`Error: Could not find GitHub user "${username}"`));
    }
  }
}
