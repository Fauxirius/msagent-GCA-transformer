---
name: ms-agent-transformer
description: Transforms Microsoft Agent definitions (@agent.md) into Gemini CLI Skills.
---

# Microsoft Agent to Gemini Skill Transformer
This skill transforms a Microsoft Agent definition file (`@agent.md`) into a Gemini CLI `SKILL.md` file using a dedicated, reliable tool.

## Instructions
1.  When the user wants to transform a Microsoft Agent, ask for the absolute file path to the source `@agent.md` file.
2.  Once you have the file path, call the `transformMicrosoftAgent` tool. Set the `sourceFilePath` parameter to the path provided by the user.
3.  The tool will handle the entire transformation process: reading the source, parsing it, generating the new skill, and saving it.
4.  After the tool succeeds, confirm the successful transformation to the user and provide the path to the newly created `SKILL.md` file, which is returned by the tool.
