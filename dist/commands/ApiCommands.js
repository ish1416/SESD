"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiCommands = void 0;
const ApiClient_1 = require("../api/ApiClient");
const chalk_1 = __importDefault(require("chalk"));
class ApiCommands {
    async quote() {
        try {
            const quote = await ApiClient_1.ApiClient.getQuote();
            console.log(chalk_1.default.yellow(`\n"${quote.q}"`));
            console.log(chalk_1.default.italic(`- ${quote.a}\n`));
        }
        catch (error) {
            console.error(chalk_1.default.red('Error: Failed to fetch quote.'));
        }
    }
    async pokemon(name) {
        try {
            const pokemon = await ApiClient_1.ApiClient.getPokemon(name);
            console.log(chalk_1.default.blue(`--- ${pokemon.name.toUpperCase()} ---`));
            console.log(`Height: ${pokemon.height}`);
            console.log(`Abilities: ${pokemon.abilities.map((a) => a.ability.name).join(', ')}`);
        }
        catch (error) {
            console.error(chalk_1.default.red(`Error: Could not find Pokémon "${name}"`));
        }
    }
    async joke() {
        try {
            const joke = await ApiClient_1.ApiClient.getJoke();
            console.log(chalk_1.default.green(`\nSetup: ${joke.setup}`));
            console.log(chalk_1.default.bold(`Punchline: ${joke.punchline}\n`));
        }
        catch (error) {
            console.error(chalk_1.default.red('Error: Failed to fetch joke.'));
        }
    }
    async github(username) {
        try {
            const user = await ApiClient_1.ApiClient.getGithubUser(username);
            console.log(chalk_1.default.white(`--- GitHub User: ${user.login} ---`));
            console.log(`Name: ${user.name || 'N/A'}`);
            console.log(`Public Repos: ${user.public_repos}`);
            console.log(`Followers: ${user.followers}`);
        }
        catch (error) {
            console.error(chalk_1.default.red(`Error: Could not find GitHub user "${username}"`));
        }
    }
}
exports.ApiCommands = ApiCommands;
//# sourceMappingURL=ApiCommands.js.map