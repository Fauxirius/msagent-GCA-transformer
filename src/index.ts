/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { promises as fs } from 'fs'
import path from 'path'

import { fileURLToPath } from 'url'

// --- Basic MCP Server Setup ---
export const server = new McpServer({
  name: 'ms-agent-transformer-server',
  version: '1.0.0',
})

// --- Tool Definition ---
export const transformMicrosoftAgentTool = server.registerTool(
  'transformMicrosoftAgent',
  {
    description:
      'Transforms a Microsoft Agent markdown file into a Gemini CLI SKILL.md file.',
    inputSchema: z.object({
      sourceFilePath: z.string().describe('The absolute path to the Microsoft Agent markdown file.'),
    }).shape,
  },
  async ({ sourceFilePath }) => {
    const sourceFileContent = await fs.readFile(sourceFilePath, 'utf-8');

    const parseFrontmatter = (content: string) => {
      const match = content.match(/---([\s\S]*?)---/);
      if (!match) return { name: 'Unnamed Skill', description: '' };
      const frontmatter = match[1];
      const nameMatch = frontmatter.match(/name:\s*(.*)/);
      const descriptionMatch = frontmatter.match(/description:\s*(.*)/);
      return {
        name: nameMatch ? nameMatch[1].trim() : 'Unnamed Skill',
        description: descriptionMatch ? descriptionMatch[1].trim() : '',
      };
    };

    const parseSection = (content: string, section: 'Persona' | 'Instructions') => {
      const regex = new RegExp(`# ${section}([\\s\\S]*?)(?=\\n# |$)`);
      const match = content.match(regex);
      return match ? match[1].trim() : '';
    };

    const { name, description } = parseFrontmatter(sourceFileContent);
    const persona = parseSection(sourceFileContent, 'Persona');
    const instructions = parseSection(sourceFileContent, 'Instructions');

    const newSkillContent = `
# ${name}
${description}

## Instructions
${persona}

${instructions}
`.trim();

    // Correctly resolve the root of the extension directory to write the skill file.
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const extensionRoot = path.resolve(__dirname, '..'); // Assuming src is one level down

    const newFilePath = path.join(
      extensionRoot,
      'skills',
      'ms-agent-transformer',
      'SKILL.md'
    );

    await fs.writeFile(newFilePath, newSkillContent, 'utf-8');

    return {
      content: [
        {
          type: 'text',
          text: `Successfully transformed ${sourceFilePath}. New skill created at: ${newFilePath}`,
        },
      ],
    }
  }
)

// --- Server Connection ---
// Only connect the transport if not in a test environment
if (process.env.NODE_ENV !== 'test') {
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.log('MCP Server for MS-Agent-Transformer is running.')
}
