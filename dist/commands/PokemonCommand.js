"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonCommand = void 0;
const Command_1 = require("./Command");
const ApiClient_1 = require("../api/ApiClient");
const chalk_1 = __importDefault(require("chalk"));
class PokemonCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'pokemon <name>';
        this.description = 'Get info about a Pokémon';
    }
    async execute(name) {
        try {
            const pokemon = await ApiClient_1.ApiClient.getPokemon(name);
            console.log(chalk_1.default.blue(`--- ${pokemon.name.toUpperCase()} ---`));
            console.log(`Height: ${pokemon.height}`);
            console.log(`Weight: ${pokemon.weight}`);
            console.log(`Abilities: ${pokemon.abilities.map((a) => a.ability.name).join(', ')}`);
        }
        catch (error) {
            console.error(chalk_1.default.red(`Error: Could not find Pokémon "${name}"`));
        }
    }
}
exports.PokemonCommand = PokemonCommand;
//# sourceMappingURL=PokemonCommand.js.map