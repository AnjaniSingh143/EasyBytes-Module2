const watchTBody = document.querySelector('#watchTbl tbody');
const tradesTBody = document.querySelector('#tradesTbl tbody');
const addBtn = document.getElementById('addBtn');
const addSymbol = document.getElementById('addSymbol');
const buyBtn = document.getElementById('buyBtn');
const sellBtn = document.getElementById('sellBtn');
const symbolInput = document.getElementById('symbol');
const qtyInput = document.getElementById('qty');
const orderMsg = document.getElementById('orderMsg');

let symbols = ['AAPL','MSFT','GOOG','TSLA','AMZN'];
async function refreshQuotes(){
  const data = await api('/api/stocks/live?symbols=' + symbols.join(','), {auth:false});
  renderWatch(data);
}
function renderWatch(list){
  watchTBody.innerHTML='';
  list.forEach(q=>{
    const tr = document.createElement('tr');
    const ch = (q.price - (q.prev||q.price)).toFixed(2);
    tr.innerHTML = `<td>${q.symbol}</td><td>${q.price.toFixed(2)}</td><td class="${ch>=0?'price-up':'price-down'}">${ch>=0?'+':''}${ch}</td><td><button class="btn">Select</button></td>`;
    tr.querySelector('button').onclick = ()=>{ symbolInput.value = q.symbol; };
    watchTBody.appendChild(tr);
  });
}
addBtn.onclick = ()=>{
  const s = addSymbol.value.trim().toUpperCase();
  if (s && !symbols.includes(s)){ symbols.push(s); addSymbol.value=''; refreshQuotes(); }
};
buyBtn.onclick = async ()=> place('BUY');
sellBtn.onclick = async ()=> place('SELL');

async function place(side){
  try {
    orderMsg.textContent = '';
    const body = { symbol: symbolInput.value.trim().toUpperCase(), quantity: parseInt(qtyInput.value,10), side };
    if (!body.symbol || !body.quantity) throw new Error('Enter symbol and quantity');
    const res = await api('/api/trades/place', {method:'POST', body});
    orderMsg.textContent = `${res.side} ${res.symbol} x${res.quantity} @ ${res.price}`;
    loadTrades();
  } catch (e){ orderMsg.textContent = e.message; }
}

async function loadTrades(){
  const trades = await api('/api/trades/history');
  tradesTBody.innerHTML='';
  trades.slice().reverse().forEach(t=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${new Date(t.ts).toLocaleTimeString()}</td><td>${t.symbol}</td><td class="${t.side==='BUY'?'price-up':'price-down'}">${t.side}</td><td>${t.quantity}</td><td>${t.price.toFixed(2)}</td>`;
    tradesTBody.appendChild(tr);
  });
}

refreshQuotes(); loadTrades(); setInterval(refreshQuotes, 4000);
