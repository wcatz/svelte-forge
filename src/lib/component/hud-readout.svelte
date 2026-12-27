<script>
	let { label, value, unit = '', status = 'normal' } = $props();
</script>

<div class="readout">
	<dt class="label">{label}</dt>
	<dd class="value" class:warn={status === 'warn'} class:error={status === 'error'}>
		{value}{#if unit}<span class="unit">{unit}</span>{/if}
	</dd>
</div>

<style>
	.readout {
		border-left: 2px solid rgba(34, 197, 94, 0.4);
		background: rgba(34, 197, 94, 0.05);
		padding: 0.5rem 0.75rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
	}
	.label {
		font-size: 0.75rem;
		line-height: 1rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: rgba(245, 158, 11, 0.8);
	}
	.value {
		margin: 0.125rem 0 0;
		font-size: 1.125rem;
		line-height: 1.75rem;
		font-weight: 600;
		color: #06b6d4;
	}
	.value.warn {
		color: #f59e0b;
	}
	.value.error {
		color: #ef4444;
	}
	.unit {
		font-size: 0.875rem;
		line-height: 1.25rem;
		margin-left: 0.25rem;
		opacity: 0.6;
	}

	@media (min-width: 640px) {
		.value {
			font-size: 1.5rem;
			line-height: 2rem;
		}
	}
</style>
