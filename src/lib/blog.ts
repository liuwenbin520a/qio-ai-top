export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
  author: string;
  readTime: string;
  featured?: boolean;
  coverImage?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-ai-tools-2025",
    title: "2025年最值得使用的AI工具排行榜（含免费工具）",
    excerpt: "本文整理了2025年最热门、最实用的AI工具，涵盖对话、绘画、视频、编程等多个领域，并标注了哪些可以免费使用。",
    content: `## 2025年AI工具全景图

2025年已经过去了四分之一，AI工具的竞争格局发生了巨大变化。本文从实际使用体验出发，整理了一份真正值得收藏的AI工具清单。

### 一、AI对话助手（最常用）

**ChatGPT（⭐推荐）**
- 适合场景：通用对话、代码编写、内容创作、分析总结
- 费用：免费版可用GPT-3.5，Plus版$20/月含GPT-4
- 国内使用：需要科学上网
- 亮点：插件生态最丰富，更新最快

**Claude（⭐强烈推荐）**
- 适合场景：长文分析、文档阅读、代码审查、安全对话
- 费用：完全免费，Pro版$20/月
- 国内使用：需要科学上网，但比ChatGPT稳定
- 亮点：支持20万字上下文，回答更准确，不乱编

**Kimi（国产首选）**
- 适合场景：中文对话、文件阅读、联网搜索
- 费用：完全免费
- 国内使用：直达，无需任何工具
- 亮点：超长上下文，对中文理解好

### 二、AI绘画工具

**Midjourney（专业级）**
- 适合场景：艺术创作、品牌设计、插画
- 费用：$10-30/月
- 亮点：艺术感最强，生成效果最惊艳

**DALL-E 3（易用级）**
- 适合场景：快速出图、配合ChatGPT使用
- 费用：免费额度用完需付费
- 亮点：理解能力强，和ChatGPT集成

**Stable Diffusion（免费开源）**
- 适合场景：本地部署、深度定制、电商素材
- 费用：完全免费（需有GPU）
- 亮点：可本地部署，模型生态丰富

**LibLib（国内首选）**
- 适合场景：国内用户、电商设计、AI爱好者
- 费用：积分制，有免费额度
- 亮点：中文友好，海量模型

### 三、AI视频生成

**Sora（最强但未开放）**
- OpenAI出品，效果领先，但目前尚未全面开放

**可灵AI（国产之光）**
- 适合场景：国内用户、快速生成短视频
- 费用：完全免费
- 亮点：最长2分钟，效果惊艳

**Runway（专业视频）**
- 适合场景：影视制作、短视频创作
- 费用：$12/月起
- 亮点：功能最全面，Gen-2效果出色

### 四、AI编程工具

**Cursor（本人最爱）**
- 适合场景：日常编程、学习代码
- 费用：免费版可用，Pro版$20/月
- 亮点：体验流畅，AI能力最强

**Windsurf（Copilot替代）**
- 适合场景：免费用AI编程
- 费用：免费版功能完整
- 亮点：完全免费，Flow AI创新

**Trae（国产免费）**
- 适合场景：国内开发者、中文项目
- 费用：完全免费
- 亮点：字节跳动出品，中文友好

### 五、AI效率工具

**Perplexity（AI搜索）**
- 替代传统搜索引擎，实时联网，有引用来源

**Notion AI（笔记增强）**
- 在笔记里直接用AI，适合知识工作者

**Fathom（会议记录）**
- 自动转录会议、生成摘要、提取行动项

### 如何选择？

**新手入门**：ChatGPT + Kimi + LibLib，足够覆盖日常需求

**内容创作者**：Midjourney + Runway + Suno，覆盖图文视频

**程序员**：Cursor + Windsurf + Trae，免费方案已经很强

**企业用户**：ChatGPT Plus + Adobe全家桶 + Jasper

收藏本文，AI工具选型不再迷茫！`,
    date: "2025-01-15",
    category: "工具测评",
    tags: ["AI工具", "排行", "免费", "2025"],
    author: "QioAI",
    readTime: "8分钟",
    featured: true,
  },
  {
    slug: "midjourney-vs-stable-diffusion",
    title: "Midjourney vs Stable Diffusion：哪个AI绘画工具更适合你？",
    excerpt: "两大AI绘画工具全方位对比，从使用门槛、生成效果、成本、适用场景等维度帮你做出选择。",
    content: `## Midjourney vs Stable Diffusion：终极对比

想在2025年用AI做设计？先看完这篇再说。

### 一句话总结

- **Midjourney**：省心省力，效果惊艳，但需要付费
- **Stable Diffusion**：免费开源，可深度定制，但需要折腾

### 详细对比

| 对比项 | Midjourney | Stable Diffusion |
|--------|-----------|-----------------|
| 费用 | $10/月起 | 完全免费 |
| 上手难度 | 低 | 高 |
| 硬件要求 | 无（云端） | 需要GPU |
| 生成速度 | 快 | 取决于显卡 |
| 艺术风格 | 最强 | 依赖模型 |
| 本地部署 | ❌ | ✅ |
| 隐私性 | 差（云端） | 好（本地） |
| 中文支持 | 一般 | 好 |

### Midjourney适合谁？

✅ 设计师，需要快速出高质量图
✅ 不想折腾，追求省心
✅ 愿意为效果付费
✅ 需要商业授权

❌ 预算有限
❌ 有隐私要求
❌ 想深度定制

### Stable Diffusion适合谁？

✅ 想要免费无限使用
✅ 有中高端显卡（RTX 3060+）
✅ 想深度定制模型和插件
✅ 有隐私要求（本地部署）
✅ 电商卖家批量生成素材

❌ 没有GPU
❌ 不想折腾参数
❌ 追求极致省心

### 我的建议

**有预算 + 想省心 = Midjourney**

**有显卡 + 愿意折腾 + 想免费 = Stable Diffusion**

**两者都要 = 最强组合**

Midjourney出创意方向，SD做批量精细化生产，这是很多设计团队的标准流程。

### 国产替代方案

不想用国外工具？试试这些：
- **LibLib**：SD国内版，海量模型
- **通义万相**：阿里出品，免费
- **文心一格**：百度出品，中文友好`,
    date: "2025-01-20",
    category: "工具对比",
    tags: ["Midjourney", "Stable Diffusion", "AI绘画", "对比"],
    author: "QioAI",
    readTime: "6分钟",
    featured: true,
  },
  {
    slug: "ai-side-hustle-2025",
    title: "2025年用AI做副业：5个真实可行的赚钱方向",
    excerpt: "普通人如何在2025年利用AI工具赚钱？从内容创作到技术服务，整理了5个经过验证的低门槛副业方向。",
    content: `## 2025年AI副业：普通人真实可行的5个方向

很多人问：AI能赚钱吗？答案是能，但要用对方法。以下是我整理的5个经过验证的AI副业方向，适合普通人起步。

### 方向一：AI内容创作（头条号/公众号）

**怎么做**：用AI生成文章，发到头条号、公众号赚流量分成

**收益参考**：
- 0粉丝就有收益（头条微头条）
- 10万阅读 ≈ 100-200元
- 日更1篇，月入1000-3000元

**需要的工具**：
- Kimi或ChatGPT：写文章
- 头条号：发布平台

**关键点**：
- 选对赛道（娱乐八卦、情感故事、科技科普）
- 用AI写，但要有自己的风格
- 坚持日更才有积累

### 方向二：AI工具导航站（网站变现）

**怎么做**：建一个AI工具导航网站，接Google AdSense广告

**收益参考**：
- 日UV 3000 ≈ 月入 $100-200
- 日UV 10000 ≈ 月入 $500-1000

**需要的工具**：
- Next.js（建站）
- Vercel（免费托管）
- Cloudflare（域名+CDN）
- Google AdSense（广告）

**关键点**：
- 域名+服务器成本约100元/年
- 需要持续更新内容做SEO
- AdSense申请需要网站有一定内容

### 方向三：AI头像/壁纸定制

**怎么做**：用Midjourney或SD帮别人生成定制头像、壁纸

**收益参考**：
- 定制头像：50-200元/个
- 壁纸包：20-100元/套
- 闲鱼/小红书接单

**需要的工具**：
- Midjourney或Stable Diffusion
- 闲鱼/小红书账号

**关键点**：
- 要有审美，会调参数
- 小红书引流效果最好
- 批量生成压低成本

### 方向四：AI数字人口播视频

**怎么做**：用AI生成虚拟主播，做短视频带货或知识分享

**收益参考**：
- 带货视频：按佣金结算，热门商品月入数千
- 知识付费：课程分销，被动收入

**需要的工具**：
- D-ID或HeyGen（数字人）
- 剪映（剪辑）
- 抖音/视频号（发布）

**关键点**：
- 需要真人配音（可以用TTS工具）
- 选对赛道（知识分享、带货）
- 内容质量决定转化率

### 方向五：AI企业服务（卖给商家）

**怎么做**：帮实体店用AI做宣传物料、短视频

**收益参考**：
- 单店服务：200-500元/月
- 谈3-5家 = 月入1000-3000元

**需要的工具**：
- Kimi或ChatGPT：写文案
- 即梦/可灵：生成配图
- 剪映：做视频

**关键点**：
- 地推或朋友介绍找客户
- 提供打包服务（文案+图+视频）
- 每月收款，稳定现金流

### 哪个方向最适合你？

| 方向 | 启动成本 | 上手难度 | 收入潜力 | 推荐指数 |
|------|---------|---------|---------|---------|
| AI内容创作 | ★☆☆☆☆ | ★★☆☆☆ | ★★★☆☆ | ⭐⭐⭐⭐ |
| AI导航站 | ★★☆☆☆ | ★★★☆☆ | ★★★★☆ | ⭐⭐⭐⭐⭐ |
| AI头像定制 | ★☆☆☆☆ | ★★☆☆☆ | ★★★☆☆ | ⭐⭐⭐ |
| AI数字人 | ★★★☆☆ | ★★★★☆ | ★★★★☆ | ⭐⭐⭐ |
| AI企业服务 | ★☆☆☆☆ | ★★☆☆☆ | ★★★☆☆ | ⭐⭐⭐⭐ |

**个人推荐**：AI导航站 + AI内容创作双线并行，一个做被动收入（AdSense），一个做主动收入（流量分成）。`,
    date: "2025-02-01",
    category: "副业指南",
    tags: ["副业", "赚钱", "AI工具", "变现"],
    author: "QioAI",
    readTime: "10分钟",
    featured: true,
  },
  {
    slug: "free-ai-tools-no-limit",
    title: "2025年完全免费的AI工具清单（无需付费、无需排队）",
    excerpt: "整理了一份2025年仍然完全免费的AI工具清单，覆盖对话、绘画、编程、写作等场景，质量不打折扣。",
    content: `## 完全免费AI工具清单（2025年收藏版）

很多人抱怨AI工具都要钱，这份清单打破你的认知——以下这些工具，完全免费，质量也不差。

### AI对话助手（免费）

**Kimi（月之暗面）**
- 完全免费
- 支持20万字上下文
- 支持文件阅读、联网搜索
- 中文理解优秀
- 直达：kimi.moonshot.cn

**通义千问（阿里云）**
- 完全免费
- 中文能力强
- 开源版本可用
- 直达：tongyi.aliyun.com

**豆包（字节跳动）**
- 完全免费
- 语音对话流畅
- 响应速度快
- 直达：doubao.com

**文心一言（百度）**
- 免费版可用
- 中文创作能力强
- Ernie Bot

### AI编程（免费）

**Windsurf（Codeium）**
- 免费版功能完整
- 支持Flow AI
- 支持多语言
- 直达：codeium.com/windsurf

**Trae（字节跳动）**
- 完全免费
- 中文界面
- VS Code兼容
- 直达：trae.ai

**GitHub Copilot**
- 学生免费
- 教师免费
- 开源项目贡献者免费

### AI绘画（免费）

**Stable Diffusion（开源）**
- 完全免费
- 无限使用
- 本地部署
- 直达：stability.ai

**FLUX.1（开源）**
- 完全免费
- 效果超越SD
- 支持本地部署

**LibLib（国内）**
- 有免费积分
- 海量模型
- 在线生图
- 直达：liblib.art

### AI视频（免费额度）

**可灵AI（快手）**
- 有免费额度
- 效果惊艳
- 直达：klingai.com

**即梦AI（字节）**
- 有免费积分
- 国产精品
- 直达：jimeng.jianying.com

**Haiper AI**
- 免费额度够用
- 视频重绘强

### AI音频（免费）

**TTSMaker**
- 每周无限字符
- 50+语言
- 无需注册
- 直达：ttsmaker.com

**Adobe Podcast**
- 免费AI降噪
- 提升录音质量
- 直达：podcast.adobe.com

**Suno AI**
- 有免费额度
- 音乐生成
- 直达：suno.ai

### AI效率工具（免费）

**Perplexity**
- 有免费版
- 实时联网
- 有引用来源

**Kimi文档助手**
- 完全免费
- PDF分析
- 20万字上下文

**Notion Free**
- AI有免费试用
- 笔记+AI结合

### 免费工具使用建议

1. **对话助手**：主力用Kimi，备选通义千问和豆包
2. **AI编程**：Windsurf免费版完全够用
3. **AI绘画**：SD开源版最强，但需要显卡；LibLib在线版门槛低
4. **AI视频**：可灵AI免费额度先用着
5. **AI音频**：TTSMaker日常够用

收藏这个清单，不用花钱也能用上好AI！`,
    date: "2025-02-10",
    category: "资源推荐",
    tags: ["免费", "AI工具", "清单", "省钱"],
    author: "QioAI",
    readTime: "7分钟",
    featured: false,
  },
  {
    slug: "cursor-tutorial-beginners",
    title: "Cursor AI编程入门：VS Code升级指南",
    excerpt: "Cursor是基于VS Code的AI代码编辑器，比GitHub Copilot更强更好用。本文从零讲解如何用Cursor提升编程效率。",
    content: `## Cursor：从零开始用AI写代码

如果你还在用传统IDE写代码，Cursor能帮你效率提升3-5倍。本文是给完全小白的入门指南。

### 什么是Cursor？

Cursor是基于VS Code的AI代码编辑器，内置了GPT-4等大模型，可以：
- 智能补全代码
- 对话式编程（用自然语言描述需求，AI帮你写代码）
- 代码解释和调试
- 自动重构和优化

### 为什么选Cursor而不是Copilot？

| 功能 | Cursor | Copilot |
|------|--------|--------|
| 价格 | 免费版可用 | 必须付费 |
| 对话编程 | ✅ | ❌ |
| 多文件编辑 | ✅ | ❌ |
| 代码解释 | ✅ | ❌ |
| 中文支持 | ✅ | 一般 |

### 快速上手（5分钟）

**第一步：安装**
- 官网：cursor.sh
- 下载安装，和VS Code体验一样

**第二步：基础设置**
- 注册账号（免费）
- 选择配色和主题
- 关联项目文件夹

**第三步：开始使用**

方法一：代码补全
- 正常写代码，AI会自动给出补全建议
- Tab键接受建议，Esc拒绝

方法二：对话式编程
- Cmd/Ctrl+K 打开AI对话
- 输入自然语言描述你要的功能
- AI帮你写代码

方法三：代码解释
- Cmd/Ctrl+L 打开Composer
- 选中不理解的代码
- 问"这段代码是做什么的"

### 实用技巧

**1. 用中文提问**
Cursor支持中文，直接问"帮我写一个排序函数"，AI会生成Python/JavaScript代码。

**2. 批量修改**
选中多行代码，告诉AI"把这些都改成箭头函数"，一次搞定。

**3. 错误调试**
报错信息直接复制给AI，"为什么这个代码报错？"，AI帮你分析原因。

**4. 代码审查**
把代码发给AI，"帮我看看这个函数有什么问题"，AI给你改进建议。

### 适合的场景

✅ 写新功能（AI帮你生成基础代码）
✅ 读不懂的代码（AI帮你解释）
✅ 调试报错（AI帮你分析）
✅ 代码重构（AI帮你改写）
✅ 学习新语言（AI教你语法）

❌ 需要深入业务逻辑的代码（AI不理解你的业务）
❌ 需要访问本地资源的代码（AI无法操作文件）

### 免费版限制

- 免费版每月100次Advanced请求
- 基础补全和对话无限制
- 日常学习完全够用

**进阶版$20/月**：无限Advanced请求，适合专业开发者`,
    date: "2025-02-15",
    category: "教程指南",
    tags: ["Cursor", "AI编程", "教程", "编程效率"],
    author: "QioAI",
    readTime: "8分钟",
    featured: false,
  },
  {
    slug: "suno-ai-music-guide",
    title: "Suno AI音乐生成教程：如何用AI写出好听原创歌曲",
    excerpt: "Suno AI能根据文字描述生成完整歌曲，本文详细讲解如何用Suno创作高质量音乐，从注册到产出一站式指南。",
    content: `## Suno AI：从零开始用AI创作歌曲

Suno AI是2024年最火的AI工具之一，能根据你的文字描述或歌词，生成包含人声的完整歌曲。本文手把手教你用Suno做原创音乐。

### Suno是什么？

Suno AI是一家AI音乐初创公司，推出的产品能：
- 根据文字描述生成歌曲
- 支持自定义歌词
- 生成多种音乐风格
- 完全免费使用（有一定额度）

### 注册和使用

1. 访问 suno.ai
2. 用Google或Discord账号登录
3. 进入创作界面

### 如何创作第一首歌

**方式一：纯描述**
在输入框输入：
"Write a sad Chinese love song about missing someone far away, piano melody, emotional vocals"

Suno会自动生成歌词、旋律和人声。

**方式二：自定义歌词**
点击"Custom Mode"，输入你自己的歌词，选择风格，Suno帮你谱曲演唱。

### 音乐风格参考

**中文歌曲**：
- "Chinese pop ballad"
- "Mandarin rap with emotional beat"
- "Traditional Chinese folk song"

**英文歌曲**：
- "Lo-fi hip hop beat"
- "Indie rock anthem"
- "Jazz with saxophone solo"

**特殊风格**：
- "Epic cinematic trailer music"
- "Retro 80s synthwave"
- "Acoustic guitar folk song"

### 实用技巧

**1. 用Style of指定风格**
"Write a song in the style of Jay Chou" （周杰伦风格）
"Style of Taylor Swift" （泰勒·斯威夫特风格）

**2. 用Prompt控制情绪**
"A hopeful and uplifting song about new beginnings"
"An eerie dark ambient track with whispers"

**3. 生成变体**
不满意？点击"Retry"或"Extend"让Suno生成新版本。

### 版权说明（重要）

目前Suno生成的音乐：
- 可用于个人娱乐
- 商业用途政策仍在制定中
- 建议关注官方最新政策

### 适用场景

✅ 自娱自乐玩音乐
✅ 短视频BGM
✅ 灵感创作（先用AI生成再改进）
✅ 写歌入门学习

❌ 正式商业发行（版权政策未明确）
❌ 追求完美编曲

### 替代工具

- **Udio**：音质高，支持自定义歌词
- **udio.com**：新兴竞品，风格丰富

收藏本文，开始你的AI音乐创作之旅！`,
    date: "2025-02-20",
    category: "教程指南",
    tags: ["Suno", "AI音乐", "教程", "创作"],
    author: "QioAI",
    readTime: "9分钟",
    featured: false,
  },
  {
    slug: "ai-tools-for-productivity",
    title: "打工人必备：10个提升工作效率的AI工具",
    excerpt: "整理了10个真正能提升日常工作效率的AI工具，覆盖会议、写作、搜索、翻译等场景，上班族收藏必备。",
    content: `## 打工人AI工具箱：效率提升300%

每天加班到很晚？试试这10个AI工具，能让你的工作效率大幅提升。

### 一、会议效率

**1. Fathom（会议录音+AI总结）**
- 自动录制Zoom/Meet会议
- AI实时转录+翻译
- 自动生成摘要和行动项
- 免费版够用
- 直达：fathom.video

**2. 通义听悟（阿里）**
- 会议录音+转写
- 支持中文
- 免费使用
- 直达：tingwu.aliyun.com

### 二、写作助手

**3. Notion AI（笔记+AI）**
- 写文章、总结、润色
- 和笔记深度集成
- 适合知识管理
- 直达：notion.so

**4. Kimi（国产对话）**
- 写文案、改稿、总结
- 免费无限用
- 中文能力最强
- 直达：kimi.moonshot.cn

### 三、搜索研究

**5. Perplexity（AI搜索）**
- 替代百度/Google
- 有引用来源，可验证
- 实时联网
- 直达：perplexity.ai

**6. 秘塔AI搜索**
- 国产AI搜索
- 无广告
- 直达：metaso.cn

### 四、翻译工具

**7. DeepL**
- AI翻译
- 比Google翻译更自然
- 支持文档翻译
- 直达：deepl.com

**8. 沉浸式翻译**
- 浏览器插件
- 一键翻译整个网页
- 免费
- 直达：immersivetranslate.com

### 五、办公提效

**9. WPS AI**
- 内置AI助手
- 写文档、做表格、演示文稿
- 国产精品
- 直达：wps.cn

**10. Napkin（信息图）**
- 一键生成可视化图表
- 把文字变成精美信息图
- 适合PPT制作
- 直达：napkin.ai

### 一天的使用场景

**早上9点**：Perplexity搜索行业资讯，5分钟了解今日热点

**上午10点**：开会，Fathom自动录音+转文字

**中午**：用Napkin把报告数据做成图表，放进PPT

**下午2点**：写邮件，用Kimi润色，语气更专业

**下午4点**：用DeepL翻译国外竞品报告

**下班前**：Notion AI总结今日工作，写明日计划

### 我的每日AI工具组合

- **搜索**：秘塔AI搜索（国产直达）
- **对话写作**：Kimi（主力）
- **会议记录**：通义听悟
- **翻译**：沉浸式翻译插件
- **文档**：WPS AI

全部免费，效率翻倍。收藏这套组合，你的日常工作会轻松很多！`,
    date: "2025-03-01",
    category: "效率工具",
    tags: ["效率", "打工人", "AI工具", "办公"],
    author: "QioAI",
    readTime: "8分钟",
    featured: false,
  },
  {
    slug: "stable-diffusion-local-install",
    title: "Stable Diffusion本地部署教程：零基础上手指南",
    excerpt: "Stable Diffusion是免费开源的AI绘画工具，本文详细讲解如何在自己的电脑上部署SD，附显卡要求和推荐配置。",
    content: `## Stable Diffusion本地部署：从0到1完整教程

想免费无限使用AI绘画？Stable Diffusion是最好的选择。本文手把手教你部署到自己的电脑。

### 前置要求

**显卡要求（最低）**：
- NVIDIA显卡：至少6GB显存（RTX 3060以上推荐）
- AMD显卡：支持但效率低
- Intel显卡：部分支持

**显存与出图质量**：
- 6GB：512x512勉强，768x768困难
- 8GB：768x768流畅，1024x1024可行
- 12GB+：1024x1024流畅

**软件要求**：
- Windows 10/11
- Python 3.10+
- Git

### 部署方式选择

**方式一：秋叶整合包（推荐小白）**
- 下载即用，无需配置
- 界面友好
- 内置常用插件
- 百度搜索"秋叶SD整合包"

**方式二：ComfyUI（进阶用户）**
- 节点式工作流
- 更灵活
- 出图质量更高
- 学习曲线陡

**方式三：WebUI Forge（折中方案）**
- 界面友好
- 显存占用更低
- 性能和灵活性平衡

### 秋叶整合包安装步骤

1. **下载**：百度搜索"秋叶SD整合包"，下载最新版本（约10GB）
2. **解压**：解压到不含中文的路径（如D:\\SD）
3. **运行**：双击"A启动器.exe"
4. **等待**：首次运行会自动下载模型（约5GB）
5. **开始**：打开浏览器访问 http://127.0.0.1:7860

### 基础使用

**第一步：选择模型**
- 模型决定画风（写实/动漫/插画）
- 推荐新手下载：Realistic Vision、Anything V5

**第二步：输入Prompt**
- 正向提示词：你想要什么
- 反向提示词：你不想出现什么
- 示例：
  - 正向："1girl, long hair, beautiful eyes, sunset background"
  - 反向："low quality, bad anatomy, blurry"

**第三步：调整参数**
- Steps：20-30
- CFG Scale：7左右
- Sampler：DPM++ 2M Karras

**第四步：生成**

### 新手常见问题

**Q：出图全是黑图/紫图？**
A：检查提示词是否有冲突，或模型不兼容

**Q：出图速度慢？**
A：降低分辨率，或升级显卡

**Q：如何生成高清图？**
A：使用"高清修复"（Hires Fix）功能

**Q：中文插件？**
A：搜索安装"localization"插件，切换中文

### 推荐的优质模型

| 模型 | 风格 | 推荐场景 |
|------|------|---------|
| Realistic Vision | 写实 | 人像、产品 |
| Anything V5 | 动漫 | 二次元 |
| Dreamshaper | 艺术 | 概念设计 |
| SDXL | 通用 | 高质量 |

### 和Midjourney的对比

SD优势：
- 完全免费
- 本地部署无限制
- 可自定义模型

SD劣势：
- 需要硬件
- 上手有门槛
- 调参耗时

**结论**：有显卡就上SD，没显卡用Midjourney。`,
    date: "2025-03-05",
    category: "教程指南",
    tags: ["Stable Diffusion", "AI绘画", "本地部署", "教程"],
    author: "QioAI",
    readTime: "12分钟",
    featured: false,
  },
  {
    slug: "kimi-vs-chatgpt",
    title: "Kimi vs ChatGPT vs Claude：国产AI对话工具横评",
    excerpt: "Kimi、通义千问、豆包，国产AI现在有多强？和ChatGPT、Claude相比，国产AI有哪些优势和不足？一篇讲透。",
    content: `## 国产AI对话工具横评：Kimi、通义千问、豆包

2025年，国产AI已经不再是"追赶者"的身份。本文从实际体验出发，客观评价国产AI的真实水平。

### 一句话总结

- **ChatGPT**：综合最强，更新最快，但需要科学上网
- **Claude**：安全性最高，长文本处理最强
- **Kimi**：国产之光，中文体验好，免费无限制
- **通义千问**：开源友好，中文能力强
- **豆包**：日常对话流畅，语音体验好

### 详细对比

| 维度 | ChatGPT | Claude | Kimi | 通义千问 | 豆包 |
|------|---------|--------|------|---------|------|
| 中文能力 | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★★★☆ | ★★★★☆ |
| 长文本 | ★★★★☆ | ★★★★★ | ★★★★★ | ★★★★☆ | ★★★☆☆ |
| 代码能力 | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★★☆ | ★★★☆☆ |
| 免费程度 | ★★★☆☆ | ★★★★☆ | ★★★★★ | ★★★★★ | ★★★★★ |
| 国内访问 | ❌ | ❌ | ✅ | ✅ | ✅ |
| 联网搜索 | ✅ | ❌ | ✅ | ✅ | ✅ |
| 文件阅读 | ✅ | ✅ | ✅ | ✅ | ✅ |

### Kimi——国产首选

**优点**：
- 完全免费
- 支持20万字上下文（Claude支持10万）
- 中文理解能力强
- 支持文件阅读和联网搜索
- 不需要科学上网

**缺点**：
- 复杂推理不如GPT-4
- 无图像生成能力
- 无插件生态

**适合人群**：国内用户、不想付费、经常读长文的人

### 通义千问——开源友好

**优点**：
- 完全免费
- 开源版本可用（Qwen系列）
- 中文能力强
- 阿里云生态集成

**缺点**：
- 对话产品不如Kimi完善
- 长文本能力有限
- 创意写作一般

**适合人群**：开发者、中文项目、阿里云用户

### 豆包——日常助手

**优点**：
- 完全免费
- 语音对话体验流畅
- 响应速度快
- 界面简洁

**缺点**：
- 复杂任务能力有限
- 长文本处理弱
- 深度分析不够

**适合人群**：日常问答、语音交互、轻度使用

### 实际测试

**测试1：写文章**
- Kimi：写得好，中文流畅，结构清晰 ⭐⭐⭐⭐⭐
- 通义千问：还行，但有时有翻译腔 ⭐⭐⭐⭐
- 豆包：基础可用，深度一般 ⭐⭐⭐

**测试2：读长文**
- Kimi：读50页PDF，总结准确 ⭐⭐⭐⭐⭐
- 通义千问：读长文有时断档 ⭐⭐⭐
- 豆包：不适合长文 ⭐⭐

**测试3：代码**
- ChatGPT：最强 ⭐⭐⭐⭐⭐
- Claude：好，有安全性 ⭐⭐⭐⭐
- Kimi：日常够用 ⭐⭐⭐⭐
- 通义千问：基础可用 ⭐⭐⭐

### 我的推荐

**日常使用**：Kimi（免费、中文好、功能全）

**深度工作**：ChatGPT Plus（最强，但需要付费+科学上网）

**代码场景**：Cursor内置Claude（免费+好用）

**开发项目**：通义千问开源版（免费+可本地部署）

**轻量对话**：豆包（速度快、界面好）`,
    date: "2025-03-10",
    category: "工具对比",
    tags: ["Kimi", "ChatGPT", "Claude", "对比", "国产AI"],
    author: "QioAI",
    readTime: "9分钟",
    featured: false,
  },
  {
    slug: "ai-image-generation-prompts",
    title: "AI绘画提示词大全：Midjourney和SD通用技巧",
    excerpt: "写好提示词是AI绘画的关键。本文整理了完整的提示词写法教程，包含中英文模板和常用参数说明。",
    content: `## AI绘画提示词完整指南

"为什么别人用Midjourney生成的图那么好看，你生成的像涂鸦？"——答案就在提示词里。

### 提示词基础结构

一个好的AI绘画提示词 = **主体 + 风格 + 光线 + 构图 + 参数**

**示例**：
"A beautiful young woman sitting in a cafe, soft natural lighting, shot from above, photo realistic, 8k, detailed --ar 3:4 --v 6"

翻译：美丽的年轻女性坐在咖啡馆，自然光，从上方拍摄，写实风格，8K高清，详细

### 主体描述

**人物**：
- 1girl / 1boy（一个人物）
- beautiful woman / handsome man
- age描述：young girl, middle-aged man, elderly woman
- 动作：sitting, standing, walking, running

**面部细节**：
- beautiful eyes, high cheekbones
- sharp jawline, soft smile
- 长相描述：Western face, Asian face, African features

**服装**：
- white dress, black suit, casual clothes
- 风格：vintage style, modern fashion, traditional clothing

### 风格关键词

**摄影风格**：
- photo realistic（写实）
- portrait photography（人像摄影）
- street photography（街拍）
- editorial photography（杂志风）

**艺术风格**：
- oil painting（油画）
- watercolor（水彩）
- anime style（动漫风）
- cyberpunk（赛博朋克）
- impressionist（印象派）
- art nouveau（新艺术风格）

**质感**：
- detailed, hyper detailed（细节丰富）
- 8k, 4k（高清）
- masterpiece（杰作）
- volumetric lighting（体积光）
- subsurface scattering（次表面散射）

### 光线和氛围

**光线**：
- golden hour（日落金光线）
- soft natural lighting（柔和自然光）
- dramatic lighting（戏剧光）
- neon lighting（霓虹光）
- cinematic lighting（电影光）

**氛围**：
- moody, atmospheric（氛围感）
- dreamy, ethereal（梦幻）
- dark, dramatic（暗黑戏剧）
- warm, cozy（温暖舒适）
- cold, lonely（冷寂）

### 构图和视角

**视角**：
- from above（俯视）
- from below（仰视）
- eye level（平视）
- close-up（特写）
- wide shot（广角）

**构图**：
- rule of thirds（三分法）
- centered（中心构图）
- dynamic angle（动态角度）
- shallow depth of field（浅景深）

### Midjourney专属参数

| 参数 | 说明 | 示例 |
|------|------|------|
| --ar 3:4 | 画面比例 | --ar 16:9 |
| --v 6 | 模型版本 | --v 6 |
| --niji 6 | 动漫模式 | --niji 6 |
| --s 200 | 风格化程度 | --s 100-1000 |
| --q 2 | 质量 | --q 0.25-2 |
| --style raw | 原始风格 | --style raw |
| --no xxx | 排除元素 | --no people |

### Stable Diffusion专属参数

| 参数 | 说明 | 推荐值 |
|------|------|-------|
| Steps | 采样步数 | 20-30 |
| CFG Scale | 提示词权重 | 7-9 |
| Sampler | 采样器 | DPM++ 2M Karras |
| Clip Skip | 文本理解深度 | 1-2 |

### 常用提示词模板

**人像模板**：
"portrait photo of [描述人物], [光效], [背景], [风格], shot on [相机], 8k, hyper detailed"

**风景模板**：
"[场景描述], [光效], [时间], [风格], cinematic composition, 8k, detailed"

**产品模板**：
"product photography of [产品], [材质], [光效], [背景], studio lighting, white background, commercial photography"

### 中文转英文小技巧

很多工具支持中文，但英文效果更好。常用翻译：
- 美女 → beautiful woman
- 梦幻 → dreamy, ethereal
- 质感 → detailed, hyper detailed
- 高级感 → premium, luxury
- 氛围感 → atmospheric, moody

收藏这篇，下次出图不再翻车！`,
    date: "2025-03-15",
    category: "教程指南",
    tags: ["Midjourney", "Stable Diffusion", "提示词", "教程"],
    author: "QioAI",
    readTime: "11分钟",
    featured: false,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured);
}

export function getRecentPosts(limit = 5): BlogPost[] {
  return [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category);
}
