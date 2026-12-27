<script>
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>Page Not Found | Star Forge</title>
</svelte:head>

<div class="error-page">
  <h1 class="code">{page.status}</h1>
  <p class="signal">SIGNAL LOST</p>
  <p class="detail">
    {page.error?.message || 'The requested coordinates could not be located.'}
  </p>
  <a href="/" class="home-btn">
    Return to Bridge
  </a>
</div>

<style>
  .error-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
    text-align: center;
    padding: 0 1rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  }
  .code {
    margin: 0 0 1rem;
    font-size: 3.75rem;
    line-height: 1;
    font-weight: 700;
    color: #f59e0b;
  }
  .signal {
    margin: 0 0 0.5rem;
    font-size: 1.25rem;
    line-height: 1.75rem;
    color: #4ade80;
  }
  .detail {
    margin: 0 0 2rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: rgba(34, 197, 94, 0.6);
  }
  .home-btn {
    padding: 0.75rem 1.5rem;
    border-radius: 0.25rem;
    border: 1px solid rgba(34, 197, 94, 0.3);
    background: rgba(34, 197, 94, 0.1);
    color: #4ade80;
    font-size: 0.875rem;
    line-height: 1.25rem;
    text-decoration: none;
    transition: background-color 150ms;
  }
  .home-btn:hover {
    background: rgba(34, 197, 94, 0.2);
  }
</style>
