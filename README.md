# MS Agent Transformer - Gemini CLI Extension

An enterprise-grade Gemini CLI extension for transforming Microsoft Agent definitions (`@agent.md`) into fully functional Gemini CLI Skills (`SKILL.md`).

## Overview

This extension provides a seamless, reliable workflow for migrating agent definitions from the Microsoft ecosystem to Gemini CLI. It combines a robust code-driven transformer with a user-friendly skill interface.

## Features

- **Reliable Transformation**: Uses a dedicated, tested tool to parse MS Agent files and generate valid Gemini Skill files.
- **User-Friendly Skill**: A simple-to-use skill (`ms-agent-transformer`) guides the user through the process.
- **Enterprise-Grade Structure**: Built with TypeScript, includes unit tests, and follows best practices for maintainability and contribution.

## Installation

1.  Ensure you have the latest version of Gemini CLI.
2.  Install the extension from its GitHub repository (once published):
    ```bash
    gemini extensions install https://github.com/Fauxirius/msagent-GCA-transformer
    ```
3.  For local development, you can link the extension:
    ```bash
    git clone https://github.com/Fauxirius/msagent-GCA-transformer
    cd ms-agent-transformer
    npm install
    gemini extensions link .
    ```

## Usage

Once installed, you can activate the transformation skill in any Gemini CLI session.

1.  **Start the skill:**
    ```
    /skill ms-agent-transformer
    ```
2.  **Provide the file path:** The agent will ask you for the absolute path to your `@agent.md` file.
3.  **Done:** The tool will automatically create the new `SKILL.md` file within this extension's `skills/ms-agent-transformer/` directory and confirm the location of the new file.

## For Developers

### Project Structure
- `src/index.ts`: The core MCP server and tool logic for the transformer.
- `tests/`: Unit tests for the transformer tool.
- `skills/`: Contains the user-facing `SKILL.md` that orchestrates the tool.
- `dist/`: Compiled JavaScript output.

### Available Scripts
- `npm run build`: Compiles the TypeScript source to `dist/index.js`.
- `npm run dev`: Watches the source for changes and recompiles automatically.
- `npm run test`: Runs the `vitest` unit test suite.
- `npm run lint`: Lints the codebase for style and errors.
- `npm run lint:fix`: Automatically fixes linting issues.
