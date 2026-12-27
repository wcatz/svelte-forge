<svelte:head>
	<title>Rankings | Star Forge [OTG]</title>
	<meta name="description" content="Star Forge pilot rankings — fleet statistics, hall of fame records, and global leaderboard." />
	<link rel="canonical" href="https://adamantium.online/leaderboard" />
</svelte:head>

<script>
	import HudPanel from '$lib/component/hud-panel.svelte';
	import HudReadout from '$lib/component/hud-readout.svelte';
	import ScanLines from '$lib/component/scan-lines.svelte';

	let { data } = $props();

	const TIERS = [
		{ name: 'FORGE MASTER', min: 50000, tone: 'amber' },
		{ name: 'BLOCK SMITH', min: 25000, tone: 'cyan' },
		{ name: 'ROAD WARRIOR', min: 10000, tone: 'green' },
		{ name: 'NIGHT RIDER', min: 5000, tone: 'purple' },
		{ name: 'APPRENTICE', min: 1000, tone: 'gray' },
		{ name: 'ROOKIE', min: 0, tone: 'dim' },
	];

	function getTier(score) {
		return TIERS.find(t => score >= t.min) || TIERS[TIERS.length - 1];
	}

	function formatNumber(n) {
		return (n ?? 0).toLocaleString();
	}

	function truncateAddr(addr) {
		if (!addr || addr.length < 14) return addr || '???';
		return addr.slice(0, 10) + '...' + addr.slice(-4);
	}

	function displayName(entry) {
		if (entry.display_name?.startsWith('stake1')) {
			return truncateAddr(entry.stake_address);
		}
		return entry.display_name;
	}

	const totalPages = $derived(Math.ceil((data.rankings.totalCount || 1) / data.perPage));
</script>

<div class="lb-page">
	<ScanLines opacity={0.015} />

	<!-- Header -->
	<div class="lb-header">
		<div class="lb-header-inner">
			<h1 class="lb-title">FLEET RANKINGS</h1>
			<p class="lb-subtitle">STAR FORGER LEADERBOARD</p>
		</div>
	</div>

	<div class="lb-body">

		<!-- Fleet Statistics -->
		<HudPanel title="Statistics">
			<div class="stats-grid">
				<HudReadout label="Total Pilots" value={formatNumber(data.fleetStats.totalPilots)} />
				<HudReadout label="Blocks Forged" value={formatNumber(data.fleetStats.totalBlocks)} />
				<HudReadout label="NIGHT Distributed" value={formatNumber(data.fleetStats.totalNight)} />
				<HudReadout label="Games Played" value={formatNumber(data.fleetStats.totalGames)} />
			</div>
		</HudPanel>

		<!-- Hall of Fame -->
		<HudPanel title="Hall of Fame">
			<div class="hof-grid">
				{#if data.hallOfFame.highestScore}
					<div class="hof-card hof-amber">
						<div class="hof-label">Highest Score</div>
						<div class="hof-value">{formatNumber(data.hallOfFame.highestScore.score)}</div>
						<div class="hof-name">{data.hallOfFame.highestScore.display_name}</div>
					</div>
				{/if}
				{#if data.hallOfFame.mostBlocksSession}
					<div class="hof-card hof-cyan">
						<div class="hof-label">Most Blocks (Session)</div>
						<div class="hof-value">{data.hallOfFame.mostBlocksSession.blocks_forged}</div>
						<div class="hof-name">{data.hallOfFame.mostBlocksSession.display_name}</div>
					</div>
				{/if}
				{#if data.hallOfFame.mostGamesPlayed}
					<div class="hof-card hof-green">
						<div class="hof-label">Most Games Played</div>
						<div class="hof-value">{formatNumber(data.hallOfFame.mostGamesPlayed.games_played)}</div>
						<div class="hof-name">{data.hallOfFame.mostGamesPlayed.display_name}</div>
					</div>
				{/if}
				{#if !data.hallOfFame.highestScore && !data.hallOfFame.mostBlocksSession && !data.hallOfFame.mostGamesPlayed}
					<div class="hof-empty">
						<p class="empty-msg">No records yet — be the first to forge.</p>
					</div>
				{/if}
			</div>
		</HudPanel>

		<!-- Rankings Table -->
		<HudPanel title="Rankings">
			{#if data.rankings.entries.length === 0}
				<div class="rank-empty">
					<p class="empty-msg">No forgers ranked yet.</p>
				</div>
			{:else}
				<div class="table-wrap">
					<table class="rank-table">
						<thead>
							<tr class="head-row">
								<th class="col-rank">#</th>
								<th>Pilot</th>
								<th class="sm-cell">Tier</th>
								<th class="num">Score</th>
								<th class="num sm-cell">Blocks</th>
								<th class="num sm-cell">NIGHT</th>
							</tr>
						</thead>
						<tbody>
							{#each data.rankings.entries as entry}
								{@const tier = getTier(entry.score)}
								<tr class="rank-row">
									<td class="c-rank">{entry.rank}</td>
									<td class="c-pilot">{displayName(entry)}</td>
									<td class="sm-cell">
										<span
											class="tier-pill"
											class:tier-amber={tier.tone === 'amber'}
											class:tier-cyan={tier.tone === 'cyan'}
											class:tier-green={tier.tone === 'green'}
											class:tier-purple={tier.tone === 'purple'}
											class:tier-gray={tier.tone === 'gray'}
											class:tier-dim={tier.tone === 'dim'}
										>{tier.name}</span>
									</td>
									<td class="num c-score">{formatNumber(entry.score)}</td>
									<td class="num c-blocks sm-cell">{formatNumber(entry.blocks_forged)}</td>
									<td class="num c-night sm-cell">{formatNumber(entry.night_earned)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<!-- Pagination -->
				{#if totalPages > 1}
					<div class="pager">
						{#if data.page > 1}
							<a href="/leaderboard?page={data.page - 1}" class="pager-link">
								&laquo; Previous
							</a>
						{/if}
						<span class="pager-status">
							Page {data.page} of {totalPages}
						</span>
						{#if data.page < totalPages}
							<a href="/leaderboard?page={data.page + 1}" class="pager-link">
								Next &raquo;
							</a>
						{/if}
					</div>
				{/if}
			{/if}
		</HudPanel>
	</div>
</div>

<style>
	.lb-page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		position: relative;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
	}

	/* ---------- header ---------- */
	.lb-header {
		position: relative;
		z-index: 20;
		border-bottom: 1px solid rgba(34, 197, 94, 0.2);
		padding: 2rem 1rem;
	}
	.lb-header-inner {
		max-width: 56rem;
		margin: 0 auto;
		text-align: center;
	}
	.lb-title {
		margin: 0;
		font-size: 1.875rem;
		line-height: 2.25rem;
		font-weight: 700;
		letter-spacing: 0.15em;
		background-image: linear-gradient(to right, #f59e0b, #22d3ee, #f59e0b);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.lb-subtitle {
		margin: 0.5rem 0 0;
		font-size: 0.75rem;
		line-height: 1rem;
		letter-spacing: 0.1em;
		color: rgba(34, 197, 94, 0.6);
	}

	/* ---------- body ---------- */
	.lb-body {
		position: relative;
		z-index: 20;
		max-width: 64rem;
		width: 100%;
		margin: 0 auto;
		padding: 1.5rem 1rem;
	}
	.lb-body > :global(* + *) {
		margin-top: 1.5rem;
	}
	.stats-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}
	.hof-grid {
		display: grid;
		grid-template-columns: repeat(1, minmax(0, 1fr));
		gap: 0.75rem;
	}

	/* ---------- hall of fame ---------- */
	.hof-card {
		border: 1px solid;
		border-radius: 0.25rem;
		padding: 0.75rem;
		text-align: center;
	}
	.hof-label {
		margin-bottom: 0.25rem;
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}
	.hof-value {
		font-size: 1.125rem;
		line-height: 1.75rem;
		font-weight: 700;
	}
	.hof-name {
		margin-top: 0.25rem;
		font-size: 0.75rem;
		line-height: 1rem;
		color: rgba(34, 197, 94, 0.6);
	}
	.hof-amber {
		border-color: rgba(245, 158, 11, 0.3);
		background: rgba(245, 158, 11, 0.05);
	}
	.hof-amber .hof-label {
		color: rgba(245, 158, 11, 0.7);
	}
	.hof-amber .hof-value {
		color: #fbbf24;
	}
	.hof-cyan {
		border-color: rgba(6, 182, 212, 0.3);
		background: rgba(6, 182, 212, 0.05);
	}
	.hof-cyan .hof-label {
		color: rgba(6, 182, 212, 0.7);
	}
	.hof-cyan .hof-value {
		color: #22d3ee;
	}
	.hof-green {
		border-color: rgba(34, 197, 94, 0.3);
		background: rgba(34, 197, 94, 0.05);
	}
	.hof-green .hof-label {
		color: rgba(34, 197, 94, 0.7);
	}
	.hof-green .hof-value {
		color: #4ade80;
	}
	.hof-empty {
		grid-column: 1 / -1;
		text-align: center;
		padding: 1rem 0;
	}
	.rank-empty {
		text-align: center;
		padding: 2rem 0;
	}
	.empty-msg {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.25rem;
		color: rgba(34, 197, 94, 0.4);
	}

	/* ---------- rankings table ---------- */
	.table-wrap {
		overflow-x: auto;
		margin: 0 -0.75rem;
	}
	.rank-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
		line-height: 1.25rem;
	}
	.head-row {
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: rgba(245, 158, 11, 0.7);
		border-bottom: 1px solid rgba(34, 197, 94, 0.2);
	}
	.rank-table th,
	.rank-table td {
		padding: 0.5rem 0.75rem;
		text-align: left;
	}
	.rank-table .num {
		text-align: right;
	}
	.col-rank {
		width: 3rem;
	}
	.sm-cell {
		display: none;
	}
	.rank-row {
		border-bottom: 1px solid rgba(34, 197, 94, 0.1);
		transition: background-color 150ms;
	}
	.rank-row:hover {
		background: rgba(34, 197, 94, 0.05);
	}
	.c-rank {
		color: rgba(34, 197, 94, 0.6);
	}
	.c-pilot {
		color: #22d3ee;
		max-width: 160px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.c-score {
		color: #4ade80;
	}
	.c-blocks {
		color: rgba(34, 197, 94, 0.6);
	}
	.c-night {
		color: rgba(192, 132, 252, 0.7);
	}

	/* ---------- tier pills ---------- */
	.tier-pill {
		font-size: 10px;
		padding: 0.125rem 0.375rem;
		border-radius: 0.25rem;
		border: 1px solid;
	}
	.tier-amber {
		color: #fbbf24;
		background: rgba(245, 158, 11, 0.2);
		border-color: rgba(245, 158, 11, 0.4);
	}
	.tier-cyan {
		color: #22d3ee;
		background: rgba(6, 182, 212, 0.2);
		border-color: rgba(6, 182, 212, 0.4);
	}
	.tier-green {
		color: #4ade80;
		background: rgba(34, 197, 94, 0.2);
		border-color: rgba(34, 197, 94, 0.4);
	}
	.tier-purple {
		color: #c084fc;
		background: rgba(168, 85, 247, 0.2);
		border-color: rgba(168, 85, 247, 0.4);
	}
	.tier-gray {
		color: #9ca3af;
		background: rgba(107, 114, 128, 0.2);
		border-color: rgba(107, 114, 128, 0.4);
	}
	.tier-dim {
		color: #4b5563;
		background: rgba(75, 85, 99, 0.2);
		border-color: rgba(75, 85, 99, 0.4);
	}

	/* ---------- pagination ---------- */
	.pager {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 1rem;
		padding-top: 0.75rem;
		border-top: 1px solid rgba(34, 197, 94, 0.2);
	}
	.pager-link {
		font-size: 0.75rem;
		line-height: 1rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #06b6d4;
		text-decoration: none;
		transition: color 150ms;
	}
	.pager-link:hover {
		color: #22d3ee;
	}
	.pager-status {
		font-size: 0.75rem;
		line-height: 1rem;
		color: rgba(34, 197, 94, 0.6);
	}

	@media (min-width: 640px) {
		.lb-header {
			padding: 3rem 1.5rem;
		}
		.lb-title {
			font-size: 2.25rem;
			line-height: 2.5rem;
		}
		.lb-body {
			padding: 2rem 1.5rem;
		}
		.stats-grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
		.hof-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.table-wrap {
			margin: 0 -1rem;
		}
		.sm-cell {
			display: table-cell;
		}
	}

	@media (min-width: 1024px) {
		.lb-header {
			padding-left: 2rem;
			padding-right: 2rem;
		}
		.lb-body {
			padding-left: 2rem;
			padding-right: 2rem;
		}
	}
</style>
