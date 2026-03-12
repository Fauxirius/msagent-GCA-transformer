import { describe, it, expect, afterAll } from 'vitest'
import { promises as fs } from 'fs'
import path from 'path'
import { transformMicrosoftAgentTool } from '../src/index'

describe('MS Agent Transformer Tool', () => {
  const fixturePath = path.resolve(__dirname, 'fixtures/sample-agent.md');
  const outputPath = path.resolve(__dirname, '..', 'skills', 'ms-agent-transformer', 'SKILL.md');

  // Clean up the generated file after all tests are done
  afterAll(async () => {
    try {
      await fs.unlink(outputPath);
    } catch (error) {
      // Ignore errors if the file doesn't exist
    }
  });

  it('should correctly transform a sample agent file into a SKILL.md file', async () => {
    // Set the environment to test
    process.env.NODE_ENV = 'test';

    // Execute the tool's handler function directly
    const handler = transformMicrosoftAgentTool.handler;
    await handler({ sourceFilePath: fixturePath });

    // Read the output file
    const generatedContent = await fs.readFile(outputPath, 'utf-8');

    // Define the expected content
    const expectedContent = `
# Sample Agent
A sample agent for testing the transformer.

## Instructions
You are a helpful test assistant.

- Always be polite.
- Announce that you are a test.
`.trim();

    // Assert that the generated content matches the expected content
    const normalizedGenerated = generatedContent.replace(/\r\n/g, '\n');
    const normalizedExpected = expectedContent.replace(/\r\n/g, '\n');
    expect(normalizedGenerated).toBe(normalizedExpected);
  });
});
