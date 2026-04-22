// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://awesome.tryopenclaw.asia',
	integrations: [
		starlight({
			title: '🦞 Awesome OpenClaw Tutorial',
			// 中文为默认语言（单语言模式）
			defaultLocale: 'root',
			locales: {
				root: {
					label: '简体中文',
					lang: 'zh-CN',
				},
			},
			// 社交链接
			social: [],
			// 自定义 CSS —— 全局动画与主题
			customCss: [
				'@fontsource/noto-sans-sc/400.css',
				'@fontsource/noto-sans-sc/700.css',
				'@fontsource/space-grotesk/400.css',
				'@fontsource/space-grotesk/600.css',
				'@fontsource/space-grotesk/700.css',
				'@fontsource/jetbrains-mono/400.css',
				'./src/styles/custom.css',
			],
			// 组件覆盖 —— 注入阅读进度条和滚动动画、自定义顶栏导航
			components: {
				Head: './src/components/CustomHead.astro',
				SiteTitle: './src/components/CustomSiteTitle.astro',
			},
			// 页头操作
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'keywords',
						content: 'OpenClaw, 教程, AI, 自动化, 超级个体, 中文教程',
					},
				},
			],
			// ===== 完整侧边栏导航 =====
			sidebar: [
				// ── 快速开始 ──
				{
					label: '🚀 快速开始',
					items: [
						{ label: '一键部署教程', slug: 'guides/quick-deploy' },
					],
				},
				// ── 第一部分：零基础入门 ──
				{
					label: '📖 第一部分：零基础入门',
					items: [
						{ label: '第1章：认识 OpenClaw', slug: 'basics/01-introduction' },
						{ label: '第2章：快速部署', slug: 'basics/02-installation' },
						{ label: '第3章：快速上手', slug: 'basics/03-quick-start' },
					],
				},
				// ── 第二部分：核心功能 ──
				{
					label: '🔥 第二部分：核心功能',
					items: [
						{ label: '第4章：文件管理', slug: 'core/04-file-management' },
						{ label: '第5章：知识库', slug: 'core/05-knowledge-management' },
						{ label: '第6章：日程管理', slug: 'core/06-schedule-management' },
						{ label: '第7章：自动化工作流', slug: 'core/07-automation-workflow' },
					],
				},
				// ── 第三部分：进阶技能 ──
				{
					label: '💎 第三部分：进阶技能',
					items: [
						{ label: '第8章：Skills 扩展', slug: 'advanced/08-skills-extension' },
						{ label: '第9章：多平台集成', slug: 'advanced/09-multi-platform-integration' },
						{ label: '第10章：API 集成', slug: 'advanced/10-api-integration' },
						{ label: '第11章：高级配置', slug: 'advanced/11-advanced-configuration' },
					],
				},
				// ── 第四部分：实战案例 ──
				{
					label: '🎯 第四部分：实战案例',
					items: [
						{ label: '第12章：5类人群实战', slug: 'cases/12-personal-productivity' },
						{ label: '第13章：高级自动化', slug: 'cases/13-advanced-automation' },
						{ label: '第14章：创意应用', slug: 'cases/14-creative-applications' },
						{ label: '第15章：超级个体', slug: 'cases/15-solo-entrepreneur-cases' },
					],
				},
				// ── 附录 ──
				{
					label: '📚 附录',
					collapsed: true,
					items: [
						{ label: 'A. 命令速查表', slug: 'appendix/a-command-reference' },
						{ label: 'B. Skills 必装目录', slug: 'appendix/b-skills-catalog' },
						{ label: 'C. API 对比', slug: 'appendix/c-api-comparison' },
						{ label: 'D. 社区资源', slug: 'appendix/d-community-resources' },
						{ label: 'E. 常见问题', slug: 'appendix/e-common-problems' },
						{ label: 'F. 最佳实践', slug: 'appendix/f-best-practices' },
						{ label: 'G. 链接校验', slug: 'appendix/g-links-validation' },
						{ label: 'H. 配置模板', slug: 'appendix/h-config-templates' },
						{ label: 'I. 思考题答案', slug: 'appendix/i-thinking-questions' },
						{ label: 'J. 飞书清单', slug: 'appendix/j-feishu-checklist' },
						{ label: 'K. API 密钥配置', slug: 'appendix/k-api-key-config' },
						{ label: 'L. 配置文件结构', slug: 'appendix/l-config-file-structure' },
						{ label: 'M. 搜索指南', slug: 'appendix/m-search-guide' },
						{ label: 'N. Skills 生态', slug: 'appendix/n-skills-ecosystem' },
					],
				},
			],
		}),
	],
});
