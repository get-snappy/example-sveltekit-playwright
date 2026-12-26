<script lang="ts">
  let environment = $state('production');
  let query = $state('');

  const services = [
    { name: 'Checkout API', env: 'production', latency: '42ms', uptime: '99.98%' },
    { name: 'Snapshot Worker', env: 'production', latency: '118ms', uptime: '99.95%' },
    { name: 'Staging Preview', env: 'staging', latency: '64ms', uptime: '99.90%' },
  ];

  let filtered = $derived(
    services.filter(
      (s) =>
        (environment === 'all' || s.env === environment) &&
        s.name.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
</script>

<div class="space-y-6">
  <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h1 class="text-2xl font-bold tracking-tight">Service Health</h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">
        SvelteKit visual regression testing with @get-snappy/playwright.
      </p>
    </div>

    <div class="flex items-center gap-2">
      <input
        type="text"
        aria-label="Filter services"
        placeholder="Search services..."
        bind:value={query}
        class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
      />
      <select
        aria-label="Environment"
        bind:value={environment}
        class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
      >
        <option value="all">All</option>
        <option value="production">Production</option>
        <option value="staging">Staging</option>
      </select>
    </div>
  </div>

  <div class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
    <table class="w-full text-left text-sm">
      <thead class="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <tr>
          <th class="px-4 py-3">Service</th>
          <th class="px-4 py-3">Environment</th>
          <th class="px-4 py-3">P95 Latency</th>
          <th class="px-4 py-3">Uptime</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
        {#each filtered as service (service.name)}
          <tr>
            <td class="px-4 py-3 font-medium">{service.name}</td>
            <td class="px-4 py-3 text-slate-600 dark:text-slate-300">{service.env}</td>
            <td class="px-4 py-3 font-mono text-xs">{service.latency}</td>
            <td class="px-4 py-3 font-semibold text-emerald-600 dark:text-emerald-400">{service.uptime}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
