# CLAUDE.md — 随时随地冷笑话

## 项目概述

"随时随地冷笑话"是一个 macOS 桌面应用（Electron），定时从屏幕右上角滑出半透明磨砂玻璃通知条，显示随机冷笑话。完全离线运行。设计风格为冷感社畜风（黑白灰、等宽字体、无 emoji、无音效）。

## 标准文件索引

| 文档 | 路径 | 说明 |
|------|------|------|
| 需求文档 | [docs/requirements.md](docs/requirements.md) | 产品定位、功能需求、非功能需求、设计约束 |
| 技术规范 | [docs/technical.md](docs/technical.md) | 技术栈、项目结构、架构原则、数据流、安全策略 |
| 设计规范 | [docs/design.md](docs/design.md) | 色彩系统、字体、动效、组件规范、禁用元素列表 |
| 执行步骤 | [docs/execution.md](docs/execution.md) | 已完成事项、待办、后续迭代计划 |
| 开发日志 | [devlog/CHANGELOG.md](devlog/CHANGELOG.md) | 每次开发的完成事项和待修复问题记录 |

## 开发工作说明

### 启动项目
```bash
cd ~/Downloads/一个新项目
npm start
```
注意：当前环境 `ELECTRON_RUN_AS_NODE=1`，启动脚本已自动 unset 该变量。

### 打包
```bash
npm run dist
```
输出 .dmg 文件到 `dist/` 目录。

### 关键规则

1. **先读标准文件**：接到任何开发任务时，先阅读 `docs/` 下的对应标准文件，确保理解需求、技术约束和设计规范后再动手。

2. **更新执行步骤**：每次完成新的功能开发后，更新 `docs/execution.md` 的完成状态。

3. **记录开发日志**：每次开发结束后，在 `devlog/CHANGELOG.md` 顶部追加日期和完成事项。格式：
   ```markdown
   ## YYYY-MM-DD
   ### 完成事项
   - [x] xxx
   ### 待修复
   - [ ] xxx
   ```

4. **遵守设计规范**：任何 UI 改动必须遵守 `docs/design.md` 的约束——尤其是：
   - 禁止使用 emoji
   - 禁止使用音效
   - 只用黑白灰
   - 只用等宽无衬线字体

5. **无运行时依赖**：不要引入第三方 npm 包（除非有充分理由并更新技术规范）。应用只使用 Electron 内置 API + Node.js 标准库。

6. **安全原则**：渲染进程始终 `contextIsolation: true, nodeIntegration: false`，通过 preload.js 暴露最小 API。

7. **离线优先**：不做任何网络请求。

8. **数据备份**：修改笑话库或数据层逻辑前，确认不会损坏用户已有的个人笑话数据（`~/Library/Application Support/cold-jokes/jokes.json`）。
