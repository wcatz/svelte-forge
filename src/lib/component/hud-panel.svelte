<script>
	let { title, children } = $props();
</script>

<div class="hud-panel">
	<span class="corner tl"></span>
	<span class="corner tr"></span>
	<span class="corner bl"></span>
	<span class="corner br"></span>
	{#if title}
		<h3 class="hud-title">{title}</h3>
	{/if}
	{@render children()}
</div>

<style>
	.hud-panel {
		position: relative;
		border: 1px solid rgba(34, 197, 94, 0.2);
		border-radius: 0.25rem;
		background: rgba(0, 0, 0, 0.4);
		padding: 0.75rem;
	}
	.corner {
		position: absolute;
		width: 0.75rem;
		height: 0.75rem;
		border: 0 solid rgba(34, 197, 94, 0.4);
	}
	.tl {
		top: 0;
		left: 0;
		border-top-width: 1px;
		border-left-width: 1px;
	}
	.tr {
		top: 0;
		right: 0;
		border-top-width: 1px;
		border-right-width: 1px;
	}
	.bl {
		bottom: 0;
		left: 0;
		border-bottom-width: 1px;
		border-left-width: 1px;
	}
	.br {
		bottom: 0;
		right: 0;
		border-bottom-width: 1px;
		border-right-width: 1px;
	}
	.hud-title {
		margin: 0 0 0.5rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
		font-size: 0.75rem;
		line-height: 1rem;
		font-weight: inherit;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: #f59e0b;
	}

	@media (min-width: 640px) {
		.hud-panel {
			padding: 1rem;
		}
		.hud-title {
			margin-bottom: 0.75rem;
		}
	}
</style>
