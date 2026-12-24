# 赛博朋克主题 · Reims-Go 第三方主题

基于 `designSystem/CyberPunk`（CyberPunk 2077 / 夜之城霓虹视觉规范）构建的 Reims-Go **L1 声明式主题插件**。在「插件 → 主题扩展」中启用，支持**明 / 暗外观**与三套强调色方案。

## 安装

1. 获取 `reims-go-cyberpunk-theme.zip`（本目录同级）。
2. 在 Reims-Go「插件」页点击「导入插件」选择 zip；或命令行：
   ```bash
   reims-go plugin install reims-go-cyberpunk-theme.zip
   ```
3. 在「插件 → 主题扩展」下拉选择「赛博朋克 · 夜之城」，可进一步选择强调色方案（警戒黄 / 终端青 / 霓虹绯）与系统明暗外观。

## 自定义背景壁纸

主题**不内置任何壁纸图片**，只附带一张文字占位图 `assets/wallpaper.jpg`（由清单 `background` 注入，明暗通用，仅用于提醒替换路径）。把你自己喜欢的图片（游戏/剧集截图、原创图等）覆盖到下面路径并**重启 Reims-Go** 即可生效：

| 安装方式 | 壁纸替换路径 |
|---|---|
| 常规安装（Windows） | `%APPDATA%\reims-go\location.json` 中 `data_root` 指向的目录 → `plugins\pkgs\instantr1chard.theme.cyberpunk\0.0.8\assets\wallpaper.jpg`（若未设置 `location.json`，默认 `D:\Data\reims-go\plugins\pkgs\instantr1chard.theme.cyberpunk\0.0.8\assets\wallpaper.jpg`） |
| 常规安装（macOS / Linux） | `~/reims-go-data/plugins/pkgs/instantr1chard.theme.cyberpunk/0.0.8/assets/wallpaper.jpg` |
| 开发链接（`reims-go plugin link <主题目录>`） | `<主题目录>/assets/wallpaper.jpg` |

- 文件名保持 `wallpaper.jpg`；支持 JPG / PNG / WebP 内容，建议 16:9 或 21:9、≤ 16MB。
- 主题自带多层明暗渐变蒙版与半透明侧栏/标题栏，卡片保持实底，因此自定义壁纸不会破坏文字可读性；若壁纸偏亮，可在明暗外观间切换或自行调整图片亮度。
- 升级主题版本后需按新版本号目录重新覆盖一次；重启 Reims-Go 是为了让插件资产服务刷新随机令牌与缓存。

## 兼容性

| 项 | 要求 |
|---|---|
| Reims-Go | `>= 0.3.1-alpha.0`（兼容 v0.3.1-alpha.5 与 0.3.1 正式版） |
| pluginApi | `>= 1.3.0` |
| uiApi | `>= 2.2.0` |
| 执行层级 | L1（纯声明式 token + CSS，无脚本、无权限请求） |

## 赛博朋克视觉元素

不只是换配色，完整落地 `designSystem/CyberPunk` 的标志性视觉语言，全部以**静态 CSS** 实现：

| 元素 | 实现位置 | 视觉来源 |
|---|---|---|
| **斜切角（clip-path polygon）** | 按钮、图标按钮、徽章、输入框 | CyberPunk 2077 硬边切角（容器/弹窗不裁切，避免嵌套弹层被隐藏） |
| **HUD 直角括号** | 卡片 / 对话框 / 虚拟机预览的左上角（警戒黄）与左下角（终端青） | 夜之城战术 HUD 框线 |
| **工业警戒斜纹** | 标题栏底部 3px 条、状态栏顶部 2px 条、选中导航项、进度条、对话框顶沿 | 危险隔离带 / Arasaka 工业条纹 |
| **标题栏** | 顶部刻度尺、左侧系统导轨、底边警戒斜纹 | 驾驶舱 / 战术终端边框 |
| **状态栏遥测带** | 底边刻度尺、左下运行指示灯绿色轨迹与内存负载斜纹、右侧工业琥珀端轨 | 系统遥测 / 负载仪表 |
| **CRT 扫描线** | 整机背景、虚拟机预览、日志面板（3px 周期极淡纹理） | 赛博朋克终端 / 监视器 |
| **`[ TAG ]` 方括号标签** | 徽章（`.rg-p-badge`）的 `::before` / `::after` | `[NEWS_]` 风格排版 |
| **`// ` 终端分组前缀 + `▸` 选中指示** | 侧栏分组与选中导航项 | 命令行 / 数据流标记 |
| **黄 + 青双色霓虹微光** | 主按钮、对话框、提示条（暗色 6px 内小范围静态光晕） | 霓虹灯光层叠 |
| **蓝图细网格 + 2px 强调轨** | 整机壳层与选中导航项左侧 | 网格化城市map / 轨道标线 |

| **自定义壁纸与渐变蒙版** | 包内仅附带一张**文字占位图**（提示替换路径），不含任何真实壁纸；支持用户自行放置 `assets/wallpaper.jpg`（`background-size: cover`），内置多层明暗渐变蒙版、侧栏遮罩与半透明表面，保证正文与控件可读 | 用户自选主视觉 |

- 圆角统一收窄为 `0–2px`，徽章/分组/品牌字使用等宽大写与加宽字距；中文正文沿用宿主系统字体栈，不引入外部 WebFont。
- 明暗 token 分别置于 `tokens`（亮色「工业蓝图」）与 `darkTokens`（暗色「夜之城」）；亮色通过 `deriveRules` 将强调色压暗 26%（警戒黄由 `#FCEE0A` 降为 `hsl(57 98% 25%)` 军规橄榄金，配白字 8.1:1；软底为低饱和浅橄榄配深字），开关、选中导航、更新胶囊、徽章与提示点均不再刺眼，暗色保持霓虹原色。强调色由宿主的 `deriveTokensFromSeeds` 动态派生，明暗下均自动保持对比度。
- 所有效果为**静态一次性绘制**：零动画 / `@keyframes` / `backdrop-filter` / 大半径模糊 / 外链资源；不改布局尺寸与命中区域，零 `!important`。

## 配色与可读性

| 维度 | 暗色（夜之城） | 亮色（工业蓝图） |
|---|---|---|
| 画布 / 侧栏 / 卡片 | `#0A0A0A` / `#141311` / `#1F1E1B` | `#FAF9F6` / `#EFEDE6` / `#FFFFFF` |
| 主文字 / 次级 / 弱 | `#F5F4F0` / `#C9C5BA` / `#9A958A` | `#141311` / `#3A3833` / `#5F5B53` |
| 强调色 | `#FCEE0A` 警戒黄（另可选青 / 绯） | 同左，按钮文字自动取高对比深色 |
| 状态色 | 青绿 `#00E020` / 琥珀 `#E8A000` / 绯红 `#FF003C` | 深绿 `#007A16` / 深琥珀 `#8A5A00` / 深红 `#C8002E` |

WCAG 对比度（明暗 × 3 套强调色）：正文/画布 亮 17.6:1、暗 18.0:1（AAA）；按钮文字 4.72–13.92:1；软底强调文字 4.57–17.30:1；状态色 ≥ 3:1；焦点环保留。

## 校验结果

- **校验结果**：Reims-Go 官方静态安全门（`host=v0.3.1-alpha.5`）：`tier=L1 passed=true hard_blocked=false needs_approval=false`，仅社区包未签名提示（预期）。
- UI Contract 2.2.0：tokens/darkTokens 100% 在 87 个契约 token 白名单内；CSS 覆盖 34/34 个稳定 `rg-p-*` 部件；零动画、零模糊、零外链。
- 弹窗兼容性：不对 `.rg-p-dialog` 覆写 `position` 或 `clip-path`（宿主的对话框与浮层为 `position: fixed`），卡片与菜单同样不裁切，避免弹窗空白或嵌套控件被隐藏。
- zip 内含一致的 `SHA256SUMS`。

## 文件说明

| 文件 | 作用 |
|---|---|
| `plugin.json` | L1 主题插件清单：明暗 token、3 套强调色 scheme、样式表入口 |
| `theme.css` | UI 契约合规样式（`@layer theme` 内注入） |
| `icon.svg` | 单色几何 HUD 图标 |
| `assets/wallpaper.jpg` | 明暗通用文字占位图（提示替换路径），见下方「自定义背景壁纸」 |
| `SHA256SUMS` | 分发包校验和 |

## 许可

MIT
