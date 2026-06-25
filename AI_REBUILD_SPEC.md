# 桂安露个人网站 - Codex 完整复现说明

> 本文件用于将网站交给另一个 Codex 账号继续开发。  
> **最可靠的复现方式不是让 AI 重新猜测和生成，而是解压随附源码包，在现有代码上运行与修改。**

## 1. 给另一个 Codex 的首条指令

将下面内容连同本文件和源码包一起发送给 Codex：

```text
请接手并运行“桂安露个人网站”项目。

要求：
1. 先完整阅读 AI_REBUILD_SPEC.md。
2. 不要重新创建项目，不要替换现有设计系统。
3. 使用源码包中的 React + Vite 代码和 public/images 素材作为唯一事实来源。
4. 先安装依赖并运行生产构建，确认当前版本无错误。
5. 启动本地预览，检查 1600×1000 PC 端效果。
6. 在我提出新修改前，不要主动调整布局、文案、颜色、字体或动画时间。
7. 后续修改必须保留：首页开场动画、雾蓝星空、交互星座、实习进度轨道、项目界面模拟、摄影模块。

项目以 PC 端展示为主，设计版心约 1700px。
```

## 2. 技术栈

- React 19
- Vite 6
- 原生 CSS
- 无 UI 组件库
- 无动画库，动画使用 CSS Keyframes、Transition 和 React 状态实现
- Google Fonts：
  - `DM Sans`
  - `Italiana`
  - `Noto Sans SC`
  - `Noto Serif SC`

## 3. 启动方式

### 标准环境

```bash
pnpm install
pnpm dev
```

浏览器打开：

```text
http://localhost:5173/
```

生产构建：

```bash
pnpm build
```

### Windows 一键启动

`start-dev.ps1` 不包含任何特定电脑的绝对路径。它会依次尝试：

1. `pnpm`
2. `corepack pnpm`
3. `npm`

运行：

```powershell
powershell -ExecutionPolicy Bypass -File .\start-dev.ps1
```

前提是电脑安装了 Node.js 20 或更高版本。

## 3.1 跨电脑说明

- 源码内的图片引用均为 `/images/...`，不是本机绝对路径。
- React 源码、CSS 和配置不依赖原电脑目录。
- 压缩包不包含 `node_modules`，应在新电脑重新安装依赖。
- Google Fonts 需要网络访问；如果网络无法访问 Google Fonts，浏览器会使用系统备用字体，字形可能略有差异。
- 为获得最接近的视觉效果，首次打开网站时请保持联网。

## 4. 核心文件

```text
index.html
package.json
pnpm-lock.yaml
start-dev.ps1
src/
  App.jsx          # 页面结构、文案、交互状态、产品模拟界面
  main.jsx         # React 入口
  styles.css       # 全部视觉与动画
public/
  images/          # 网站使用的摄影及项目素材
```

不要删除或重命名 `public/images` 中的文件，否则现有图片路径会失效。

## 5. 页面信息架构

导航只包含：

1. 实习
2. 关于
3. 摄影
4. 右侧“联系我”

页面顺序：

1. 开场幕布
2. 星空 Hero
3. Profile / 关于
4. Internship Experience / 实习经历
5. AI Practice / 校园项目
6. Capabilities / 个人能力
7. Vibe Coding
8. Visual Diary / 摄影
9. Contact / 整屏联系页

## 6. 首屏完整规格

### 6.1 开场动画

页面每次刷新后：

1. 全屏雾蓝幕布出现。
2. 约 `0.8s` 后，“欢迎来到我的世界”淡入。
3. 约 `2.05s` 后，一条细线从屏幕中央向左右展开。
4. 约 `4.25s` 后，整张幕布向上抬起。
5. 上抬动画约 `1.15s`。

相关代码：

- 组件：`IntroCurtain`
- CSS：`.intro-curtain`、`.intro-curtain-copy`
- 动画：`introText`、`introLine`、`curtainLift`

### 6.2 Hero 风格

- 明亮、安静、低饱和天蓝色。
- 从顶部浅蓝逐渐过渡到底部稍深的雾蓝。
- 带很轻的颗粒纹理。
- 不使用摄影照片作为 Hero 背景。
- 视觉参考气质：Vogel Haus 的星空氛围，但颜色更淡、更安静。

### 6.3 主姓名

- 视觉中心必须是英文名：`GUI ANLU`
- 字体：`Italiana`
- 中文名 `桂安露` 位于英文名下方。
- 中文名必须弱化：
  - 小字号
  - 低对比度
  - 较大字距
- 英文姓名始终是首要视觉焦点。

### 6.4 星空

- 当前生成 `192` 个星点。
- 每个星点具有不同位置、尺寸、闪烁周期和延迟。
- 部分星点有十字形光芒。
- 不要大幅降低星星数量。

相关代码：

```jsx
Array.from({ length: 192 })
```

### 6.5 交互北极星 / 星座

姓名上方是由节点和连线组成的星座图，不是圆盘或普通四角星。

- 11 个节点。
- 15 条内部连接线。
- 右上节点向外延伸一条虚线。
- 鼠标经过节点时：
  - 当前节点增强发光。
  - 相邻节点及连线点亮。
  - 已点亮节点保持点亮，不在鼠标离开后复原。
- `POLARIS` 小字位于右上延伸线附近。

相关代码：

- 组件：`NorthStar`
- 状态：
  - `activeNode`
  - `litNodes`
- CSS：
  - `.north-star`
  - `.constellation-lines`
  - `.constellation-nodes`

## 7. 导航交互

导航文字悬浮时：

- 文字下方出现 1px 细线。
- 细线贴近文字基线。
- 从左向右展开。
- 鼠标离开后收回。
- 动画使用 `cubic-bezier(.76,0,.24,1)`。

CSS 入口：

```css
.nav-center a:after
.nav-center a:hover:after
```

## 8. Profile 模块

左侧不是通用自我介绍，而是个人产品观：

```text
我喜欢在产品实习中思考：
一个页面如何做得更好，
如何在不打扰交互的过程中，
让产品效益最大化。
```

右侧强调：

- 从洞察出发
- 经过设计与技术
- 最终成为真实可用的产品

底部四项信息：

- 汕头大学硕士
- AI × 产品 × 增长
- 2 段产品实习
- 联系方式

## 9. 实习经历模块

### 9.1 左侧进度轨道

- 左侧为粘性定位的纵向进度条。
- 标题：`INTERNSHIP JOURNEY`
- 两个节点：
  1. 增长产品 / 2026
  2. AI 产品 / 2025
- 滚动至对应实习时：
  - 轨道进度更新
  - 当前节点高亮
- 点击节点可平滑滚动至对应实习。

相关代码：

- 状态：`activeInternship`
- IntersectionObserver：监听 `.internship-item`
- CSS：`.internship-progress`、`.progress-track`

### 9.2 实习一：安徽驿路微行

定位：增长产品。

主要数据：

- 创建订单率：18%
- UV 价值：4.09
- 用户挽留率：19.69%

内容拆成三个章节：

1. 免费 ETC 落地页
2. 登录链路改版
3. 后台报表优化

右侧视觉必须是产品数据看板，而不是摄影照片。

### 9.3 实习二：北京贝陪科技

定位：AI 产品。

主要结果：

- 体验问题导致的退货率降至 5% 以下

内容拆成三个章节：

1. 语音全链路走查
2. System Prompt 重构
3. 体验退货率治理

右侧视觉包括：

- Prompt 窗口
- AI 玩具手机交互模拟
- 语音波形

## 10. AI Practice

汉语熟语智能纠错属于校园项目，不属于实习。

核心信息：

- 隐马尔科夫模型
- 平均纠错准确率 96.5%
- 1,619 个评测样本
- 4 个公开数据集
- MATLAB 原型

视觉使用纠错产品 Demo、模型流程与代码卡片。

## 11. 其他模块

### Capabilities

- 产品策略
- 数据分析
- AI 产品
- Vibe Coding

悬浮整行时使用非常淡的蓝色背景。

### Vibe Coding

使用深雾蓝控制台展示：

- DEFINE
- DESIGN
- BUILD
- ITERATE

### Visual Diary

- 摄影只放在此模块。
- 不使用摄影图冒充产品项目配图。
- 保留错落的横向摄影排列。

### Footer

- 整屏浅蓝联系页。
- 中心文案：`Let's make it real.`
- 显示邮箱。

## 12. 设计令牌

主要颜色：

```css
--sky-0: #e8f4ff;
--sky-1: #cfe7fa;
--sky-2: #a9cce9;
--sky-ink: #203e5b;
```

视觉关键词：

- 雾蓝
- 静谧
- 清透
- 编辑感
- 高级衬线
- 克制
- 不要暗黑
- 不要模板感
- 不要高饱和霓虹

## 13. PC 端约束

- 主要展示尺寸：1600×1000 或更宽。
- 最大版心：约 1700px。
- 当前 `body` 最小宽度为 1180px。
- 暂时不以移动端为主要目标。

## 14. 不能擅自修改的内容

除非用户明确要求：

- 不要改回暗黑风格。
- 不要重新在 Hero 使用摄影大图。
- 不要删除开场动画。
- 不要把中文名放大到与英文名同级。
- 不要将校园项目重新放入实习经历。
- 不要把项目视觉替换成无关摄影图。
- 不要减少实习内容为一小块普通卡片。
- 不要移除左侧实习进度轨道。
- 不要将星座改回圆盘或简单放射线。

## 15. 验收清单

交付或修改前必须确认：

- [ ] `pnpm build` 成功
- [ ] 刷新后完整播放欢迎幕布动画
- [ ] 欢迎文字正确
- [ ] 中心线从中间向两侧展开
- [ ] 幕布向上离场
- [ ] 英文姓名是视觉中心
- [ ] 中文名存在但不抢眼
- [ ] 星空密度足够
- [ ] 星座节点可逐步点亮
- [ ] 导航悬浮下划线正常
- [ ] 实习进度条会随滚动更新
- [ ] 两段实习各有三个章节
- [ ] 校园项目位于独立 AI Practice
- [ ] 摄影只在 Visual Diary 展示

## 16. 参考网站

这些网站仅用于理解交互和视觉逻辑，不应逐像素抄袭：

- 首屏排版与星空氛围：<https://www.vogel.haus/?ref=siteinspire>
- 欢迎文字、中心线、幕布上抬：<https://thefootprintfirm.com/?ref=siteinspire>
- 导航悬浮下划线：<https://voku.studio/projects/ex-nihilo-paris-fleur-narcotique/details/>
- 早期空间图片动效参考：<https://www.floema.com/?ref=siteinspire>

## 17. 最重要的交接原则

如果目标是“一模一样”，请直接使用源码包。

本说明文件用于：

- 帮助另一个 Codex 理解设计意图
- 防止后续修改破坏既有视觉
- 在源码损坏或需要重构时提供完整规格

它不应替代现有源码。
