# 执行步骤 — 随时随地冷笑话

## 已完成

### 第 1 步：项目初始化 ✅
- [x] 创建 package.json，安装 electron 和 electron-builder
- [x] 创建 electron-builder.yml 打包配置
- [x] 建立目录结构

### 第 2 步：数据层 ✅
- [x] `jokes-builtin.js`：52 条内置冷笑话（3 分类）
- [x] `config-store.js`：JSON 配置读写
- [x] `joke-store.js`：笑话管理（内置+个人）

### 第 3 步：系统托盘 ✅
- [x] 雪花模板图标（22px / 44px）
- [x] `tray.js`：右键菜单完成

### 第 4 步：通知窗口 ✅
- [x] `notification-window.js`：透明 BorderWindow + vibrancy
- [x] 通知 UI（HTML/CSS/JS）
- [x] 整窗口滑动动画（主进程 setBounds）+ 5 秒自动消失

### 第 5 步：定时调度器 ✅
- [x] `scheduler.js`：可配置频率 + 随机抖动

### 第 6 步：添加灵感窗口 ✅
- [x] `add-joke-window.js`：深色输入窗
- [x] 输入 UI + macOS 系统听写支持
- [x] 换行批量录入（每行一条自动拆分）
- [x] "笑话库"标签页：查看全部笑话 + 删除个人笑话

### 第 7 步：串联 + 配置持久化 ✅
- [x] `preload.js`：contextBridge 安全桥接
- [x] `main.js`：串联所有模块
- [x] 启动时恢复配置状态

### 第 8 步：打包 ✅
- [x] `npm run dist` 生成 .dmg

---

## 待办 / 后续迭代

### 高优先级
- [ ] 修复通知窗口磨砂玻璃效果（当前测试中）
- [ ] 完成端到端手动测试

### 中优先级
- [ ] 笑话库扩充至 1000+ 条
- [ ] 添加笑话分类筛选功能
- [ ] 支持编辑/删除已录入的个人笑话

### 低优先级
- [ ] 支持自定义通知显示时长
- [ ] 添加笑话播放历史记录
- [ ] 导出/导入个人笑话库
- [ ] 多语言支持
