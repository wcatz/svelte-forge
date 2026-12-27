<script>
	import { page } from '$app/state';

	let { children } = $props();

	var today = new Date();
	var year = today.getFullYear();

	const navItems = [
		{ href: '/', label: 'Bridge', icon: 'home' },
		{ href: '/game', label: 'Arcade', icon: 'game' },
		{ href: '/leaderboard', label: 'Rankings', icon: 'rankings' }
	];

	const scannerLinks = [
		{ label: 'TosiDrop', href: 'https://tosidrop.me/claims' },
		{ label: 'PoolPM', href: 'https://pool.pm/c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae' },
		{ label: 'PoolTool', href: 'https://pooltool.io/pool/c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae' },
		{ label: 'AdaStat', href: 'https://adastat.net/pools/c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae' },
		{ label: 'Twitter', href: 'https://twitter.com/Star_Forge_Pool' }
	];

	let scanDrawerOpen = $state(false);
</script>

{#if page.url.pathname === '/' && !page.error}
	{@render children()}
{:else}
<div class="arcade-shell">
	<!-- Desktop Nav — cockpit side rail -->
	<nav aria-label="Main navigation" class="rail">
		<div class="rail-body">
			<ul class="rail-list">
				{#each navItems as item}
					{@const active = page.url.pathname === item.href}
					<li>
						<a href={item.href} class="rail-link" class:active>
							{#if item.icon === 'home'}
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="rail-icon">
									<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
								</svg>
							{:else if item.icon === 'game'}
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="rail-icon">
									<path stroke-linecap="round" stroke-linejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
								</svg>
							{:else if item.icon === 'rankings'}
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="rail-icon">
									<path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0" />
								</svg>
							{/if}
							{item.label}
							{#if active}
								<span class="rail-dot"></span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<!-- Bottom: system info -->
		<div class="rail-foot">
			<div class="rail-sys">SYS v5.0</div>
		</div>
	</nav>

	<!-- Mobile Scanner Drawer — slides up from bottom nav -->
	{#if scanDrawerOpen}
		<!-- Backdrop -->
		<button
			class="drawer-backdrop"
			aria-label="Close scanner drawer"
			onclick={() => scanDrawerOpen = false}
		></button>
	{/if}
	<div class="drawer" class:open={scanDrawerOpen}>
		<div class="drawer-panel">
			<div class="drawer-links">
				{#each scannerLinks as link}
					<a
						href={link.href}
						rel="noopener noreferrer"
						target="_blank"
						onclick={() => scanDrawerOpen = false}
						class="drawer-link"
					>
						{link.label}
					</a>
				{/each}
			</div>
		</div>
	</div>

	<!-- Mobile Bottom Nav — cockpit control strip -->
	<nav aria-label="Mobile navigation" class="mnav">
		<div class="mnav-row">
			{#each navItems as item}
				{@const active = page.url.pathname === item.href}
				<a href={item.href} class="mnav-item" class:active aria-label={item.label}>
					{#if item.icon === 'home'}
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="mnav-icon" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
						</svg>
					{:else if item.icon === 'game'}
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="mnav-icon" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
						</svg>
					{:else if item.icon === 'rankings'}
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="mnav-icon" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0" />
						</svg>
					{/if}
					<span class="mnav-label">{item.label}</span>
					{#if active}
						<span class="mnav-bar"></span>
					{/if}
				</a>
			{/each}
			<!-- Scan button -->
			<button
				onclick={() => scanDrawerOpen = !scanDrawerOpen}
				class="mnav-item"
				class:active={scanDrawerOpen}
				aria-label="Scanner links"
			>
				<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="mnav-icon" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
				</svg>
				<span class="mnav-label">Scan</span>
				{#if scanDrawerOpen}
					<span class="mnav-bar"></span>
				{/if}
			</button>
		</div>
	</nav>

	<!-- Main content area — offset for desktop side rail -->
	<main class="arcade-main">
		{@render children()}
	</main>

	<!-- Footer — cockpit status bar -->
	<footer class="arcade-footer">
		<div class="footer-row">
			<div class="footer-left">
				<span class="footer-dot"></span>
				<span class="footer-copy">&copy; {year} STAR FORGE</span>
			</div>
			<div class="footer-social">
				<a href="https://twitter.com/Star_Forge_Pool" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
						<path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
					</svg>
				</a>
				<a href="https://github.com/wcatz" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
						<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
					</svg>
				</a>
				<a href="https://t.me/StarForgeCardano" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
						<path d="M22.05 1.577c-.393-.016-.784.08-1.117.235-.484.186-4.92 1.902-9.41 3.64-2.26.873-4.518 1.746-6.256 2.415-1.737.67-3.045 1.168-3.114 1.192-.46.16-1.082.362-1.61.984-.133.155-.267.354-.335.628s-.038.622.095.895c.265.547.714.773 1.244.976 1.76.564 3.58 1.102 5.087 1.608.556 1.96 1.09 3.927 1.618 5.89.174.394.553.54.944.544l-.002.02s.307.03.606-.042c.3-.07.677-.244 1.02-.565.377-.354 1.4-1.36 1.98-1.928l4.37 3.226.035.02s.484.34 1.192.388c.354.024.82-.044 1.22-.337.403-.294.67-.767.795-1.307.374-1.63 2.853-13.427 3.276-15.38l-.012.046c.296-1.1.187-2.108-.496-2.705-.342-.297-.736-.427-1.13-.444zm-.118 1.874c.027.025.025.025.002.027-.007-.002.08.118-.09.755l-.007.024-.005.022c-.432 1.997-2.936 13.9-3.27 15.356-.046.196-.065.182-.054.17-.1-.015-.285-.094-.3-.1l-7.48-5.525c2.562-2.467 5.182-4.7 7.827-7.08.468-.235.39-.96-.17-.972-.594.14-1.095.567-1.64.84-3.132 1.858-6.332 3.492-9.43 5.406-1.59-.553-3.177-1.012-4.643-1.467 1.272-.51 2.283-.886 3.278-1.27 1.738-.67 3.996-1.54 6.256-2.415 4.522-1.748 9.07-3.51 9.465-3.662l.032-.013.03-.013c.11-.05.173-.055.202-.057 0 0-.01-.033-.002-.026zM10.02 16.016l1.234.912c-.532.52-1.035 1.01-1.398 1.36z" />
					</svg>
				</a>
				<a href="https://discord.gg/jTcTKUYj64" target="_blank" rel="noopener noreferrer" aria-label="Discord">
					<svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
						<path d="M19.54 0c1.356 0 2.46 1.104 2.46 2.472v21.528l-2.58-2.28-1.452-1.344-1.536-1.428.636 2.22h-13.608c-1.356 0-2.46-1.104-2.46-2.472v-16.224c0-1.368 1.104-2.472 2.46-2.472h16.08zm-4.632 15.672c2.652-.084 3.672-1.824 3.672-1.824 0-3.864-1.728-6.996-1.728-6.996-1.728-1.296-3.372-1.26-3.372-1.26l-.168.192c2.04.624 2.988 1.524 2.988 1.524-1.248-.684-2.472-1.02-3.612-1.152-.864-.096-1.692-.072-2.424.024l-.204.024c-.42.036-1.44.192-2.724.756-.444.204-.708.348-.708.348s.996-.948 3.156-1.572l-.12-.144s-1.644-.036-3.372 1.26c0 0-1.728 3.132-1.728 6.996 0 0 1.008 1.74 3.66 1.824 0 0 .444-.54.804-.996-1.524-.456-2.1-1.416-2.1-1.416l.336.204.048.036.047.027.014.006.047.027c.3.168.6.3.876.408.492.192 1.08.384 1.764.516.9.168 1.956.228 3.108.012.564-.096 1.14-.264 1.74-.516.42-.156.888-.384 1.38-.708 0 0-.6.984-2.172 1.428.36.456.792.972.792.972zm-5.58-5.604c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332.012-.732-.54-1.332-1.224-1.332zm4.38 0c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332 0-.732-.54-1.332-1.224-1.332z" />
					</svg>
				</a>
			</div>
		</div>
	</footer>
</div>
{/if}

<style>
	/* Arcade shell — only rendered off the frontpage, so nothing here can reach `/`. */
	.arcade-shell {
		min-height: 100vh;
		background: #0a0a0a;
		color: #e5e7eb;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
		line-height: 1.5;
	}

	/* Drop the UA body margin only while the arcade shell is mounted. */
	:global(body:has(.arcade-shell)) {
		margin: 0;
		background: #0a0a0a;
	}

	/* Minimal element reset, zero specificity via :where() so component styles always win. */
	:global(:where(.arcade-shell), :where(.arcade-shell) *, :where(.arcade-shell) *::before, :where(.arcade-shell) *::after) {
		box-sizing: border-box;
	}
	:global(:where(.arcade-shell) :is(h1, h2, h3, h4, h5, h6, p, dl, dd, ul, ol, figure)) {
		margin: 0;
	}
	:global(:where(.arcade-shell) :is(h1, h2, h3, h4, h5, h6)) {
		font-size: inherit;
		font-weight: inherit;
	}
	:global(:where(.arcade-shell) :is(ul, ol)) {
		list-style: none;
		padding: 0;
	}
	:global(:where(.arcade-shell) a) {
		color: inherit;
		text-decoration: inherit;
	}
	:global(:where(.arcade-shell) button) {
		font: inherit;
		color: inherit;
		line-height: inherit;
		margin: 0;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: pointer;
	}
	:global(:where(.arcade-shell) :is(img, svg, video, canvas)) {
		display: block;
		vertical-align: middle;
	}
	:global(:where(.arcade-shell) table) {
		border-collapse: collapse;
		text-indent: 0;
		border-color: inherit;
	}
	:global(:where(.arcade-shell) :is(a, button, [tabindex]):focus-visible) {
		outline: 2px solid #06b6d4;
		outline-offset: 2px;
	}

	/* ---------- desktop side rail (≥1024px) ---------- */
	.rail {
		display: none;
		position: fixed;
		left: 0;
		top: 0;
		bottom: 0;
		z-index: 50;
		width: 11rem;
		flex-direction: column;
		border-right: 1px solid rgba(34, 197, 94, 0.2);
		background: rgba(0, 0, 0, 0.8);
		backdrop-filter: blur(4px);
		-webkit-backdrop-filter: blur(4px);
	}
	.rail-body {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 0 0.75rem;
	}
	.rail-list {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.rail-link {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.625rem 0.75rem;
		border-radius: 0.25rem;
		border: 1px solid transparent;
		font-size: 0.875rem;
		line-height: 1.25rem;
		letter-spacing: 0.05em;
		color: rgba(34, 197, 94, 0.8);
		text-shadow: 0 0 6px rgba(0, 255, 0, 0.2);
		transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
	}
	.rail-link:hover {
		color: #4ade80;
		background: rgba(34, 197, 94, 0.05);
	}
	.rail-link.active {
		color: #22d3ee;
		background: rgba(6, 182, 212, 0.1);
		border-color: rgba(6, 182, 212, 0.2);
		text-shadow: 0 0 8px rgba(6, 182, 212, 0.4);
	}
	.rail-icon {
		width: 1.25rem;
		height: 1.25rem;
		flex-shrink: 0;
		color: rgba(245, 158, 11, 0.7);
	}
	.rail-link.active .rail-icon {
		color: #22d3ee;
	}
	.rail-dot {
		margin-left: auto;
		width: 0.375rem;
		height: 0.375rem;
		border-radius: 9999px;
		background: #22d3ee;
		box-shadow: 0 0 4px rgba(6, 182, 212, 0.6);
	}
	.rail-foot {
		padding: 0.75rem 1rem;
		border-top: 1px solid rgba(34, 197, 94, 0.1);
	}
	.rail-sys {
		font-size: 10px;
		letter-spacing: 0.05em;
		color: rgba(34, 197, 94, 0.3);
	}

	/* ---------- mobile scanner drawer ---------- */
	.drawer-backdrop {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: rgba(0, 0, 0, 0.4);
	}
	.drawer {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 4rem;
		z-index: 40;
		padding-bottom: env(safe-area-inset-bottom, 0px);
		transform: translateY(calc(100% + 4rem));
		transition: transform 200ms ease-out;
	}
	.drawer.open {
		transform: translateY(0);
	}
	.drawer-panel {
		background: rgba(0, 0, 0, 0.95);
		border-top: 1px solid rgba(34, 197, 94, 0.2);
		backdrop-filter: blur(4px);
		-webkit-backdrop-filter: blur(4px);
		padding: 0.75rem 1rem;
	}
	.drawer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		justify-content: center;
	}
	.drawer-link {
		font-size: 0.75rem;
		line-height: 1rem;
		letter-spacing: 0.05em;
		padding: 0.375rem 0.75rem;
		border-radius: 0.25rem;
		border: 1px solid rgba(34, 197, 94, 0.2);
		color: rgba(34, 197, 94, 0.7);
		transition: color 150ms, border-color 150ms;
	}
	.drawer-link:hover {
		color: #22d3ee;
		border-color: rgba(6, 182, 212, 0.3);
	}

	/* ---------- mobile bottom nav (<1024px) ---------- */
	.mnav {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 50;
		border-top: 1px solid rgba(34, 197, 94, 0.2);
		background: rgba(0, 0, 0, 0.9);
		backdrop-filter: blur(4px);
		-webkit-backdrop-filter: blur(4px);
		padding-bottom: env(safe-area-inset-bottom, 0px);
	}
	.mnav-row {
		display: flex;
		align-items: stretch;
		height: 4rem;
	}
	.mnav-item {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
		color: rgba(34, 197, 94, 0.6);
		transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
	}
	.mnav-item:hover {
		color: #4ade80;
	}
	.mnav-item.active {
		color: #22d3ee;
		text-shadow: 0 0 6px rgba(6, 182, 212, 0.4);
	}
	.mnav-icon {
		width: 1.25rem;
		height: 1.25rem;
	}
	.mnav-label {
		font-size: 10px;
		letter-spacing: 0.05em;
	}
	.mnav-bar {
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 2rem;
		height: 0.125rem;
		background: #22d3ee;
		box-shadow: 0 0 6px rgba(6, 182, 212, 0.6);
	}

	/* ---------- main + footer ---------- */
	.arcade-main {
		padding-bottom: 5rem;
	}
	.arcade-footer {
		border-top: 1px solid rgba(34, 197, 94, 0.2);
		background: rgba(0, 0, 0, 0.6);
		padding: 0.75rem 1rem;
	}
	.footer-row {
		max-width: 80rem;
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.footer-left {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}
	.footer-dot {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 9999px;
		background: rgba(34, 197, 94, 0.4);
	}
	.footer-copy {
		font-size: 10px;
		letter-spacing: 0.05em;
		color: rgba(34, 197, 94, 0.4);
	}
	.footer-social {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	.footer-social a {
		color: rgba(229, 231, 235, 0.3);
		transition: color 150ms;
	}
	.footer-social a:hover {
		color: #22d3ee;
	}
	.footer-social svg {
		fill: currentColor;
	}

	@media (min-width: 640px) {
		.arcade-footer {
			padding-left: 1.5rem;
			padding-right: 1.5rem;
		}
	}

	@media (min-width: 1024px) {
		.rail {
			display: flex;
		}
		.drawer,
		.drawer-backdrop,
		.mnav {
			display: none;
		}
		.arcade-main {
			margin-left: 11rem;
			padding-bottom: 0;
		}
		.arcade-footer {
			margin-left: 11rem;
			padding-left: 2rem;
			padding-right: 2rem;
		}
	}
</style>
