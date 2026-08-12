# simple-memory

Simple cross-session memory for AI agents.

## Overview

A ZCode skill that provides persistent memory across sessions using plain text files. No external services, no LLM API needed for storage.

## Files

```
simple-memory/
├── SKILL.md             # ZCode Skill definition
├── hooks/
│   └── load-memory.js   # SessionStart hook to auto-load memory
├── memory/
│   ├── MEMORY.md        # Project knowledge
│   └── USER.md          # User preferences
└── README.md
```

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

5. Restart ZCode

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

## License

MIT
