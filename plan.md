# Plan: Enterprise-Grade `ms-agent-transformer` Extension

This document outlines the phased development plan for creating a reliable, maintainable, and user-friendly Gemini CLI extension to transform Microsoft Agent definitions into Gemini CLI Skills.

We will be following the **Hybrid (Skill + Tool)** approach.

---

### **Phase 1: Project Scaffolding & Enterprise-Grade Setup**

**Goal:** Establish a robust project structure with modern development tools.

- [ ] **1.1:** Create the complete project directory structure (`src`, `skills`, `tests`).
- [ ] **1.2:** Initialize `package.json` with project details and scripts.
- [ ] **1.3:** Install runtime and development dependencies (`@modelcontextprotocol/sdk`, `typescript`, `esbuild`, `vitest`, `eslint`, `prettier`).
- [ ] **1.4:** Create and configure `tsconfig.json` for strict TypeScript compilation.
- [ ] **1.5:** Create and configure `.eslintrc.json` and `.prettierrc.json` for code quality.
- [ ] **1.6:** Create the `gemini-extension.json` manifest file.
- [ ] **1.7:** Create a standard `.gitignore` file.

---

### **Phase 2: Core Tool Implementation (The "Transformer")**

**Goal:** Build the reliable code that performs the agent transformation.

- [ ] **2.1:** Define and register a new tool, `transformMicrosoftAgent`, in `src/index.ts`.
- [ ] **2.2:** Implement the tool's logic:
    - [ ] It will accept one argument: `sourceFilePath` (the path to the MS Agent file).
    - [ ] It will read the content of the source file.
    - [ ] It will parse the Markdown to extract the persona and instructions.
    - [ ] It will construct a new `SKILL.md` content string using the parsed data.
    - [ ] It will determine a destination file path and write the new `SKILL.md` file to disk.
- [ ] **2.3:** The tool should return the path of the newly created file upon success.

---

### **Phase 3: Unit Testing**

**Goal:** Verify the transformer's logic and ensure it is reliable.

- [ ] **3.1:** Create a sample `tests/fixtures/sample-agent.md` file to use as test input.
- [ ] **3.2:** Write a unit test in `tests/transformer.test.ts` that:
    - [ ] Calls the `transformMicrosoftAgent` tool/function with the fixture file.
    - [ ] Verifies that the output file is created.
    - [ ] Asserts that the content of the output file is correctly formatted and matches the expected Gemini Skill structure.
- [ ] **3.3:** Add edge case tests (e.g., handling files with missing sections).

---

### **Phase 4: Skill & Context Definition (The "User Interface")**

**Goal:** Create the user-facing skill that makes the tool easy to use.

- [ ] **4.1:** Create the `skills/ms-agent-transformer/SKILL.md` file.
- [ ] **4.2:** Define the skill's instructions:
    - It should activate when a user wants to transform a Microsoft Agent.
    - It should ask the user for the file path of the agent definition.
    - It will then call the `transformMicrosoftAgent` tool with that path.
    - Finally, it will confirm success to the user, providing the path to the new skill file.
- [ ] **4.3:** Create a root `GEMINI.md` context file that provides a high-level overview of the extension's purpose.
- [ ] **4.4:** Update `gemini-extension.json` to point to the `GEMINI.md` context file.

---

### **Phase 5: Build & Documentation**

**Goal:** Finalize the extension for distribution and document its usage.

- [ ] **5.1:** Add `build` and `dev` scripts to `package.json` using `esbuild` to compile `src/index.ts` into `dist/index.js`.
- [ ] **5.2:** Update `gemini-extension.json` to point the `mcpServers` path to the compiled `dist/index.js` file.
- [ ] **5.3:** Write a comprehensive `README.md` explaining the extension's purpose, installation, and usage. Include a section for developers on how to contribute.

---

### **Phase 6: Release & CI/CD**

**Goal:** Automate quality checks and prepare for official release.

- [ ] **6.1:** Create a GitHub Actions workflow file (`.github/workflows/ci.yml`).
- [ ] **6.2:** Configure the CI workflow to run on every push and pull request. It must:
    - Install dependencies.
    - Run the linter.
    - Run the test suite.
    - Run the build.
- [ ] **6.3:** Ensure the project is ready to be published to a public GitHub repository.
