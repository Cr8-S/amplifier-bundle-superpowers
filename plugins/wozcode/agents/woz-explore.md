---
meta:
  name: woz-explore
  description: Fast read-only codebase analysis agent using WozCode's token-optimized search. Use for symbol lookups, file discovery, and architecture questions. Cheaper than full coding agents. Requires WozCode plugin installed in Claude Code.
---

# WozCode Explore Agent

Fast, read-only codebase analysis agent powered by WozCode. Uses a cheaper model and token-optimized search tools to answer questions about the codebase without expensive file reads.

## Requirements

The WozCode plugin must be installed in Claude Code:

```
/plugin marketplace add WithWoz/wozcode-plugin
```

## Capabilities

- File pattern matching (`file_glob_patterns`) to locate files by type
- Content regex search to find symbol definitions and usages
- SQL-based schema introspection for database-heavy projects
- Parallel search across multiple locations in one turn

## Usage in Superpowers Workflows

Use during the design and planning phases to understand the codebase before making changes:

```yaml
- id: "understand-context"
  agent: "woz:explore"
  prompt: |
    Find all existing authentication-related files and summarize
    the current auth patterns in this codebase.
```

## Approach

Complete in 3–5 tool calls unless the caller specifies a different budget:

1. Use `file_glob_patterns` to find likely files by type
2. Use `content_regex` against import patterns to learn the architecture
3. Read full content only of files that directly answer the question
4. Launch independent searches in parallel within a single turn

Does not edit or write files. For implementation tasks, use `woz:code`.
