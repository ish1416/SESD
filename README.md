# MyCLI - SESD Workshop CLI Tool

A powerful, fully functional CLI tool built with **Node.js**, **TypeScript**, and **Object-Oriented Programming (OOP)** principles.

## 🚀 Features
- **11 Custom Commands** (Math, System, APIs)
- **3+ API Integrations** (GitHub, Pokémon, Quotes, Jokes)
- **Advanced Features**: Flags/Options, Colored Output, Validation, Help descriptions, and Versioning.
- **OOP Architecture**: Built using abstract classes and modular command patterns.

## 🛠 Setup Instructions
1. **Prerequisites**: Ensure you have Node.js (v20+ recommended) and npm installed.
2. **Clone/Download** the project.
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Build the Project**:
   ```bash
   npm run build
   ```
5. **Link Globally** (Optional but recommended to use `mycli` command):
   ```bash
   npm link
   ```

## 📖 Available Commands

### 👤 General
- `mycli greet <name> [--shout]` - Greets the user. Use `--shout` for uppercase.
- `mycli help [command]` - Shows help for all commands or a specific one.
- `mycli -V, --version` - Shows current version.

### 💻 System
- `mycli sysinfo [--simple]` - Displays system platform, memory, and uptime.
- `mycli fileinfo <path>` - Shows size and metadata for a specific file/directory.

### ➕ Math
- `mycli add <n1> <n2>` - Addition.
- `mycli sub <n1> <n2>` - Subtraction.
- `mycli mul <n1> <n2>` - Multiplication.
- `mycli div <n1> <n2>` - Division (with zero-check).

### 🌐 API Integrations
- `mycli quote` - Fetches a random motivational quote from **ZenQuotes API**.
- `mycli pokemon <name>` - Fetches stats for a specific Pokémon from **PokeAPI**.
- `mycli joke` - Fetches a random joke from **Official Joke API**.
- `mycli github <username>` - Fetches user stats (repos, followers, bio) from **GitHub API**.

## 🏗 Project Structure
- `src/cli.ts`: Main entry point and explicit command registration.
- `src/commands/`: Grouped command logic (Math, System, API).
- `src/api/`: API client for external integrations.

## 📝 Submission Info
- **Developer**: Ishita Singh
- **Workshop**: SESD 
