<script>
	let { opacity = 0.03 } = $props();
</script>

<div
	class="scan-lines"
	style="background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,{opacity}) 2px, rgba(0,255,0,{opacity}) 4px);"
></div>

<style>
	.scan-lines {
		position: absolute;
		inset: 0;
		pointer-events: none;
		z-index: 10;
	}
</style>
