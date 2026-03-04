"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GithubCommand = void 0;
const Command_1 = require("./Command");
const ApiClient_1 = require("../api/ApiClient");
const chalk_1 = __importDefault(require("chalk"));
class GithubCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'github <username>';
        this.description = 'Get GitHub user info';
    }
    async execute(username) {
        try {
            const user = await ApiClient_1.ApiClient.getGithubUser(username);
            console.log(chalk_1.default.white(`--- GitHub User: ${user.login} ---`));
            console.log(`Name: ${user.name || 'N/A'}`);
            console.log(`Public Repos: ${user.public_repos}`);
            console.log(`Followers: ${user.followers}`);
            console.log(`Bio: ${user.bio || 'No bio'}`);
        }
        catch (error) {
            console.error(chalk_1.default.red(`Error: Could not find GitHub user "${username}"`));
        }
    }
}
exports.GithubCommand = GithubCommand;
//# sourceMappingURL=GithubCommand.js.map