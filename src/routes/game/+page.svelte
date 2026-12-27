<script>
	import GameWrapper from '$lib/component/game-wrapper.svelte';
	import HudPanel from '$lib/component/hud-panel.svelte';
</script>

<svelte:head>
	<title>Midnight Rider Arcade | Star Forge Cardano Stake Pool</title>
	<meta name="description" content="Midnight Rider — an arcade game inspired by Star Forge's mobile block production. Drive a solar-powered RV, dodge obstacles, and forge Cardano blocks on the move." />
	<link rel="canonical" href="https://adamantium.online/game" />
</svelte:head>

<div class="game-page texture">
	<div class="game-inner">
		<div class="game-stack">

			<!-- Mobile back nav (bottom nav hidden on /game) -->
			<div class="mobile-back">
				<a href="/" class="back-link">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="back-icon">
						<path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
					</svg>
					BRIDGE
				</a>
			</div>

			<div class="info-grid">
				<HudPanel title="Controls">
					<div class="info-list">
						<p><span class="k-amber">WASD/ARROWS</span> — Move</p>
						<p><span class="k-amber">SPACE</span> — EM Shield (hold)</p>
						<p><span class="k-amber">E</span> — EM Pulse</p>
						<p><span class="k-amber">Q</span> — Dump Black Tank (hold)</p>
						<p><span class="k-amber">F</span> — Forge Block</p>
					</div>
				</HudPanel>
				<HudPanel title="Intel">
					<div class="info-list">
						<p><span class="k-cyan">BATTERY</span> — Manage your energy</p>
						<p><span class="k-gold">SOLAR</span> — Passive recharge</p>
						<p><span class="k-green">FORGE</span> — Press F when ready!</p>
						<p><span class="k-amber">NIGHT</span> — Tokens per block</p>
					</div>
				</HudPanel>
			</div>

			<HudPanel title="Game">
				<GameWrapper />
			</HudPanel>

		</div>
	</div>
</div>

<style>
	.game-page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		position: relative;
	}
	.texture {
		background-image: url('/assets/cubes.png');
		background-size: auto;
	}
	.game-inner {
		position: relative;
		z-index: 20;
		padding: 1.5rem 1rem;
	}
	.game-stack {
		max-width: 42rem;
		margin: 0 auto;
	}
	.game-stack > :global(* + *) {
		margin-top: 1rem;
	}
	.mobile-back {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.back-link {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: rgba(34, 197, 94, 0.7);
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
		font-size: 0.875rem;
		line-height: 1.25rem;
		letter-spacing: 0.05em;
		text-decoration: none;
		transition: color 150ms;
	}
	.back-link:hover {
		color: #22d3ee;
	}
	.back-icon {
		width: 1rem;
		height: 1rem;
	}
	.info-grid {
		display: none;
	}
	.info-list {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
		font-size: 0.75rem;
		line-height: 1rem;
		color: rgba(34, 197, 94, 0.7);
	}
	.info-list p {
		margin: 0;
	}
	.k-amber {
		color: #f59e0b;
	}
	.k-gold {
		color: #fbbf24;
	}
	.k-cyan {
		color: #22d3ee;
	}
	.k-green {
		color: #4ade80;
	}

	@media (min-width: 640px) {
		.game-inner {
			padding-left: 1.5rem;
			padding-right: 1.5rem;
		}
	}

	@media (min-width: 1024px) {
		.game-inner {
			padding-left: 2rem;
			padding-right: 2rem;
		}
		.mobile-back {
			display: none;
		}
		.info-grid {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 1rem;
		}
	}
</style>
