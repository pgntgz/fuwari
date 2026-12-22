import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, "../src/data/aa-leaderboard.json");
const API_BASE = "https://artificialanalysis.ai/api/v2/language/models/free";
const TOP_N = 15;

/**
 * Strip trailing reasoning/fallback tags so each base model keeps only its highest score.
 * e.g. "Claude Opus 5.6 (Max, Default Fallback)" -> "Claude Opus 5.6"
 */
function getBaseModelName(name) {
	return name.replace(/\s*\([^)]*\)\s*$/, "").trim();
}

async function fetchAllModels(apiKey) {
	let page = 1;
	const all = [];
	let version = null;

	while (true) {
		const url = `${API_BASE}?page=${page}`;
		const res = await fetch(url, {
			headers: { "x-api-key": apiKey },
			signal: AbortSignal.timeout(15000),
		});
		if (!res.ok) {
			throw new Error(`AA API returned HTTP ${res.status} on page ${page}`);
		}
		const json = await res.json();
		version = json.intelligence_index_version ?? version;
		if (Array.isArray(json.data)) {
			all.push(...json.data);
		}
		if (!json.pagination?.has_more) break;
		page += 1;
	}

	return { version, all };
}

function buildSnapshot({ version, all }) {
	const scored = all.filter(
		(m) => typeof m.evaluations?.artificial_analysis_intelligence_index === "number",
	);

	// Deduplicate by base model name, keeping the highest-scoring variant
	const bestByModel = new Map();
	for (const m of scored) {
		const baseName = getBaseModelName(m.name);
		const score = m.evaluations.artificial_analysis_intelligence_index;
		const prev = bestByModel.get(baseName);
		if (!prev || score > prev.score) {
			bestByModel.set(baseName, {
				name: baseName,
				fullName: m.name,
				creator: m.model_creator?.name ?? "Unknown",
				color: m.model_creator?.color ?? "#64748b",
				score: Number(score.toFixed(1)),
				coding:
					typeof m.evaluations?.artificial_analysis_coding_index === "number"
						? Number(m.evaluations.artificial_analysis_coding_index.toFixed(1))
						: null,
				agentic:
					typeof m.evaluations?.artificial_analysis_agentic_index === "number"
						? Number(m.evaluations.artificial_analysis_agentic_index.toFixed(1))
						: null,
				inputPrice: m.pricing?.price_1m_input_tokens ?? null,
				outputPrice: m.pricing?.price_1m_output_tokens ?? null,
				releaseDate: m.release_date ?? null,
			});
		}
	}

	const topModels = [...bestByModel.values()]
		.sort((a, b) => b.score - a.score)
		.slice(0, TOP_N);

	const today = new Date().toISOString().slice(0, 10);

	return {
		source: "https://artificialanalysis.ai/leaderboards/models",
		version: version != null ? String(version) : "unknown",
		updatedAt: today,
		totalModels: all.length,
		scoredModels: scored.length,
		models: topModels,
	};
}

async function main() {
	const apiKey = process.env.AA_API_KEY?.trim();
	const hasExisting = fs.existsSync(OUTPUT_PATH);

	if (!apiKey) {
		if (hasExisting) {
			console.log("[aa-leaderboard] AA_API_KEY not set; using existing snapshot.");
		} else {
			console.warn(
				"[aa-leaderboard] AA_API_KEY not set and no snapshot found; skipping.",
			);
		}
		return;
	}

	try {
		const raw = await fetchAllModels(apiKey);
		const snapshot = buildSnapshot(raw);
		fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
		fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
		console.log(
			`[aa-leaderboard] Updated snapshot (v${snapshot.version}, ${snapshot.models.length} models, ${snapshot.updatedAt}).`,
		);
	} catch (err) {
		console.warn(
			`[aa-leaderboard] Failed to refresh leaderboard (${err instanceof Error ? err.message : String(err)}); keeping existing snapshot.`,
		);
	}
}

main();
