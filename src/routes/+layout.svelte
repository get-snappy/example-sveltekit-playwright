<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>

<header class="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
  <div class="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
    <span class="text-base font-bold tracking-tight">Pulse SvelteKit</span>
    <span class="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
      Svelte 5 + Tailwind v4
    </span>
  </div>
</header>

<main class="mx-auto max-w-4xl px-6 py-8">
  {@render children()}
</main>
