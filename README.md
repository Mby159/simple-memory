# simple-memory

Simple cross-session memory for AI agents. Works with any AI Agent framework that supports hooks or file system access.

## 状态

本仓库是**技能/文档仓库**：只有 `SKILL.md`、`README.md` 和 `memory/` 下的示例文件，**没有可执行代码**，
所以没有测试也没有 CI —— 这是设计如此，不是欠债（实测：仓库内没有任何 `test_*` 文件）。

要在 GitHub 上标记为 archived，需要在仓库设置里操作，代码侧没有可改的东西。

## Overview

A universal memory skill that provides persistent memory across sessions using plain text files. No external services, no LLM API needed for storage.

**Compatible with: ZCode, Claude Code, Cursor, and any AI Agent with hook/file system support.**

## Features

- Persistent memory across sessions via plain text files
- Hermes-style dual-file structure (MEMORY.md + USER.md)
- Auto-load at session start via hook
- Framework agnostic - just needs Node.js for the hook script
- No external services required

## Memory Structure

Based on Hermes agent memory design:

| File | Content | Purpose |
|------|---------|---------|
| **MEMORY.md** | Project knowledge, lessons learned | Cross-session context |
| **USER.md** | User preferences, communication style | Personalized behavior |

## Installation

### For ZCode Users

1. Copy `SKILL.md` to `~/.zcode/skills/memory/SKILL.md`
2. Copy `hooks/load-memory.js` to `~/.zcode/hooks/load-memory.js`
3. Copy `memory/` to `~/.zcode/memory/`
4. Add to `~/.zcode/cli/config.json`:

```json
{
  "hooks": {
    "enabled": true,
    "events": {
      "SessionStart": [
        {
          "matcher": "startup",
          "hooks": [
            {
              "type": "command",
              "command": "node \"~/.zcode/hooks/load-memory.js\"",
              "timeout": 5
            }
          ]
        }
      ]
    }
  }
}
```

### For Claude Code / Cursor Users

1. Copy `hooks/load-memory.js` to your hooks directory
2. Configure the SessionStart hook in your config
3. Create `~/.zcode/memory/` with MEMORY.md and USER.md
4. See your framework's hook documentation for the exact format

## Usage

### Automatic Loading

At session start, memory files are auto-loaded into context.

### Manual Operations

| Command | Action |
|---------|--------|
| "Remember X" | Save to appropriate memory file |
| "What do you remember?" | Display memory contents |
| "Forget everything" | Clear memory (with confirmation) |

## Memory File Format

### MEMORY.md
```markdown
# MEMORY.md

## 项目配置
- [2024-08-12] Configured Guardian Hook

## 技术知识
- [2024-08-12] Skills in ~/.zcode/skills/
```

### USER.md
```markdown
# USER.md

## 用户偏好
- 开启完全访问模式
- 喜欢简洁直接的回复
```

## Framework Compatibility

| Framework | Compatible | Notes |
|-----------|-----------|-------|
| ZCode | ✅ | Full support |
| Claude Code | ✅ | SessionStart hooks |
| Cursor | ✅ | Similar hook system |
| Other | ⚡ | Any hook/system that can run Node.js |

## License

MIT
