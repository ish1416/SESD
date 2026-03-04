"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiClient = void 0;
const axios_1 = __importDefault(require("axios"));
class ApiClient {
    static async getQuote() {
        const response = await axios_1.default.get('https://zenquotes.io/api/random');
        return response.data[0];
    }
    static async getPokemon(name) {
        const response = await axios_1.default.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
        return response.data;
    }
    static async getJoke() {
        const response = await axios_1.default.get('https://official-joke-api.appspot.com/random_joke');
        return response.data;
    }
    static async getGithubUser(username) {
        const response = await axios_1.default.get(`https://api.github.com/users/${username}`);
        return response.data;
    }
}
exports.ApiClient = ApiClient;
//# sourceMappingURL=ApiClient.js.map