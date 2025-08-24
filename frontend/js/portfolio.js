const cashEl = document.getElementById('cash');
const holdingsEl = document.getElementById('holdings');
const equityEl = document.getElementById('equity');
const tbody = document.querySelector('#positionsTbl tbody');

async function loadPortfolio(){
  const p = await api('/api/portfolio');
  cashEl.textContent = '$' + p.cash.toFixed(2);
  holdingsEl.textContent = '$' + p.holdings.toFixed(2);
  equityEl.textContent = '$' + p.equity.toFixed(2);
  tbody.innerHTML='';
  p.positions.forEach(pos=>{
    const tr = document.createElement('tr');
    const pnl = (pos.last - pos.avgPrice) * pos.quantity;
    tr.innerHTML = `<td>${pos.symbol}</td><td>${pos.quantity}</td><td>${pos.avgPrice.toFixed(2)}</td><td>${pos.last.toFixed(2)}</td><td class="${pnl>=0?'price-up':'price-down'}">${pnl>=0?'+':''}${pnl.toFixed(2)}</td>`;
    tbody.appendChild(tr);
  });
}
loadPortfolio(); setInterval(loadPortfolio, 5000);
