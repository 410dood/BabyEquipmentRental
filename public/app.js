async function fetchItems() {
    const res = await fetch('/api/items');
    const items = await res.json();
    const container = document.getElementById('items-container');
    container.innerHTML = '';
  
    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'item';
      div.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p><strong>$${item.pricePerDay}/day</strong></p>
        <button ${!item.available ? 'disabled' : ''}>${item.available ? 'Rent Now' : 'Unavailable'}</button>
      `;
      container.appendChild(div);
    });
  }
  
  fetchItems();
  