# 技术规范 — 随时随地冷笑话

## 技术栈

| 项目 | 选型 | 版本 |
|------|------|------|
| 框架 | Electron | 35.x |
| 语言 | JavaScript (CommonJS) | ES2022+ |
| 打包 | electron-builder | 26.x |
| 存储 | 本地 JSON 文件 | — |
| 平台 | macOS | 13+ (Ventura) |

## 项目结构

```
├── package.json              # 项目配置与依赖
├── electron-builder.yml      # 打包配置
├── CLAUDE.md                 # AI 开发指引
├── docs/                     # 项目标准文档
├── devlog/                   # 开发日志
├── assets/                   # 静态资源（图标）
├── src/
│   ├── main/                 # Electron 主进程
│   │   ├── main.js           # 应用入口
│   │   ├── tray.js           # 系统托盘
│   │   ├── scheduler.js      # 定时调度器
│   │   ├── joke-store.js     # 笑话数据层
│   │   ├── jokes-builtin.js  # 内置笑话库
│   │   ├── config-store.js   # 配置读写
│   │   ├── notification-window.js  # 通知窗口
│   │   └── add-joke-window.js      # 添加灵感窗口
│   ├── renderer/             # 渲染进程（UI）
│   │   ├── notification/     # 通知条页面
│   │   └── add-joke/         # 添加灵感页面
│   └── preload/              # 安全桥接
│       └── preload.js
```

## 架构原则

1. **主进程不渲染 UI**：所有界面在渲染进程中，主进程只管理窗口生命周期
2. **contextIsolation 开启**：渲染进程通过 preload.js 的 contextBridge 与主进程通信
3. **无运行时依赖**：只使用 Electron 内置 API 和 Node.js 标准库
4. **单例窗口**：通知窗口和添加灵感窗口复用（show/hide），不反复创建

## 数据流

```
scheduler.js ──触发──> main.js ──IPC──> notification renderer（显示笑话）
tray.js ──用户操作──> main.js ──IPC──> add-joke renderer（收集输入）
add-joke renderer ──IPC──> main.js ──> joke-store.js（保存笑话）
```

## 数据存储

- 位置：`~/Library/Application Support/cold-jokes/`
- `config.json`：频率设置、暂停状态
- `jokes.json`：用户个人笑话列表
- 内置笑话硬编码在 `jokes-builtin.js`

## 安全

- 渲染进程开启 `contextIsolation: true`
- 渲染进程关闭 `nodeIntegration: false`
- 通过 `contextBridge` 暴露最小 API 接口
- 不访问网络
- 不请求任何系统权限（语音输入使用系统原生听写，无需额外权限）
