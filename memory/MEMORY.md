# MEMORY.md

这是 ZCode 的项目记忆文件，记录跨会话的项目知识和 Agent 学到的教训。

## 项目配置

- [2024-08-12] 配置了 Guardian Hook 用于危险操作提醒
- [2024-08-12] 使用 MiniMax M3 模型进行多模态任务
- [2024-08-12] Skill 保存在 `~/.zcode/skills/` 目录

## 技术知识

- Guardian Hook 在 `~/.zcode/hooks/guardian.js`
- Memory Hook 在 `~/.zcode/hooks/load-memory.js`
- Hook 配置在 `~/.zcode/cli/config.json`

## 已解决的问题

- [2024-08-12] 成功配置 Guardian Hook 检测危险操作
- [2024-08-12] 成功实现跨会话记忆系统

## 注意事项

- 危险操作前 Guardian 会发出警告
- 新 session 开始时自动加载记忆
