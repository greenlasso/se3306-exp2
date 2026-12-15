# SE3306 实验二 · React 项目实战与 Zustand 状态管理

[打开博客](https://se3306-exp2-reece20.reecexiaohao.chatgpt.site/) · [实验报告](实验二_报告.md) · [截图清单](screenshots/README.md) · [AI 审查](ai-review.md) · [AI 使用声明](AI使用声明.md)

按指导书顺序保留四个独立的 Vite 工程。博客含任务 4 的中间阶段及任务 5 的最终版。报告按任务收录 39 张实测截图。

## 本地运行

使用 Node.js 20 或以上版本和 pnpm。在 VS Code 打开仓库根目录，用 PowerShell 运行第一项。

```powershell
Set-Location lab2-tic
pnpm install
pnpm dev
```

打开终端打印的 Local 地址。每项做完按 Ctrl+C 结束服务，用新终端从仓库根目录进入下一项，同样执行 pnpm install 和 pnpm dev。若 PowerShell 阻止 pnpm.ps1，可使用 pnpm.cmd。

| 顺序 | 目录 | 操作 |
| --- | --- | --- |
| 1 | [lab2-tic](lab2-tic) | 落子、回退、改走另一条分支 |
| 2 | [lab2-training](lab2-training) | 依次切换顶部六个练习 |
| 3 | [lab2-products](lab2-products) | 先看 /#static，再用 / 搜索和筛选库存 |
| 4–5 | [lab2-blog](lab2-blog) | 按下方说明启动博客和接口 |
| 6 | [lab2-blog/review](lab2-blog/review) | 对照 Before.jsx、After.jsx 和根目录审查记录 |

## 博客启动

在项目根目录打开两个终端。第一个终端先安装依赖并保持 json-server 运行。

```powershell
Set-Location lab2-blog
pnpm install
pnpm mock
```

本地接口为 [http://127.0.0.1:3001/posts](http://127.0.0.1:3001/posts)。本次环境中 3000 端口无法绑定，按指导书 FAQ 使用 3001。写操作会修改 lab2-blog/db.json，初始有两篇文章。

第二个终端启动前端。

```powershell
Set-Location lab2-blog
pnpm dev
```

以下以 5173 为例。若端口已被占用，请用终端实际端口。切换 # 地址时请新开标签页或按 F5，因为程序在加载时读取阶段。

| 阶段 | 本地地址 | 复现要点 |
| --- | --- | --- |
| 静态 JSX | [/#static](http://localhost:5173/#static) | 表单不可编辑，四张示例卡片 |
| useState | [/#state](http://localhost:5173/#state) | 新增后刷新，恢复四篇 |
| useLocalStorage | [/#local](http://localhost:5173/#local) | 同一浏览器刷新保留文章 |
| Zustand 与 Query | [/](http://localhost:5173/) | 本地博客初次为空，服务端文章页签使用本机接口 |
| 失败回滚 | [/?fail=1](http://localhost:5173/?fail=1) | 切到服务端文章后发布，请保持 3999 端口空闲 |

## 构建与部署

在 lab2-blog 目录执行以下命令，预览地址以终端为准。

```powershell
pnpm build
pnpm preview
```

发布 dist 静态文件。线上和 preview 的“服务端文章”使用指导书提供的 mock 数据，刷新恢复四篇示例。验证 json-server 写盘、错误和回滚请使用 pnpm dev。本地博客只存当前浏览器的当前来源，线上与 localhost 相互独立。

[任务 4 初版](https://github.com/greenlasso/se3306-exp2/tree/305be768b8ce845b4399bd50382cc6023e898205/lab2-blog) · [任务 5 迁移版](https://github.com/greenlasso/se3306-exp2/tree/47535e2b1ce9ae6059b1ecdc984ba6639bf2c025/lab2-blog) · [AI 使用与审查记录](ai-reviews.md)
