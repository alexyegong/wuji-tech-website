# 国际版官网一流化改进计划

> 面向 `wuji-tech-website` 的国际化产品、品牌、体验与工程质量升级方案。

**目标：** 将现有英文入口从“中文站翻译版”升级为面向全球用户的可信、清晰、可转化、可持续运营的国际官网。

**现状判断：** 当前项目是 Next.js 16 静态导出站点，已有 `/en` 导航意图和中英文博客筛选逻辑，但 `src/app` 尚未形成独立的 `[locale]` 路由树；主要页面仍以中文硬编码为主，国际版的 SEO、内容架构、信任体系和转化路径尚未闭环。

**设计方向：** 采用“医疗科技可信度 + 高端研究型品牌 + 克制的东方系统美学”。参考 Stripe/Apple 的信息层级、Linear 的精确交互和 IBM 的企业可信度，不复制任何单一品牌。

**技术基线：** Next.js 16 App Router、静态导出、Tailwind CSS v4、TypeScript、现有 Markdown/ReactMarkdown 内容系统、Cloudflare Pages。

---

## 一、成功标准

### 品牌与内容
- 3 秒内说明：我们是谁、解决什么问题、服务谁、下一步是什么。
- 英文版本不再逐句翻译中文，而是采用自然、克制、符合国际健康科技语境的英文文案。
- 明确区分：研究方法、健康管理、设备能力、临床医疗；禁止未经证实的治疗或疗效承诺。
- “三维框架”固定译为 `Three-Dimensional Framework`；“数字中医减熵系统”统一为 `Digital TCM Entropy-Reduction System`，建立术语表并全站复用。

### 体验与转化
- 首页首屏包含单一主 CTA，次 CTA 指向方法论或产品证据。
- 面向三类访客分别提供路径：Research & Partnerships、Clinics & Wellness Providers、Individuals & Families。
- 每个产品/服务页都具备：适用对象、核心能力、使用流程、边界声明、证据/数据来源、联系入口。
- 移动端、键盘导航、焦点状态、对比度和 reduced-motion 均达到可发布标准。

### 工程与运营
- `/en`、`/en/about`、`/en/products`、`/en/blog`、`/en/contact` 均可静态构建并直接访问。
- 每个英文页面拥有独立 title、description、Open Graph、canonical、`hreflang` 和 sitemap 条目。
- 英文页面不得出现中文硬编码、缺失翻译 key、错误链接或中文图片文字。
- 构建、链接检查、关键页面视觉验收、生产域名验证全部通过。

---

## 二、分阶段实施路线

### Phase 0：基线审计与内容冻结

**输出：** `docs/international-site/content-inventory.md`、`docs/international-site/terminology.md`、当前站点截图与问题清单。

1. 审计现有首页、关于、产品、博客、联系页面的文案、图片、链接和 metadata。
2. 记录所有中文硬编码、现有英文内容、待翻译博客和不可直接对外的内部信息。
3. 建立英文术语表、禁用表述、医疗合规表述和品牌语气指南。
4. 对国际版首期范围做减法：优先首页、方法论、核心产品、研究/证据、联系；不把所有内部业务资料直接公开。
5. 建立验收基线：当前构建、页面 HTTP、移动端截图、Lighthouse/axe 检查。

**验收：** 产品、品牌、技术和合规边界均有书面版本；后续开发不再依赖临时翻译。

### Phase 1：信息架构与国际版路由

**建议结构：**

```text
src/app/[locale]/layout.tsx
src/app/[locale]/page.tsx
src/app/[locale]/about/page.tsx
src/app/[locale]/products/page.tsx
src/app/[locale]/research/page.tsx
src/app/[locale]/blog/page.tsx
src/app/[locale]/blog/[slug]/page.tsx
src/app/[locale]/contact/page.tsx
src/messages/zh.json
src/messages/en.json
src/lib/i18n/config.ts
src/lib/i18n/get-messages.ts
```

1. 将现有页面迁移到 locale 路由，支持 `zh` 与 `en` 静态生成。
2. 在 `generateStaticParams` 中明确生成两种语言，避免依赖运行时路由重写。
3. 语言切换必须保留当前页面对应路径，而不是所有页面跳回首页。
4. 用消息资源替代组件内的 `isEn ? ... : ...` 条件文案。
5. 为博客建立按语言的 slug、标题、摘要和相关文章链接策略。
6. 增加 404、语言回退和未知 locale 的明确行为。

**验收：** 两种语言路由均能独立 `npm run build`；切换语言不丢失上下文；页面源代码不残留 locale 判断式文案。

### Phase 2：品牌叙事与页面重构

**国际首页建议顺序：**

1. Hero：`Restoring order to complex health data.` 或经内容审查后的最终主张；说明 AI、biological signals 与 TCM framework 的关系。
2. Trust strip：研究方法、数据治理、合作类型、免责声明入口；不先堆未经证实的宏大数字。
3. Three-Dimensional Framework：Material / Information-Energy / Consciousness，用国际用户能理解的解释连接东方理论与现代数据系统。
4. Closed-loop workflow：Sense → Interpret → Personalize → Review。
5. Use cases：Sleep recovery、chronic-condition support、professional wellness/clinical collaboration，避免直接宣称治愈。
6. Evidence & methodology：数据来源、验证方式、局限和持续研究计划。
7. Products：按用户任务而不是内部产品名称组织。
8. CTA：Request a briefing / Explore the methodology / Contact the team。

**页面要求：**
- About：团队使命、技术边界、研究态度、合作方式。
- Products：每个产品提供“谁适合、怎么工作、输出什么、不能替代什么”。
- Research：集中承载方法论、参考资料、数据治理、HL7 FHIR/互操作性叙事（如确有实现依据）。
- Blog：国际读者可按 Sleep、Metabolic Health、Digital TCM、Evidence 分类；显示阅读时间和来源。
- Contact：按合作目的分流，减少泛化表单；明确隐私与回复预期。

### Phase 3：视觉系统与交互质量

1. 建立 DESIGN.md 或等价 token：颜色、字号、间距、圆角、阴影、断点、动效。
2. 主色采用深森林绿/墨黑/暖金作为克制点缀，确保 WCAG AA 对比度；避免“伪医疗绿色模板”视觉。
3. 使用高质量真实场景图、可解释的数据图和独立 SVG/PNG；禁止装饰性 AI 人体、脑部、DNA 图片堆砌。
4. 统一按钮、卡片、徽章、表格、引用、数据指标和免责声明组件。
5. 添加 hover/focus/active/disabled 状态；动效仅服务于层级和反馈，支持 `prefers-reduced-motion`。
6. 重点验收 1440px、1024px、768px、390px 四个视口。

### Phase 4：SEO、性能、可访问性与安全

1. 为每个 locale 页面生成独立 metadata、canonical、Open Graph 图片和 `hreflang`。
2. 生成 sitemap、robots.txt、favicon、manifest；检查英文 URL 是否稳定、可分享、无中文内部路径。
3. 图片转 WebP/AVIF（保留必要原图），明确尺寸与 alt；避免首屏大图阻塞加载。
4. 首屏目标：LCP < 2.5s、CLS < 0.1、INP < 200ms（以真实部署测量为准）。
5. 使用 axe/Lighthouse/键盘测试；所有交互元素有可读名称，表单具备 label 与错误提示。
6. 表单和联系信息不暴露密钥、内部 API、内部路径或不必要的个人信息。
7. 医疗内容加统一 disclaimer；建立 claims review 清单，所有数据必须能回溯到来源。

### Phase 5：内容生产与国际发布

1. 首发英文内容控制在 6–10 篇高质量文章，而非机械翻译全部中文博客。
2. 每篇文章包含摘要、作者/团队、更新时间、阅读时间、参考来源、免责声明和相关文章。
3. 采用“研究解释 + 用户问题 + 可执行建议”的结构；避免夸张标题和绝对疗效。
4. 为首页、产品、方法论页面准备社交分享图和邮件/社媒摘要。
5. 先部署 preview，完成英文母语审校、合规审校、链接检查和视觉验收，再进入 production。

### Phase 6：发布后优化与持续进化

1. 每周检查 Search Console、404、核心页面性能、表单转化和语言切换错误。
2. 每月进行一次英文内容质量复盘：自然度、证据密度、用户问题覆盖、重复率。
3. 用真实访问数据决定下一批页面，不凭主观堆功能。
4. 建立 A/B 测试候选：Hero 主张、CTA、信任模块顺序、产品信息层级；一次只验证一个变量。
5. 将经过验证的内容模式和部署/验收流程沉淀为可复用技能。

---

## 三、建议优先级

### P0：不完成不发布
- 独立 locale 路由和完整英文页面。
- 英文内容重写与术语统一。
- 医疗/健康 claims 审核与免责声明。
- SEO metadata、canonical、hreflang、sitemap。
- 移动端、可访问性、链接和静态构建验证。

### P1：决定是否达到一流水平
- Research/Evidence 页面。
- 清晰的三类访客转化路径。
- 高质量图像与数据可视化。
- 性能预算、结构化数据、内容运营机制。
- 真实用户/英文母语者审校。

### P2：发布后持续提升
- 多地区内容变体。
- Newsletter、白皮书下载、合作伙伴入口。
- 分析看板与 A/B 测试。
- 站内搜索、内容推荐和个性化体验。

---

## 四、开发任务拆分

1. 记录当前 git 状态并建立独立工作分支（不覆盖用户已有修改）。
2. 创建国际版内容审计和术语表。
3. 迁移 locale 路由并补齐静态参数。
4. 抽离中英文消息资源，清理硬编码文案。
5. 重写英文首页与 Header/Footer。
6. 重构英文 About/Products/Research/Contact 页面。
7. 建立 metadata、sitemap、robots 与 Open Graph。
8. 优化视觉 token、响应式布局与无障碍状态。
9. 补齐首发英文博客与独立图表资源。
10. 运行 lint、build、链接检查、Lighthouse/axe 和四视口视觉验收。
11. Preview 部署验证，通过后再走 Production 发布。

每个任务完成后都要保留真实验证结果；不以“页面能返回 200”作为唯一成功标准。

---

## 五、发布门禁

- [ ] 英文页面无中文硬编码或缺失 key
- [ ] 所有链接可访问，语言切换保持上下文
- [ ] build 与 lint 通过
- [ ] metadata/hreflang/canonical/sitemap 正确
- [ ] 移动端无横向滚动，键盘可完成主要流程
- [ ] WCAG AA 关键项通过
- [ ] 首屏性能达到预算或记录明确例外
- [ ] 健康相关表述完成 claims review
- [ ] Preview 页面已截图并人工验收
- [ ] Production 域名内容已回读验证
- [ ] 发布后监控与回滚路径已准备
