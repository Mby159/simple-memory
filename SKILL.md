---
name: memory
description: Memory skill for ZCode. Handles reading and writing cross-session memories. Use when user wants to remember something, recall past information, or manage the memory file. Triggered by phrases like "remember", "what do you remember", "forget", "memory".
---

# Memory Skill (Hermes-style)

Manages cross-session memory using two files in `~/.zcode/memory/`:

| File | Content | Limit |
|------|---------|-------|
| **MEMORY.md** | Project knowledge, lessons learned | ~200 lines |
| **USER.md** | User preferences, communication style | ~100 lines |

## Memory Files Location
```
~/.zcode/memory/
├── MEMORY.md   # Project knowledge
└── USER.md     # User preferences
```

## Operations

### 1. Read Memory (Automatic)
When starting a new session, the SessionStart hook auto-loads both files.
When user asks "what do you remember", read both files and present them.

### 2. Write Memory
When user says "remember X":
- Determine if it's USER preference or PROJECT knowledge
- Write to appropriate file with timestamp
- Format: `- [YYYY-MM-DD] content`

### 3. Check Memory
When user asks "show memory" or "memory status":
- Read and display both files

### 4. Clear Memory
When user says "forget everything":
- Ask for confirmation
- If confirmed, reset both files to templates

## File Formats

### MEMORY.md
```markdown
# MEMORY.md

## 项目配置
- [2024-08-12] 配置了 Guardian Hook

## 技术知识
- [2024-08-12] Skill 保存在 ~/.zcode/skills/

## 已解决的问题
- [2024-08-12] 成功配置 Guardian Hook

## 注意事项
- 危险操作前 Guardian 会发出警告
```

### USER.md
```markdown
# USER.md

## 用户偏好
- 开启完全访问模式
- 喜欢简洁直接的回复

## 沟通风格
- 代码优先

## 技术设置
- 使用 MiniMax M3 模型
```

## Important Notes
- Keep each file concise (MEMORY.md < 200 lines, USER.md < 100 lines)
- Include dates for context
- When files get long, suggest cleanup/merge to user
- Memory is personal to this user
