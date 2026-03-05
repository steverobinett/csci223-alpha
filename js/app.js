const API = '/api/tobaccos';

let editingId = null;

async function loadTobaccos() {
  const res = await fetch(API);
  const tobaccos = await res.json();
  renderCards(tobaccos);
}

function renderCards(tobaccos) {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  if (tobaccos.length === 0) {
    grid.innerHTML = '<p class="empty">No tobaccos in your collection yet. Add one!</p>';
    return;
  }

  tobaccos.forEach(t => {
    const stars = renderStars(t.rating);
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <span class="card-brand">${t.brand}</span>
        <span class="card-type">${t.type}</span>
      </div>
      <h3 class="card-name">${t.name}</h3>
      <div class="card-meta">
        ${t.cut ? `<span class="tag">${t.cut}</span>` : ''}
        ${t.tins ? `<span class="tag">${t.tins} ${t.tins === 1 ? 'tin' : 'tins'}</span>` : ''}
      </div>
      <div class="card-rating">${stars}</div>
      ${t.notes ? `<p class="card-notes">${t.notes}</p>` : ''}
      <div class="card-actions">
        <button class="btn-edit" onclick="openEdit('${t._id}')">Edit</button>
        <button class="btn-delete" onclick="deleteTobacco('${t._id}')">Delete</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderStars(rating) {
  if (!rating) return '<span class="no-rating">Not rated</span>';
  return Array.from({ length: 5 }, (_, i) =>
    `<span class="${i < rating ? 'star filled' : 'star'}">&#9733;</span>`
  ).join('');
}

async function openEdit(id) {
  const res = await fetch(`${API}`);
  const tobaccos = await res.json();
  const t = tobaccos.find(x => x._id === id);
  if (!t) return;

  editingId = id;
  document.getElementById('modal-title').textContent = 'Edit Tobacco';
  document.getElementById('brand').value = t.brand;
  document.getElementById('name').value = t.name;
  document.getElementById('type').value = t.type;
  document.getElementById('cut').value = t.cut || '';
  document.getElementById('tins').value = t.tins || '';
  document.getElementById('rating').value = t.rating || '';
  document.getElementById('notes').value = t.notes || '';
  openModal();
}

function openAdd() {
  editingId = null;
  document.getElementById('modal-title').textContent = 'Add Tobacco';
  document.getElementById('tobacco-form').reset();
  openModal();
}

function openModal() {
  document.getElementById('modal').classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}

document.getElementById('tobacco-form').addEventListener('submit', async e => {
  e.preventDefault();
  const data = {
    brand:    document.getElementById('brand').value.trim(),
    name:     document.getElementById('name').value.trim(),
    type:     document.getElementById('type').value.trim(),
    cut:      document.getElementById('cut').value.trim(),
    tins:     Number(document.getElementById('tins').value) || 0,
    rating:   Number(document.getElementById('rating').value) || undefined,
    notes:    document.getElementById('notes').value.trim()
  };

  const url = editingId ? `${API}/${editingId}` : API;
  const method = editingId ? 'PUT' : 'POST';

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (res.ok) {
    closeModal();
    loadTobaccos();
  } else {
    const err = await res.json();
    alert('Error: ' + err.error);
  }
});

async function deleteTobacco(id) {
  if (!confirm('Delete this tobacco from your collection?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadTobaccos();
}

document.getElementById('modal').addEventListener('click', e => {
  if (e.target === document.getElementById('modal')) closeModal();
});

loadTobaccos();
