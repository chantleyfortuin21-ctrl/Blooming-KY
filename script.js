console.log("Bouquet Builder Script Loaded");

let bouquetFlowers = [];
let flowerPrices = {
  'rose': 20,
  'tulip': 15,
  'daisy': 10,
  'pansy': 10,
  'sunflower': 20,
  'marigold': 20,
  'dahlia': 20,
  'lily': 15,
  'hydrangea': 30,
  'orchid': 25
};

function addToFlowers() {
  const flowerSelect = document.getElementById('flower');
  const quantityInput = document.getElementById('quantity');
  
  if (!flowerSelect.value || !quantityInput.value) {
    alert('Please select a flower and enter a quantity');
    return;
  }

  const [flowerName, price] = flowerSelect.value.split(',');
  const quantity = parseInt(quantityInput.value);

  if (quantity <= 0) {
    alert('Quantity must be greater than 0');
    return;
  }

  bouquetFlowers.push({
    name: capitalizeFirstLetter(flowerName),
    price: parseInt(price),
    quantity: quantity,
    total: parseInt(price) * quantity
  });

  updateSelectedFlowers();
  updateTotal();

  // Reset form
  flowerSelect.value = '';
  quantityInput.value = '';
}

function removeFlower(index) {
  bouquetFlowers.splice(index, 1);
  updateSelectedFlowers();
  updateTotal();
}

function updateSelectedFlowers() {
  const container = document.getElementById('selectedFlowers');
  
  if (bouquetFlowers.length === 0) {
    container.innerHTML = '<p class="empty-message">No flowers added yet. Select flowers to get started!</p>';
    document.getElementById('generateBtn').disabled = true;
    return;
  }

  document.getElementById('generateBtn').disabled = false;

  let html = '<div class="flower-items">';
  bouquetFlowers.forEach((flower, index) => {
    html += `
      <div class="flower-item">
        <div class="flower-details">
          <h4>${flower.name}</h4>
          <p>R${flower.price} × ${flower.quantity} = R${flower.total}</p>
        </div>
        <button class="btn-remove" onclick="removeFlower(${index})">Remove</button>
      </div>
    `;
  });
  html += '</div>';
  
  container.innerHTML = html;
}

function updateTotal() {
  let flowersTotal = 0;
  bouquetFlowers.forEach(flower => {
    flowersTotal += flower.total;
  });

  let total = flowersTotal;
  let addOnsTotal = 0;

  // Update add-ons display
  const wrapping = document.getElementById('wrapping').checked;
  const ribbon = document.getElementById('ribbon').checked;
  const card = document.getElementById('card').checked;

  document.getElementById('wrappingItem').style.display = wrapping ? 'flex' : 'none';
  document.getElementById('ribbonItem').style.display = ribbon ? 'flex' : 'none';
  document.getElementById('cardItem').style.display = card ? 'flex' : 'none';

  if (wrapping) {
    total += 25;
    addOnsTotal += 25;
  }
  if (ribbon) {
    total += 15;
    addOnsTotal += 15;
  }
  if (card) {
    total += 10;
    addOnsTotal += 10;
  }

  document.getElementById('flowersTotal').textContent = 'R' + flowersTotal;
  document.getElementById('totalPrice').textContent = 'R' + total;
}

function generateReceipt() {
  if (bouquetFlowers.length === 0) {
    alert('Please add flowers to your bouquet');
    return;
  }

  const orderDate = new Date().toLocaleDateString();
  const orderTime = new Date().toLocaleTimeString();
  
  let flowersTotal = 0;
  bouquetFlowers.forEach(flower => {
    flowersTotal += flower.total;
  });

  let addOnsTotal = 0;
  let addOnsHtml = '';

  const wrapping = document.getElementById('wrapping').checked;
  const ribbon = document.getElementById('ribbon').checked;
  const card = document.getElementById('card').checked;

  if (wrapping) {
    addOnsHtml += '<tr><td>Premium Wrapping</td><td class="price">R25.00</td></tr>';
    addOnsTotal += 25;
  }
  if (ribbon) {
    addOnsHtml += '<tr><td>Decorative Ribbon</td><td class="price">R15.00</td></tr>';
    addOnsTotal += 15;
  }
  if (card) {
    addOnsHtml += '<tr><td>Greeting Card</td><td class="price">R10.00</td></tr>';
    addOnsTotal += 10;
  }

  const totalAmount = flowersTotal + addOnsTotal;

  let receiptHtml = `
    <div class="receipt">
      <div class="receipt-header">
        <h2>BLOMMING KY.</h2>
        <p>Fresh Flowers, Beautifully Arranged</p>
        <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
      </div>

      <div class="receipt-details">
        <p><strong>Date:</strong> ${orderDate}</p>
        <p><strong>Time:</strong> ${orderTime}</p>
        <p><strong>Order ID:</strong> #${generateOrderId()}</p>
      </div>

      <div class="receipt-section">
        <h3>FLOWERS SELECTED</h3>
        <table class="receipt-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price Each</th>
              <th class="price">Amount</th>
            </tr>
          </thead>
          <tbody>
  `;

  bouquetFlowers.forEach(flower => {
    receiptHtml += `
            <tr>
              <td>${flower.name}</td>
              <td>${flower.quantity}</td>
              <td>R${flower.price.toFixed(2)}</td>
              <td class="price">R${flower.total.toFixed(2)}</td>
            </tr>
    `;
  });

  receiptHtml += `
          </tbody>
        </table>
      </div>

      ${addOnsHtml ? `
      <div class="receipt-section">
        <h3>ADD-ONS</h3>
        <table class="receipt-table">
          <tbody>
            ${addOnsHtml}
          </tbody>
        </table>
      </div>
      ` : ''}

      <div class="receipt-totals">
        <tr>
          <td>Flowers Total:</td>
          <td class="price">R${flowersTotal.toFixed(2)}</td>
        </tr>
        ${addOnsTotal > 0 ? `
        <tr>
          <td>Add-ons Total:</td>
          <td class="price">R${addOnsTotal.toFixed(2)}</td>
        </tr>
        ` : ''}
        <tr class="grand-total">
          <td><strong>TOTAL AMOUNT:</strong></td>
          <td class="price"><strong>R${totalAmount.toFixed(2)}</strong></td>
        </tr>
      </div>

      <div class="receipt-footer">
        <p>Thank you for your order!</p>
        <p>Pick up your bouquet within 24 hours</p>
        <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
      </div>
    </div>
  `;

  document.getElementById('receiptContent').innerHTML = receiptHtml;
  document.getElementById('receiptModal').style.display = 'block';
}

function closeReceipt() {
  document.getElementById('receiptModal').style.display = 'none';
}

function printReceipt() {
  const receiptContent = document.getElementById('receiptContent').innerHTML;
  const printWindow = window.open('', '', 'height=600,width=800');
  printWindow.document.write(`
    <html>
      <head>
        <title>Blomming KY - Receipt</title>
        <style>
          body { font-family: 'Courier New', monospace; margin: 20px; }
          .receipt { max-width: 400px; margin: 0 auto; }
          .receipt-header { text-align: center; }
          table { width: 100%; border-collapse: collapse; margin: 10px 0; }
          th, td { padding: 8px; border: 1px solid #ddd; }
          th { background: #ff7aa2; color: white; }
          .price { text-align: right; }
          .grand-total { background: #ffe4ec; font-weight: bold; }
          .receipt-footer { text-align: center; margin-top: 20px; }
        </style>
      </head>
      <body>${receiptContent}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
}

function generateOrderId() {
  return Math.floor(100000 + Math.random() * 900000);
}

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('receiptModal');
  if (event.target === modal) {
    modal.style.display = 'none';
  }
}