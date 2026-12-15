# 任务 6 · AI 代码审查

审查对象为独立练习 [Before.jsx](lab2-blog/review/Before.jsx)，修改结果见 [After.jsx](lab2-blog/review/After.jsx)。两份文件均未接入生产入口。下列 diff 的减号行保留原代码，加号行对应修改后的关键片段。运行对照使用 React、jsdom 和一个保存 posts 的父组件，初始一篇文章，标题为纯文本字符串 `<b>原文</b>`，输入“测试”并点击一次发布。

## 1. 组件职责

原版 Blog 不足 200 行，但同时处理输入、计数和列表。按钮只增加数字，无法把输入交给父组件。[React 的组件划分方法](https://zh-hans.react.dev/learn/thinking-in-react)建议按职责拆分。200 行是本次检查的参考值。

```diff
-    <input placeholder="标题" />
-    <button onClick={() => setCount(count+1)}>发布</button>
+    <TitleForm onPublish={onPublish}/>
```

TitleForm 改用 label 和受控输入，提交时检查空白、调用 onPublish 并清空标题。原版点击后仍只有一行文章，修订版显示第二行“测试”。

## 2. Hook 顺序

原版在 Hook 前按 ready 返回，加载分支会跳过后面的普通 Hook。[Rules of Hooks](https://zh-hans.react.dev/reference/rules/rules-of-hooks) 要求在组件顶层、提前返回之前调用。

```diff
-  if (!ready) return <p>加载中…</p>
-  const [count, setCount] = useState(posts.length)
-  useEffect(() => { document.title = '文章数：' + count }, [])
+  const count = posts.length
+  useEffect(() => { if (ready) document.title = '文章数：' + count }, [ready, count])
+  if (!ready) return <p>加载中…</p>
```

按分支推演，原版未就绪时调用 0 个 Hook，就绪后调用 2 个。修订版两个分支均调用 1 个 Effect，加载期间不改文档标题。即使某次未报错，原版的调用顺序仍违反规则。

## 3. Effect 依赖与旧值

Effect 读取了 count 却只在挂载时执行，违反 [exhaustive-deps](https://react.dev/reference/eslint-plugin-react-hooks/lints/exhaustive-deps) 对响应式依赖的要求。

```diff
-  useEffect(() => { document.title = '文章数：' + count }, [])
+  useEffect(() => { if (ready) document.title = '文章数：' + count }, [ready, count])
```

原版点一次发布后标签页仍是“文章数：1”。修订版在父组件追加文章后变为“文章数：2”。ready 由假变真也会触发同步。

## 4. 最小状态

原版用 props 初始化独立的 count，又在发布按钮中手动加一。参考 [选择 State 结构](https://zh-hans.react.dev/learn/choosing-the-state-structure)，可由现有数据算出的值应直接计算。

```diff
-  const [count, setCount] = useState(posts.length)
+  const count = posts.length
```

原版点击后内部计数会加一，列表仍为 1 行。修订版由父组件更新 posts，行数与文档标题一起变为 2，删除时也无需维护第二个数字。

## 5. 声明与留痕

原输出仅有组件源码。提交规范来自课程《AI 使用规范》。本次一并记录列表中的两个问题，分别对应 [稳定的 key](https://zh-hans.react.dev/learn/rendering-lists) 和 [直接写入 HTML 的风险](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html)。

```diff
-    {posts.map((post,i) => <p key={i} dangerouslySetInnerHTML={{__html:post.title}} />)}
+    {posts.map(post => <p key={post.id}>{post.title}</p>)}
```

```diff
+ AI使用声明.md
+ ai-reviews.md
+ ai-review.md
+ lab2-blog/review/Before.jsx
+ lab2-blog/review/After.jsx
```

声明本身不改变页面行为。测试中原版将标题解析为一个 b 元素，修订版只显示带尖括号的文本，DOM 里找不到 b 元素。插入新文章后原文章仍用自己的 id。原始输出、审查人与修改依据见 [AI 使用与审查记录](ai-reviews.md)。
