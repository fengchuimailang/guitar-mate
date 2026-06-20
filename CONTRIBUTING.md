# 贡献指南

感谢您对 Guitarmate 项目的兴趣！我们欢迎任何形式的贡献。

## 重要：签署 CLA

> **在提交 Pull Request 之前，您必须先阅读并同意 [Contributor License Agreement](CLA.md)。中文版本见 [贡献者许可协议](CLA_ZN.md)。**

CLA 确保您的贡献可以同时用于开源版本和商业服务，避免法律风险。

## 如何贡献

### 1. 报告 Bug

- 使用 [GitHub Issues](https://github.com/your-org/guitarmate/issues) 报告 Bug
- 请提供详细的复现步骤、错误信息和环境信息

### 2. 提交代码

1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的改动 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 3. 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 添加必要的测试
- 确保所有测试通过

### 4. 提交信息规范

使用语义化提交信息：

```
<type>(<scope>): <subject>

<body>

<footer>
```

类型包括：
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响功能）
- `refactor`: 重构
- `test`: 测试相关
- `chore`: 构建/工具相关

## 开发环境

### 前置要求

- Node.js 20.19+ 或 22.12+
- Bun（推荐）
- Git

### 安装依赖

```bash
bun install
```

### 开发模式

```bash
bun run dev
```

### 构建

```bash
bun run build
```

## 项目结构

```
guitarmate/
├── src/
│   ├── main/          # Electron 主进程
│   ├── preload/       # 预加载脚本
│   └── renderer/      # React 前端界面
├── resources/         # 应用资源
├── CLA.md            # Contributor License Agreement
├── CLA_ZN.md         # 贡献者许可协议
└── CONTRIBUTING.md   # 本文件
```

## 开源-闭源架构

Guitarmate 采用**开源-闭源双轨架构**：

| 开源组件（Apache 2.0） | 闭源服务（商业） |
|------------------------|------------------|
| 渲染引擎 | AI 陪练推理服务 |
| 识音 SDK | 演奏诊断模型 |
| 前端 App | 精校谱库数据库 |
| 谱面格式规范 | 用户数据 & 学习模型 |

贡献者提交的代码将同时服务于这两个方向（通过 CLA 授权）。

## 联系方式

- GitHub Issues: 用于 Bug 报告和功能请求
- 邮箱: [待添加]

## 行为准则

- 尊重所有参与者
- 接受建设性批评
- 专注于对社区最有利的事情
- 对他人表示同理心

---

**再次感谢您的贡献！** 🎸
