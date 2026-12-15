# AI 使用与审查记录

## 使用范围与原始输出

本次使用 ChatGPT 中的 Codex，环境为 Windows、Node.js、Vite 与 React。任务提示摘要为“严格依照实验二指导书，尽量少改示例，截图稍后补充”。任务 6 的自由生成样例为一个简单博客组件，保留[原文](lab2-blog/review/Before.jsx)和[修订版](lab2-blog/review/After.jsx)。

| 范围 | 初始版本与文件清单 | 审查及结论 |
| --- | --- | --- |
| 任务 1–3 | [三个项目的初始提交](https://github.com/greenlasso/se3306-exp2/tree/7a6f1ff5cc31c050ef9789186d8c7b337cc4c50f)，含入口、App.jsx、Exercise1–6、CSS 与 Vite 配置 | 验证历史分支、平局、输入框串位、闭包、窗口和组合筛选。错误演示只用于对照。 |
| 任务 4 | [博客初版](https://github.com/greenlasso/se3306-exp2/tree/305be768b8ce845b4399bd50382cc6023e898205/lab2-blog)，含七个组件、useLocalStorage.js、api 目录、样式与入口 | 先用自定义 Hook 保存，保留该阶段供复测。用标题按钮扩大卡片可点击区，编辑和删除仍独立。 |
| 任务 5 | [迁移后的源代码](https://github.com/greenlasso/se3306-exp2/tree/47535e2b1ce9ae6059b1ecdc984ba6639bf2c025/lab2-blog)，包括 App、stages、usePostStore、RemotePosts、main、db.json 和 API 层 | 按字段订阅，避免把远程列表再放进 store。端口 3000 绑定失败后改用 3001。跨分类发布写入全部列表，避免暂时显示在错误的分类。 |
| 任务 6 与文档 | review 两个示例、README、报告、截图清单及根目录 AI 文档 | AI 起草和初审，文档初稿见 Git 历史。详见[五项审查](ai-review.md)。 |

## 通用检查

| 检查 | 实际处理 |
| --- | --- |
| 类型安全 | 指导书采用 JS 和 JSX。保留字符串 id，接口层区分 json-server 的直接响应和模拟接口的统一响应。未执行 TypeScript strict 检查。 |
| 性能 | 分类计数从文章数组推导。列表按分类设缓存键，避免重复拉取有效缓存。 |
| 可访问性 | 使用表单 label、原生按钮、选中状态和加载提示。仍需人工检查键盘操作。 |
| 样式 | 使用普通 CSS。窄屏将分类与文章改成单列，未增加 UI 库。 |
| 安全 | 正式组件将用户输入作为文本渲染。含原始 HTML 写入的反例只用于审查，未进入打包入口。未配置密钥。 |

## 分工与最终版本

代码、报告初稿及自动化复核由 Codex 完成。学生选定按指导书实现、创建公开仓库并设置访问权限。个人代码复核、浏览器操作、截图、DevTools 观察和实验体会待本人完成。此处不代签人工审核结论。最终运行入口见 [README](README.md)，后续人工修改可按提交记录对照。
