(function(){
  const unitPriceEl = document.getElementById('unitPrice');
  if(!unitPriceEl) return;
  const qtyEl = document.getElementById('qty');
  const totalEl = document.getElementById('total');
  const buyBtn = document.getElementById('buyBtn');
  const price = parseFloat(unitPriceEl.dataset.price || '0');

  function formatBRL(n){ return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }

  function updateTotal(){
    const qty = Math.max(1, Math.min(parseInt(qtyEl.value || '1', 10), parseInt(qtyEl.max || '999', 10)));
    qtyEl.value = qty;
    totalEl.textContent = formatBRL(price * qty);
  }

  qtyEl.addEventListener('input', updateTotal);
  updateTotal();

  buyBtn.addEventListener('click', () => {
    alert('Compra simulada! Total: ' + totalEl.textContent + '\n(Autenticação exigida para acessar esta página.)');
  });
})();
