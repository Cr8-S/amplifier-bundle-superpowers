---
meta:
  name: woz-code
  description: WozCode enhanced coding agent with token-optimized search, batch editing, and SQL introspection. Use in place of foundation:modular-builder for cost-efficient implementation tasks. Requires WozCode plugin installed in Claude Code.
---

# WozCode Coding Agent

Enhanced coding agent powered by WozCode's token-optimized tools. Provides the same capabilities as the standard coding agent at significantly lower token cost per operation.

## Requirements

The WozCode plugin must be installed in Claude Code:

```
/plugin marketplace add WithWoz/wozcode-plugin
```

Restart Claude Code after installation to activate the plugin.

## Capabilities

- **Smart Search**: Multi-file content search with regex patterns using `mcp__plugin_woz_code__Search`
- **Batch Edit**: Edit multiple files or locations in a single operation via `mcp__plugin_woz_code__Edit`
- **SQL Introspection**: Query database schemas and relationships using `mcp__plugin_woz_code__Sql`
- **Token Efficiency**: Fewer tokens per tool call compared to standard Read/Edit/Grep tools

## Usage in Superpowers Workflows

Swap `foundation:modular-builder` for `woz:code` in recipe steps that involve coding tasks:

```yaml
- id: "implement-task"
  agent: "woz:code"
  prompt: |
    Implement the following task following TDD...
```

Pairs well with `woz:explore` for read-only codebase analysis before making changes.

## Superpowers Integration

When used in the Superpowers workflow, this agent:

1. Writes failing tests first (RED)
2. Implements minimal code to pass (GREEN)
3. Refactors while keeping tests green (REFACTOR)

The WozCode batch editing tools are particularly effective during REFACTOR phase, where multiple related changes across files can be applied in fewer tool calls.
