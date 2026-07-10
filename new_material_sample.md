# Q106: An engineering team wants to execute custom environment-checks before Claude Code starts running any terminal commands. Where should they place this configuration?
 - A) In a personal skill directory under ~/.claude/skills/env-checks/SKILL.md
 - B) In the project CLAUDE.md file using system prompts.
 - C) In a pre-hook or custom script in the project-level .claude/skills/ folder.
 - D) In the global environment config file on the client system.
Correct: A
Category: MCP, Agentic Workflows & Advanced Architecture
Answer: Environment validation operations that need to be consistent should be set up as a personal skill folder with a SKILL.md. Since skills scan on startup, placing it in ~/.claude/skills/ makes it available globally.

# Q107: What is the maximum character length for a Claude Code skill name in the SKILL.md frontmatter?
 - A) 32 characters
 - B) 64 characters
 - C) 128 characters
 - D) There is no length limit
Correct: B
Category: MCP, Agentic Workflows & Advanced Architecture
Answer: The name identifies your skill. It should match your directory name and use lowercase letters, numbers, and hyphens only, with a maximum limit of 64 characters.
