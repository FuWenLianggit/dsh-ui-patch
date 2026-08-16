# dsh-ui-patch · maid-atelier 皮肤补丁包

DeepSeek Harness Web GUI 的 **maid-atelier（深海女仆工坊）皮肤补丁插件**。皮肤本体是开源包
`dsh-deep-whale/maid-atelier`（CC BY-NC-SA 4.0），本补丁**不修改皮肤源码**，而是以独立
客户端插件注入一张 CSS 覆盖层，在皮肤之上修正这些体验：

1. **对话列更宽**：官方契约把会话列上限锁在 748px，补丁将 hero/active 两阶段的
   `--dsh-chat-content-width` 放宽到 `max(680px, min(66vw, 100vw - 2×(侧栏 + 190px)))`，
   宽度上限同时预留左右悬浮鲸鱼角色的舞台带，**会话与两侧悬浮窗不重叠**。
2. **角色与回复正文等宽对齐**：左右女仆角色 0.5 倍限高；回复正文与思考块同宽
   （跟随对话列，而非皮肤固定的 680px），并左移 16px 与下方输入框左缘对齐。
3. **侧边栏风格统一**：右侧 dsh-better-sidebar 工作台的外壳（渐变、蕾丝描边、标签条）
   与左侧边栏统一。
4. **浅色主题文字对比**：除会话回复窗口（composer）外，浅色面上的金色装饰文字改为
   深棕（`#815c18`）；左侧深色边栏内的金色标题保持原样（深底浅字，避免改坏）。
5. **终端可读性**：xterm 终端外壳钉死为瓷白（浅色主题）/深蓝（深色主题）表面，
   不再因皮肤透明 token 而黑底或错色。
6. **对话头部纯色背景**：对话/轨迹/记忆 tab 条自带 navy 渐变带，不依赖皮肤装饰层
   垫底，背景贴图永不透出。

所有规则都限定在 `body[data-dsh-maid-atelier]` 作用域内：皮肤未挂载时本补丁完全惰性，
卸载补丁即完全还原，对皮肤包零写入。

## 安装（上线）

本补丁采用官方 bundle 形态（`dsh.bundle.patch` + `dsh.client` 声明），与皮肤包同一套
挂载协议：

```sh
dsh plugin --profile web add <path-to-dsh-ui-patch>
```

挂载后重启 web 生效；卸载即复原：

```sh
dsh plugin --profile web remove dsh-ui-patch
```

依赖关系：本补丁依赖 `@dsh-external/dsh-client-ui-skin-maid-atelier` 已挂载（CSS
选择器以 `body[data-dsh-maid-atelier]` 为根），皮肤不在时补丁不产生任何视觉效果。

## 开发

- `src/index.js` —— host 半：仅挂载锚点，不注入服务。
- `src/client.js` —— client 半：`window.__ModuleLoader__.load` 注册，apply 时把
  `OVERLAY_CSS` 写入 `<style data-plugin="dsh-ui-patch">`，effect 销毁时移除。
- 纯 JS，无构建步骤；语法检查：`node --check src/client.js src/index.js`。

## 许可

MIT。补丁不包含皮肤素材，仅含 CSS 覆盖规则；素材权利归属皮肤包（CC BY-NC-SA 4.0）。
