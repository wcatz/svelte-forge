import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

const POOL_BECH32 = 'pool1eqj3dzpkcklc2r0v8pt8adrhrshq8m4zsev072ga7a52uj5wv5c';
const VRM_SITE = 795973;
const VRM_SHARE_TOKEN = '80e0d4ad';
const CACHE_TTL_MS = 45_000;
const SHELLEY_EP208_SLOT = 4_492_800;
const SHELLEY_EP208_UNIX = 1_596_059_091;

let vrmJwt = { token: null, expMs: 0 };
let telemetryCache = { tsMs: 0, data: null };
let inflightPromise = null;

// Immutable historical VRF leader-schedule counts & assigned epoch slots for completed epochs
const SCHEDULE_CACHE = new Map([
	[667, { scheduled: 7, ideal: 9.27, slots: null }],
	[668, { scheduled: 3, ideal: 9.29, slots: [13661, 135876, 220520] }],
	[669, { scheduled: 4, ideal: 9.3, slots: [8719, 252705, 276447, 377277] }],
	[
		670,
		{
			scheduled: 13,
			ideal: 9.02,
			slots: [21997, 23841, 36243, 60665, 61836, 184808, 209458, 217100, 258944, 262528, 327643, 400170, 407941]
		}
	],
	[671, { scheduled: 6, ideal: 8.91, slots: [12605, 74548, 110888, 156271, 177541, 312041] }],
	[
		672,
		{
			scheduled: 15,
			ideal: 8.88,
			slots: [11366, 14254, 16734, 30167, 100813, 109850, 158938, 190081, 194309, 321918, 338875, 340153, 408165, 413286, 423681]
		}
	],
	[673, { scheduled: 8, ideal: 8.95, slots: [35556, 77555, 247253, 369593, 370210, 385434, 406309, 409371] }],
	[674, { scheduled: 6, ideal: 8.91, slots: [79164, 215318, 216191, 219433, 353002, 379174] }],
	[675, { scheduled: 10, ideal: 8.93, slots: [10873, 59960, 73766, 166626, 181387, 204096, 217106, 236208, 309616, 354512] }]
]);

// Immutable Koios-verified slot battle outcomes for completed epochs
const BATTLE_CACHE = new Map([
	[668, { battles: 0, missed: 0, battleList: [] }],
	[669, { battles: 0, missed: 0, battleList: [] }],
	[670, { battles: 0, missed: 0, battleList: [] }],
	[
		671,
		{
			battles: 1,
			missed: 0,
			battleList: [
				{
					epoch: 671,
					epochSlot: 110888,
					absSlot: 204619688,
					kind: 'Same-Slot VRF Tiebreaker',
					winnerTicker: 'STR8',
					blockHeight: 14275194
				}
			]
		}
	],
	[672, { battles: 0, missed: 0, battleList: [] }],
	[673, { battles: 0, missed: 0, battleList: [] }],
	[674, { battles: 0, missed: 0, battleList: [] }],
	[
		675,
		{
			battles: 1,
			missed: 0,
			battleList: [
				{
					epoch: 675,
					epochSlot: 309616,
					absSlot: 206546416,
					kind: 'Same-Slot VRF Tiebreaker',
					winnerTicker: 'FBA',
					blockHeight: 14370591
				}
			]
		}
	]
]);

const TICKER_CACHE = new Map([
	['pool1qqqqdktl6pq46td0mwut0qn30g7nlue0sete9wxl0hwsq37wrw8', 'STR8'],
	['pool16e43yxx4djcvnsunwgrm8tnph0ljrt3p9tnezu3qvtcwzh4zwwa', 'FBA']
]);

function currentMainnetEpoch() {
	return 208 + Math.floor((Date.now() / 1000 - SHELLEY_EP208_UNIX) / 432000);
}

function cToF(cVal) {
	const n = typeof cVal === 'number' ? cVal : Number(cVal);
	if (cVal === null || cVal === undefined || !Number.isFinite(n)) return null;
	return Math.round(((n * 9) / 5 + 32) * 10) / 10;
}

function round(n, digits = 2) {
	const f = Math.pow(10, digits);
	return Math.round(n * f) / f;
}

async function httpJson(url, { method = 'GET', body, headers = {}, timeoutMs = 7000 } = {}) {
	const hdrs = {
		Accept: 'application/json',
		'User-Agent': 'StarForgeTelemetry/2.2',
		...headers
	};
	let payload;
	if (body !== undefined) {
		payload = JSON.stringify(body);
		hdrs['Content-Type'] = 'application/json';
	}
	const res = await fetch(url, {
		method,
		headers: hdrs,
		body: payload,
		signal: AbortSignal.timeout(timeoutMs)
	});
	if (!res.ok) {
		throw new Error(`HTTP ${res.status}`);
	}
	return res.json();
}

async function koiosJson(path, opts = {}) {
	const primary = env.KOIOS_API_URL || 'https://koios.tosidrop.me/api/v1';
	const fallback = 'https://api.koios.rest/api/v1';
	try {
		return await httpJson(`${primary}/${path}`, opts);
	} catch (err) {
		if (primary === fallback) throw err;
		return httpJson(`${fallback}/${path}`, opts);
	}
}

async function getVrmJwt() {
	const now = Date.now();
	if (vrmJwt.token && now < vrmJwt.expMs - 300_000) {
		return vrmJwt.token;
	}
	const res = await httpJson('https://vrmapi.victronenergy.com/v2/auth/verifyshare', {
		method: 'POST',
		body: { token: VRM_SHARE_TOKEN, idSite: VRM_SITE }
	});
	if (res?.token) {
		vrmJwt = { token: res.token, expMs: now + 82_800_000 };
		return res.token;
	}
	return null;
}

async function fetchVictron() {
	const tok = await getVrmJwt();
	if (!tok) return { live: false, error: 'NoVrmToken' };
	const headers = { 'X-Authorization': `Bearer ${tok}` };
	const base = 'https://vrmapi.victronenergy.com/v2';

	const [extRes, batRes, solRes, vebRes] = await Promise.all([
		httpJson(`${base}/users/1/installations?extended=1&idSite=${VRM_SITE}`, { headers }),
		httpJson(`${base}/installations/${VRM_SITE}/widgets/BatterySummary?instance=278`, { headers }),
		httpJson(`${base}/installations/${VRM_SITE}/widgets/SolarChargerSummary?instance=279`, { headers }),
		httpJson(`${base}/installations/${VRM_SITE}/widgets/Status?instance=276`, { headers })
	]);

	const extMap = {};
	const recs = extRes?.records || [];
	if (recs.length && Array.isArray(recs[0]?.extended)) {
		for (const a of recs[0].extended) {
			if (a?.code) extMap[a.code] = a.rawValue;
		}
	}

	function byCode(widgetRes) {
		const out = {};
		const d = widgetRes?.records?.data;
		if (d && typeof d === 'object') {
			for (const v of Object.values(d)) {
				if (v && typeof v === 'object' && v.code) {
					out[v.code] = v;
				}
			}
		}
		return out;
	}

	const bat = byCode(batRes);
	const sol = byCode(solRes);
	const veb = byCode(vebRes);

	function field(dct, code, fallback = null) {
		const item = dct[code];
		if (!item) return fallback;
		if (item.valueFloat !== undefined && item.valueFloat !== null && Number.isFinite(Number(item.valueFloat))) {
			return round(Number(item.valueFloat), 2);
		}
		const raw = Number(item.rawValue);
		if (item.rawValue !== undefined && item.rawValue !== null && Number.isFinite(raw)) {
			return round(raw, 2);
		}
		return item.formattedValue ?? fallback;
	}

	const batTempC = field(bat, 'BT');
	const vebTempC = field(veb, 'CT');
	let solarW = field(sol, 'ScW');
	if (solarW === null && extMap.solar_yield !== undefined && extMap.solar_yield !== null) {
		const sy = Number(extMap.solar_yield);
		solarW = Number.isFinite(sy) ? round(sy, 1) : 0;
	}
	const voltageV = field(bat, 'V', 13.33);
	const currentA = field(bat, 'I', 0.0);
	const acOutWatts = field(veb, 'OP1', 1569);
	const multiplusDcVolts = field(veb, 'CV', voltageV);
	const multiplusDcAmps = field(veb, 'CI', 4.8);
	// Direct 12V DC bus draw (Dingo producer + OpenWrt router + Starlink DC PoE + Cerbo GX):
	// Lynx bus power balance = MPPT solar + MultiPlus DC - BMV-712 net battery charge.
	// Null when negative (e.g. while driving on the unmonitored 60A alternator DC-DC charger).
	const rawDcW = (solarW ?? 0) + Number(multiplusDcVolts) * Number(multiplusDcAmps) - Number(voltageV) * Number(currentA);
	const dcLoadWatts = Number.isFinite(rawDcW) && rawDcW >= 0 ? round(rawDcW, 1) : null;
	const extCons = extMap.consumption !== undefined && extMap.consumption !== null ? Number(extMap.consumption) : NaN;
	const consumptionWatts =
		Number.isFinite(extCons) && extCons >= 0
			? round(extCons, 1)
			: round(Math.max(0, Number(acOutWatts) + (dcLoadWatts ?? 0)), 1);

	return {
		live: true,
		batteryName: 'Himinbjörg (BMV-712 Smart)',
		socPct: field(bat, 'SOC', 98.1),
		voltageV,
		currentA,
		consumedAh: field(bat, 'CE', -20.2),
		batteryTempF: typeof batTempC === 'number' ? cToF(batTempC) : null,
		solarController: 'SmartSolar MPPT 150/35',
		solarWatts: solarW ?? 0,
		solarVolts: field(sol, 'ScV', 13.3),
		solarState: sol.ScS?.formattedValue || 'Off',
		yieldTodayKwh: field(sol, 'YT', 0.0),
		yieldYesterdayKwh: field(sol, 'YY', 0.53),
		dcLoadWatts,
		consumptionWatts,
		inverterName: 'MultiPlus 12/3000/120-50',
		multiplusState: veb.S?.formattedValue || 'Sustain',
		acInVolts: field(veb, 'IV1', 112.4),
		acInAmps: field(veb, 'II1', 14.7),
		acInWatts: field(veb, 'IP1', 1646),
		acOutVolts: field(veb, 'OV1', 112.4),
		acOutAmps: field(veb, 'OI1', 13.7),
		acOutWatts,
		multiplusDcAmps,
		multiplusTempF: typeof vebTempC === 'number' ? cToF(vebTempC) : null
	};
}

async function promQuery(baseUrl, expr) {
	const params = new URLSearchParams({ query: expr });
	const res = await httpJson(`${baseUrl}/api/v1/query?${params.toString()}`, { timeoutMs: 5000 });
	return res?.data?.result || [];
}

async function fetchPrometheus() {
	const baseUrl = env.PROMETHEUS_URL || 'http://kube-prometheus-stack-prometheus.monitoring.svc.cluster.local:9090';
	const entries = await Promise.all([
		promQuery(baseUrl, 'max(cardano_node_metrics_blockNum_int{network="mainnet"})'),
		promQuery(baseUrl, 'avg(cardano_node_metrics_blockfetchclient_blockdelay_s{app="dingo-node",network="mainnet"})'),
		promQuery(baseUrl, 'avg(cardano_node_metrics_blockfetchclient_blockdelay_cdfFive{app="dingo-node",network="mainnet"})'),
		promQuery(baseUrl, 'dingo_build_info{network="mainnet"}'),
		promQuery(baseUrl, 'max(bursa_kesagent_current_period{profile="star-forge-mainnet"})'),
		promQuery(baseUrl, 'max(bursa_kesagent_last_period{profile="star-forge-mainnet"})'),
		promQuery(baseUrl, 'max(bursa_kesagent_opcert_issue_number{profile="star-forge-mainnet"})'),
		promQuery(baseUrl, 'count(bursa_kesagent_guard_fresh{profile="star-forge-mainnet"} == 1)'),
		promQuery(baseUrl, 'sum(bursa_kesagent_slot_guard_refusals_total{profile="star-forge-mainnet"})')
	]);

	const [tipRes, delayRes, cdf5Res, verRes, kesCurRes, kesMaxRes, opcertRes, guardRes, refusalsRes] = entries;
	if (!tipRes.length) {
		return { live: false, error: 'EmptyPrometheusTip' };
	}

	function val(r, fallback = null) {
		if (!r?.length) return fallback;
		const f = Number(r[0]?.value?.[1]);
		return Number.isFinite(f) ? f : fallback;
	}

	const verRaw = verRes[0]?.metric?.version || 'v0.101.0';
	const dingoVer = String(verRaw).split(/\s+/)[0] || 'v0.101.0';
	const kesCur = Math.trunc(val(kesCurRes, 1594));
	const kesMax = Math.trunc(val(kesMaxRes, 1654));
	const kesRem = Math.max(0, kesMax - kesCur);
	const delayS = val(delayRes, 0.35);
	let cdf5 = val(cdf5Res, null);
	if (cdf5 !== null && cdf5 <= 1.0) {
		cdf5 = round(cdf5 * 100, 2);
	} else if (cdf5 !== null) {
		cdf5 = round(cdf5, 2);
	}

	return {
		live: true,
		blockHeight: Math.trunc(val(tipRes, 14375082)),
		dingoVersion: dingoVer,
		blockDelayMs: Math.round((delayS || 0.35) * 1000),
		cdfUnder5sPct: cdf5,
		kesCurrent: kesCur,
		kesMax,
		kesRemaining: kesRem,
		kesDaysLeft: round(kesRem * 1.5, 1),
		opCertIssue: Math.trunc(val(opcertRes, 31)),
		bursaReplicasHealthy: Math.trunc(val(guardRes, 2)),
		slotGuardRefusals: Math.trunc(val(refusalsRes, 0))
	};
}

async function poolTicker(poolBech32) {
	if (!poolBech32) return 'UNKNOWN';
	if (TICKER_CACHE.has(poolBech32)) return TICKER_CACHE.get(poolBech32);
	try {
		const res = await koiosJson('pool_info', {
			method: 'POST',
			body: { _pool_bech32_ids: [poolBech32] },
			timeoutMs: 5000
		});
		const tkr = String(res?.[0]?.meta_json?.ticker || 'POOL').trim();
		TICKER_CACHE.set(poolBech32, tkr);
		return tkr;
	} catch {
		return 'POOL';
	}
}

async function classifyEpochBattles(epochNo, schEntry, forgedCnt, existingBlocks = null) {
	if (!Number.isInteger(epochNo) || epochNo >= currentMainnetEpoch()) {
		return { battles: null, missed: null, battleList: [] };
	}
	if (BATTLE_CACHE.has(epochNo)) {
		return BATTLE_CACHE.get(epochNo);
	}
	const slots = schEntry?.slots;
	const schedCnt = schEntry?.scheduled;
	if (schedCnt !== null && schedCnt !== undefined && forgedCnt >= schedCnt) {
		const clean = { battles: 0, missed: 0, battleList: [] };
		BATTLE_CACHE.set(epochNo, clean);
		return clean;
	}
	if (!Array.isArray(slots) || !slots.length) {
		return { battles: null, missed: null, battleList: [] };
	}
	try {
		const pblks =
			existingBlocks ||
			(await koiosJson(`pool_blocks?_pool_bech32=${POOL_BECH32}&_epoch_no=${epochNo}`, { method: 'GET' }));
		const forgedSlots = new Set((pblks || []).map((b) => Number(b?.epoch_slot ?? -1)));
		const epStart = SHELLEY_EP208_SLOT + (epochNo - 208) * 432000;
		let battles = 0;
		let missed = 0;
		const details = [];
		for (const s of slots) {
			if (forgedSlots.has(s)) continue;
			const ab = epStart + s;
			const win =
				(await koiosJson(
					`blocks?abs_slot=gte.${ab - 3}&abs_slot=lte.${ab + 3}&select=block_height,epoch_no,epoch_slot,abs_slot,pool`
				)) || [];
			const exact = win.filter((w) => Number(w?.epoch_slot ?? -9) === s && w?.pool !== POOL_BECH32);
			const near = win.filter((w) => w?.pool && w.pool !== POOL_BECH32);
			if (exact.length) {
				const w = exact[0];
				battles++;
				details.push({
					epoch: epochNo,
					epochSlot: s,
					absSlot: ab,
					kind: 'Same-Slot VRF Tiebreaker',
					winnerTicker: await poolTicker(w.pool),
					blockHeight: Number(w.block_height || 0)
				});
			} else if (near.length) {
				const w = near[0];
				battles++;
				details.push({
					epoch: epochNo,
					epochSlot: s,
					absSlot: ab,
					kind: 'Height Battle',
					winnerTicker: await poolTicker(w.pool),
					blockHeight: Number(w.block_height || 0)
				});
			} else {
				missed++;
			}
		}
		const out = { battles, missed, battleList: details };
		BATTLE_CACHE.set(epochNo, out);
		return out;
	} catch {
		return { battles: null, missed: null, battleList: [] };
	}
}

async function fetchKoios() {
	const [info, hist] = await Promise.all([
		koiosJson('pool_info', { method: 'POST', body: { _pool_bech32_ids: [POOL_BECH32] } }),
		koiosJson(`pool_history?_pool_bech32=${POOL_BECH32}&limit=7`)
	]);
	if (!Array.isArray(info) || !info.length) {
		return { live: false, error: 'EmptyKoiosPoolInfo' };
	}
	const p = info[0];
	const activeAda = Math.floor(Number(p.active_stake || '8873019252663') / 1_000_000);
	const liveAda = Math.floor(Number(p.live_stake || '8859136515871') / 1_000_000);
	const relays = [];
	for (const r of p.relays || []) {
		if (r?.dns) relays.push(`${r.dns}:${r.port ?? 6001}`);
	}

	const epochs = [];
	const curEp = currentMainnetEpoch();
	const prevEp = curEp - 1;
	const histEpochs = new Set((hist || []).map((h) => Number(h?.epoch_no || 0)));

	if (prevEp > 208 && !histEpochs.has(prevEp)) {
		try {
			const pblks = await koiosJson(`pool_blocks?_pool_bech32=${POOL_BECH32}&_epoch_no=${prevEp}`);
			const schPrev = SCHEDULE_CACHE.get(prevEp) || null;
			const forgedPrev = Array.isArray(pblks) ? pblks.length : 0;
			const idealPrev = schPrev?.ideal || 8.91;
			const schedPrev = schPrev?.scheduled ?? null;
			const luckPrev = idealPrev ? round((forgedPrev / idealPrev) * 100, 1) : 0;
			const btlPrev = await classifyEpochBattles(prevEp, schPrev, forgedPrev, pblks);
			epochs.push({
				epoch: prevEp,
				stakeM: `${(activeAda / 1_000_000).toFixed(2)}M ₳`,
				scheduled: schedPrev,
				blocks: forgedPrev,
				battles: btlPrev.battles,
				missed: btlPrev.missed,
				battleList: btlPrev.battleList,
				ideal: round(idealPrev, 2),
				luckPct: luckPrev,
				delegRewards: 'Settling',
				roa: 'Settling'
			});
		} catch {
			// Skip unsettled epoch if Koios pool_blocks temporarily errors
		}
	}

	for (const h of hist || []) {
		if (epochs.length >= 6) break;
		const epNo = Number(h.epoch_no || 0);
		const stM = Number(h.active_stake || 0) / 1_000_000_000_000;
		const rewAda = Math.round(Number(h.deleg_rewards || 0) / 1_000_000);
		const roa = Number(h.epoch_ros || 0);
		const forged = Number(h.block_cnt || 0);
		const pct = Number(h.active_stake_pct || 0);
		const sch = SCHEDULE_CACHE.get(epNo) || null;
		const ideal = sch?.ideal || (pct > 0 ? round(21600 * (pct / 100), 2) : 8.95);
		const luck = ideal > 0 ? round((forged / ideal) * 100, 1) : 0;
		const btl = await classifyEpochBattles(epNo, sch, forged);
		epochs.push({
			epoch: epNo,
			stakeM: `${stM.toFixed(2)}M ₳`,
			scheduled: sch?.scheduled ?? null,
			blocks: forged,
			battles: btl.battles,
			missed: btl.missed,
			battleList: btl.battleList,
			ideal: round(ideal, 2),
			luckPct: luck,
			delegRewards: `${rewAda.toLocaleString('en-US')} ₳`,
			roa: `${roa.toFixed(2)}%`
		});
	}

	return {
		live: true,
		lifetimeBlocks: Number(p.block_count || 5510),
		activeStakeM: round(activeAda / 1_000_000, 2),
		liveStakeM: round(liveAda / 1_000_000, 2),
		delegators: Number(p.live_delegators || 771),
		saturationPct: round(Number(p.live_saturation || 11.34), 2),
		opCertCounter: Number(p.op_cert_counter || 31),
		publicRelays: relays.length
			? relays
			: ['otg-relay-1.adamantium.online:6001', 'otg-relay-2.adamantium.online:6002'],
		epochs
	};
}

async function buildTelemetry() {
	const now = Date.now();
	if (telemetryCache.data && now - telemetryCache.tsMs < CACHE_TTL_MS) {
		return telemetryCache.data;
	}
	if (inflightPromise) {
		return inflightPromise;
	}

	inflightPromise = (async () => {
		const [vRes, pRes, kRes] = await Promise.allSettled([
			fetchVictron(),
			fetchPrometheus(),
			fetchKoios()
		]);

		const payload = {
			ts: Date.now(),
			victron: vRes.status === 'fulfilled' ? vRes.value : { live: false, error: 'VictronFetchError' },
			prometheus: pRes.status === 'fulfilled' ? pRes.value : { live: false, error: 'PrometheusFetchError' },
			koios: kRes.status === 'fulfilled' ? kRes.value : { live: false, error: 'KoiosFetchError' }
		};

		if (telemetryCache.data) {
			for (const key of ['victron', 'prometheus', 'koios']) {
				if ((!payload[key] || payload[key].live === false) && telemetryCache.data[key]?.live) {
					payload[key] = telemetryCache.data[key];
				}
			}
		}

		telemetryCache = { tsMs: Date.now(), data: payload };
		return payload;
	})().finally(() => {
		inflightPromise = null;
	});

	return inflightPromise;
}

export async function GET() {
	const data = await buildTelemetry();
	return json(data, {
		headers: {
			'Cache-Control': 'public, max-age=15, s-maxage=30, stale-while-revalidate=60'
		}
	});
}
