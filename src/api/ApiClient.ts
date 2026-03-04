import axios from 'axios';

export class ApiClient {
  static async getQuote() {
    const response = await axios.get('https://zenquotes.io/api/random');
    return response.data[0];
  }

  static async getPokemon(name: string) {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    return response.data;
  }

  static async getJoke() {
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
    return response.data;
  }

  static async getGithubUser(username: string) {
    const response = await axios.get(`https://api.github.com/users/${username}`);
    return response.data;
  }
}
