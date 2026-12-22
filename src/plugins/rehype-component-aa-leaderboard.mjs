/// <reference types="mdast" />
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { h } from "hastscript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.resolve(__dirname, "../data/aa-leaderboard.json");

function loadSnapshot() {
	try {
		const raw = fs.readFileSync(SNAPSHOT_PATH, "utf8");
		return JSON.parse(raw);
	} catch {
		return null;
	}
}

function formatPrice(input, output) {
	if (input == null || output == null) return "—";
	return `$${input}/$${output}`;
}

/**
 * Renders the Artificial Analysis Intelligence Index leaderboard at build time.
 * Usage in Markdown: ::aa-leaderboard
 */
export function AALeaderboardComponent(_properties, children) {
	if (Array.isArray(children) && children.length !== 0) {
		return h(
			"div",
			{ class: "hidden" },
			'Invalid directive. ("aa-leaderboard" directive must be leaf type "::aa-leaderboard")',
		);
	}

	const data = loadSnapshot();
	if (!data || !Array.isArray(data.models) || data.models.length === 0) {
		return h("blockquote", {}, [
			h("p", {}, [
				"Artificial Analysis LLM 智能指数排行榜：",
				h(
					"a",
					{
						href: "https://artificialanalysis.ai/leaderboards/models",
						target: "_blank",
						rel: "noopener noreferrer",
					},
					"artificialanalysis.ai/leaderboards/models",
				),
			]),
		]);
	}

	const maxScore = Math.max(...data.models.map((m) => m.score), 1);

	const style = h(
		"style",
		{},
		`
.aa-lb-card {
	margin: 1.5rem 0;
	padding: 1.15rem 1.25rem 0.9rem;
	border-radius: 0.9rem;
	border: 1px solid var(--line-divider);
	background: var(--card-bg);
	font-size: 0.875rem;
	line-height: 1.4;
}
.aa-lb-header {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 0.5rem;
	margin-bottom: 0.9rem;
	padding-bottom: 0.65rem;
	border-bottom: 1px dashed var(--line-divider);
}
.aa-lb-title {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	font-weight: 700;
	font-size: 1rem;
}
.aa-lb-badge {
	display: inline-block;
	padding: 0.1rem 0.45rem;
	border-radius: 0.4rem;
	font-size: 0.72rem;
	font-weight: 600;
	background: color-mix(in srgb, var(--primary) 18%, transparent);
	color: var(--primary);
}
.aa-lb-link {
	font-size: 0.78rem;
	text-decoration: none;
	border-bottom: 1px dashed currentColor;
	opacity: 0.8;
}
.aa-lb-link:hover {
	opacity: 1;
}
.aa-lb-rows {
	display: flex;
	flex-direction: column;
	gap: 0.55rem;
}
.aa-lb-row {
	display: grid;
	grid-template-columns: 1.6rem minmax(0, 1.35fr) minmax(0, 1.5fr) auto;
	align-items: center;
	gap: 0.55rem;
}
.aa-lb-rank {
	font-variant-numeric: tabular-nums;
	font-size: 0.78rem;
	font-weight: 700;
	opacity: 0.55;
	text-align: right;
}
.aa-lb-model {
	min-width: 0;
	display: flex;
	flex-direction: column;
}
.aa-lb-name {
	font-weight: 600;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.aa-lb-meta {
	font-size: 0.72rem;
	opacity: 0.6;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.aa-lb-bar-wrap {
	position: relative;
	height: 0.62rem;
	border-radius: 999px;
	background: color-mix(in srgb, currentColor 10%, transparent);
	overflow: hidden;
}
.aa-lb-bar {
	height: 100%;
	border-radius: 999px;
	background: var(--aa-color, var(--primary));
}
.aa-lb-bar.is-dark-brand {
	background: #334155;
}
:root.dark .aa-lb-bar.is-dark-brand {
	background: #94a3b8;
}
.aa-lb-stats {
	display: flex;
	align-items: baseline;
	gap: 0.5rem;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
}
.aa-lb-score {
	font-weight: 700;
	min-width: 2.2rem;
	text-align: right;
}
.aa-lb-price {
	font-size: 0.72rem;
	opacity: 0.55;
	min-width: 4.1rem;
	text-align: right;
}
.aa-lb-footer {
	margin-top: 0.85rem;
	padding-top: 0.55rem;
	border-top: 1px dashed var(--line-divider);
	font-size: 0.72rem;
	opacity: 0.6;
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 0.4rem;
}
@media (max-width: 640px) {
	.aa-lb-row {
		grid-template-columns: 1.4rem minmax(0, 1fr) auto;
	}
	.aa-lb-bar-wrap {
		grid-column: 2 / 4;
		margin-top: -0.2rem;
		margin-bottom: 0.15rem;
	}
	.aa-lb-price {
		display: none;
	}
}
`,
	);

	const rows = data.models.map((m, idx) => {
		const pct = Math.max(8, (m.score / maxScore) * 100).toFixed(1);
		const isDarkBrand = /^#(0|1|2)/i.test(String(m.color || ""));
		return h("div", { class: "aa-lb-row" }, [
			h("div", { class: "aa-lb-rank" }, String(idx + 1)),
			h("div", { class: "aa-lb-model" }, [
				h("div", { class: "aa-lb-name", title: m.fullName || m.name }, m.name),
				h("div", { class: "aa-lb-meta" }, m.creator),
			]),
			h("div", { class: "aa-lb-bar-wrap" }, [
				h("div", {
					class: isDarkBrand ? "aa-lb-bar is-dark-brand" : "aa-lb-bar",
					style: `width:${pct}%;--aa-color:${m.color || "var(--primary)"};`,
				}),
			]),
			h("div", { class: "aa-lb-stats" }, [
				h("span", { class: "aa-lb-score" }, m.score.toFixed(1)),
				h(
					"span",
					{ class: "aa-lb-price", title: "输入 / 输出价格（每 1M tokens）" },
					formatPrice(m.inputPrice, m.outputPrice),
				),
			]),
		]);
	});

	return h("div", { class: "aa-lb-card", "data-pagefind-ignore": true }, [
		style,
		h("div", { class: "aa-lb-header" }, [
			h("div", { class: "aa-lb-title" }, [
				"Artificial Analysis LLM 智能指数 Top " + data.models.length,
				h("span", { class: "aa-lb-badge" }, `v${data.version}`),
			]),
			h(
				"a",
				{
					class: "aa-lb-link",
					href: data.source || "https://artificialanalysis.ai/leaderboards/models",
					target: "_blank",
					rel: "noopener noreferrer",
				},
				"查看官方完整榜单 ↗",
			),
		]),
		h("div", { class: "aa-lb-rows" }, rows),
		h("div", { class: "aa-lb-footer" }, [
			h(
				"span",
				{},
				`数据更新于 ${data.updatedAt}（按每个模型最高分去重，共评估 ${data.scoredModels} / ${data.totalModels} 个模型）`,
			),
			h("span", {}, "站点构建时自动同步 · 价格单位 USD/1M"),
		]),
	]);
}
