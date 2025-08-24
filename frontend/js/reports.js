(async () => {
  const perf = await api('/api/reports/performance');
  document.getElementById('summary').textContent = JSON.stringify(perf, null, 2);
  const daily = await api('/api/reports/daily');
  document.getElementById('daily').textContent = JSON.stringify(daily, null, 2);
})();
