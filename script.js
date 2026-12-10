const MENU = [
  // Cafés Signatures (hot)
  { id: 'latte', cat: 'hot', roastRef: 'ethiopie', type: 'ESPRESSO', origin: 'ÉTHIOPIE', badge: 'OPTION VÉGANE', name: 'Latte Miel & Cardamome', price: 7.5, desc: 'Double expresso, lait d’avoine, miel de fleurs et cardamome verte.', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80' },
  { id: 'flat', cat: 'hot', roastRef: 'ethiopie', type: 'RISTRETTO', origin: 'GUJI', badge: 'SANS LACTOSE', name: 'Flat White Éthiopie', price: 6.5, desc: 'Double ristretto floral aux notes de bergamote et pêche blanche.', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80' },
  { id: 'cortado', cat: 'hot', roastRef: 'colombie', type: 'CORTADO', origin: 'COLOMBIE', badge: 'TORRÉFACTION MEDIUM', name: 'Cortado Noisette Torréfiée', price: 6.0, desc: 'Double shot serré, touche de praliné noisette maison et lait micro-moussé.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80' },

  // Boissons Froides (cold)
  { id: 'cold', cat: 'cold', roastRef: 'guatemala', type: 'INFUSION 18H', origin: 'BRÉSIL', badge: '100 % VÉGAN', name: 'Cold Brew Infusion 18h', price: 7.0, desc: 'Extraction lente à l’eau filtrée, profil chocolat noir et cacao cru.', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80' },
  { id: 'tonic', cat: 'cold', roastRef: 'kenya', type: 'GLACÉ', origin: 'ÉTHIOPIE', badge: '100 % VÉGAN', name: 'Espresso Tonic Romarin', price: 7.5, desc: 'Double shot sur tonic artisanal et brin de romarin frais.', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80' },
  { id: 'cascara', cat: 'cold', roastRef: 'colombie', type: 'CASCARA', origin: 'PANAMA', badge: 'FAIBLE CAFÉINE', name: 'Cascara Pétillante & Citron Noir', price: 6.5, desc: 'Infusion de cerises de café séchées, eau pétillante et citron noir.', img: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=800&q=80' },

  // Matcha & Thés (tea)
  { id: 'matcha', cat: 'tea', type: 'MATCHA', origin: 'UJI • JAPON', badge: '100 % VÉGAN', name: 'Matcha Cérémonial Uji', price: 8.5, desc: 'Thé vert japonais fouetté à la main, lait d’avoine ou d’amande.', img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80' },
  { id: 'hojicha', cat: 'tea', type: 'THÉ GRILLÉ', origin: 'KYOTO', badge: 'FAIBLE THÉINE', name: 'Hojicha Latte Grillé', price: 8.0, desc: 'Thé vert japonais torréfié aux notes de noisette et caramel blond.', img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80' },

  // Pâtisseries Maison (sweet)
  { id: 'roll', cat: 'sweet', type: 'ATELIER', origin: 'BEURRE DOUX', badge: 'FOURNÉE MATIN', name: 'Cinnamon Roll Maison', price: 6.5, desc: 'Brioche feuilletée, cannelle et zeste de citron vert.', img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80', isSnack: true },
  { id: 'banana', cat: 'sweet', type: 'ATELIER', origin: 'NOIX & ÉRABLE', badge: '100 % VÉGAN', name: 'Banana Bread Noix', price: 6.0, desc: 'Moelleux aux bananes rôties, noix torréfiées et sirop d’érable.', img: 'https://images.unsplash.com/photo-1605286978633-2dec93ff88a2?auto=format&fit=crop&w=800&q=80', isSnack: true },
  { id: 'cookie', cat: 'sweet', type: 'ATELIER', origin: 'SARRASIN & CACAO', badge: 'SANS BLÉ', name: 'Cookie Sarrasin & Chocolat 70 %', price: 5.5, desc: 'Farine de sarrasin torréfiée, éclats de chocolat noir et fleur de sel.', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80', isSnack: true },
  { id: 'bun', cat: 'sweet', type: 'ATELIER', origin: 'CARDAMOME NOIRE', badge: 'FOURNÉE MATIN', name: 'Cardamom Bun Suédois', price: 6.5, desc: 'Brioche tressée au beurre, cardamome fraîchement moulue.', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80', isSnack: true },

  // Grains Micro-Torréfaction (roast)
  { id: 'ethiopie', cat: 'roast', drinkRef: 'latte', type: 'FILTRE & ESPRESSO', origin: 'ÉTHIOPIE • GUJI HAMBELA', shortTitle: 'Guji\nHambela.', name: 'Fleur de Jasmin & Pêche', price: 21.0, desc: 'Process lavé. Profil floral, vif et soyeux. Utilisé dans notre Latte Miel & Cardamome.', img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1000&q=80' },
  { id: 'colombie', cat: 'roast', drinkRef: 'cortado', type: 'SIGNATURE LATTE', origin: 'COLOMBIE • HUILA PINK BOURBON', shortTitle: 'Huila\nBourbon.', name: 'Caramel Beurre Salé & Noisette', price: 19.5, desc: 'Process honey. Rond et gourmand sans amertume. Base de notre Cortado Noisette.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80' },
  { id: 'kenya', cat: 'roast', drinkRef: 'tonic', type: 'FILTRE DOUX', origin: 'KENYA • NYERI AA', shortTitle: 'Nyeri\nAA.', name: 'Cassis Sauvage & Pamplemousse', price: 24.0, desc: 'Double fermentation lavée. Acidité cristalline, idéal pour notre Espresso Tonic.', img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80' },
  { id: 'guatemala', cat: 'roast', drinkRef: 'cold', type: 'ESPRESSO', origin: 'GUATEMALA • HUEHUETENANGO', shortTitle: 'Huehue\nLot 04.', name: 'Cacao Cru & Amande Grillée', price: 18.0, desc: 'Altitude 1 850m. Corps dense et chocolaté, utilisé pour notre Cold Brew 18h.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80' }
];

const $ = (s) => document.querySelector(s);
const tnd = (n) => `${n.toFixed(3).replace('.', ',')} DT`;

// Persistance de la sélection entre les pages
const savedId = localStorage.getItem('kavos_selected');
let selected = MENU.find((i) => i.id === savedId && !i.isSnack) || MENU[0];
const setSelected = (item) => {
  selected = item;
  localStorage.setItem('kavos_selected', item.id);
};

// 1. Horaires en direct (Lun-Sam 10h00 - 22h00, Dim fermé)
const now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
const isOpen = d >= 1 && d <= 6 && h >= 10 && h < 22;
if ($('#open-status')) {
  $('#open-status').textContent = isOpen ? 'OUVERT JUSQU’À 22H00 • MONASTIR 5000' : 'FERMÉ • OUVERT LUN–SAM 10H–22H';
}
if ($('#sidecar-status')) {
  $('#sidecar-status').textContent = isOpen
    ? 'OUVERT • RETRAIT COMPTOIR 10 MIN • MONASTIR 5000'
    : 'MONASTIR, 5000 • LUN–SAM 10H00–22H00 • DIM FERMÉ';
}

// 2. Injection des Modales Click & Collect sur toutes les pages
const orderModal = $('#order-modal');
const confirmModal = $('#confirm-modal');

if (orderModal) {
  orderModal.innerHTML = `
    <form id="order-form">
      <div class="modal-head">
        <div>
          <span class="garaje">CLICK & COLLECT • MONASTIR 5000</span>
          <h3>Préparer votre commande</h3>
        </div>
        <button type="button" class="close-btn" data-close aria-label="Fermer">×</button>
      </div>
      <p class="garaje step-label">01. VOTRE SÉLECTION</p>
      <div class="grid-2" id="pick-list"></div>
      <p class="garaje step-label">02. VOTRE LAIT (OFFERT)</p>
      <div class="choice-row">
        <label><input type="radio" name="milk" value="Avoine Bio" checked><span>Avoine Bio</span></label>
        <label><input type="radio" name="milk" value="Lait Entier"><span>Lait Entier</span></label>
        <label><input type="radio" name="milk" value="Amande"><span>Amande</span></label>
      </div>
      <p class="garaje step-label">03. GOURMANDISE (+5,000 DT)</p>
      <div class="choice-row">
        <label><input type="radio" name="snack" value="none" checked><span>Seul</span></label>
        <label><input type="radio" name="snack" value="roll"><span>+ Cinnamon Roll</span></label>
        <label><input type="radio" name="snack" value="banana"><span>+ Banana Bread</span></label>
        <label><input type="radio" name="snack" value="cookie"><span>+ Cookie Sarrasin</span></label>
        <label><input type="radio" name="snack" value="bun"><span>+ Cardamom Bun</span></label>
      </div>
      <p class="garaje step-label">04. RETRAIT AU COMPTOIR</p>
      <div class="choice-row">
        <label><input type="radio" name="pickup" value="dans 10 min" checked><span>Dans 10 min</span></label>
        <label><input type="radio" name="pickup" value="dans 20 min"><span>Dans 20 min</span></label>
      </div>
      <div class="input-group">
        <label class="garaje" for="customer-name">VOTRE PRÉNOM (POUR LE COMPTOIR)</label>
        <input type="text" id="customer-name" name="customer" class="underline-input" placeholder="Ex. Malek">
      </div>
      <label class="tumbler-check">
        <input type="checkbox" name="tumbler">
        <span>J’apporte ma tasse réutilisable (-0,500 DT)</span>
      </label>
      <button type="submit" id="submit-btn" class="btn-filled full">VALIDER MA COMMANDE</button>
    </form>
  `;
}

if (confirmModal) {
  confirmModal.innerHTML = `
    <span class="garaje">COMMANDE CONFIRMÉE</span>
    <h3 class="confirm-title">Extraction lancée.</h3>
    <p id="confirm-text" class="confirm-body"></p>
    <div class="confirm-ref" id="confirm-ref"></div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <button type="button" class="btn-filled full" data-close>CONTINUER LA VISITE</button>
      <a href="adresse.html" class="link-underline" style="text-align:center">Voir l’itinéraire vers Monastir, 5000</a>
    </div>
  `;
}

// 3. Page Carte (carte.html)
const menuGrid = $('#menu-grid');
if (menuGrid) {
  const params = new URLSearchParams(window.location.search);
  const focusId = params.get('item');

  menuGrid.innerHTML = MENU.filter((i) => i.cat !== 'roast').map((i) => `
    <article class="product-card ${focusId === i.id ? 'is-highlighted' : ''}" id="item-${i.id}" data-cat="${i.cat}">
      <div>
        <div class="product-media">
          <img src="${i.img}" alt="${i.name}" loading="lazy">
        </div>
        <div class="product-meta" style="margin-top:16px">
          <span class="garaje">${i.type} / ${i.origin}</span>
          ${i.roastRef ? `<a href="grains.html#lot-${i.roastRef}" class="garaje" style="font-size:11px;border-bottom:1px solid var(--ink)">GRAIN →</a>` : ''}
        </div>
        <div class="product-title-row">
          <h3>${i.name}</h3>
          <span class="product-price">${tnd(i.price)}</span>
        </div>
        <p class="product-desc">${i.desc}</p>
      </div>
      <div class="product-foot">
        <span class="garaje" style="font-size:11px;color:#8a8a8a">${i.badge}</span>
        <button type="button" class="link-underline" data-pick="${i.id}">Commander</button>
      </div>
    </article>
  `).join('');

  if (focusId && $(`#item-${focusId}`)) {
    $(`#item-${focusId}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  $('#menu-tabs').onclick = (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    document.querySelectorAll('#menu-tabs .tab-link').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#menu-grid .product-card').forEach((c) => {
      c.hidden = btn.dataset.cat !== 'all' && c.dataset.cat !== btn.dataset.cat;
    });
  };
}

// 4. Page Barista Virtuel (barista.html)
const baristaReco = $('#barista-reco');
if (baristaReco) {
  const showReco = (id) => {
    const item = MENU.find((i) => i.id === id) || MENU[0];
    baristaReco.innerHTML = `
      <div>
        <span class="garaje">SÉLECTION RECOMMANDÉE • ${item.origin}</span>
        <h3>${item.name} — ${tnd(item.price)}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="reco-actions">
        <a href="carte.html?item=${item.id}" class="link-underline">Voir sur La Carte</a>
        ${item.roastRef ? `<a href="grains.html#lot-${item.roastRef}" class="link-underline">Voir le grain associé</a>` : ''}
        <button type="button" class="btn-filled" data-pick="${item.id}">COMMANDER CE CAFÉ</button>
      </div>
    `;
  };
  showReco('latte');

  $('#mood-btns').onclick = (e) => {
    const btn = e.target.closest('.mood-tile');
    if (!btn) return;
    document.querySelectorAll('.mood-tile').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    showReco(btn.dataset.pick);
  };
}

// 5. Page Grains (grains.html)
const roastGrid = $('#roast-grid');
if (roastGrid) {
  roastGrid.innerHTML = MENU.filter((i) => i.cat === 'roast').map((i) => `
    <article class="series-card" id="lot-${i.id}">
      <div class="series-frame">
        <img src="${i.img}" alt="${i.name}" loading="lazy">
        <div class="series-overlay">${i.shortTitle.replace('\n', '<br>')}</div>
      </div>
      <div class="series-meta-row">
        <span class="garaje">${i.origin}</span>
        <span class="garaje">${tnd(i.price)} / 250G</span>
      </div>
      <div class="series-meta-row">
        <h3 class="series-title">${i.name}</h3>
        <div style="display:flex;gap:16px">
          ${i.drinkRef ? `<a href="carte.html?item=${i.drinkRef}" class="link-underline">Goûter en tasse</a>` : ''}
          <button type="button" class="link-underline" data-pick="${i.id}">Réserver ce lot</button>
        </div>
      </div>
      <p class="series-desc">${i.desc}</p>
    </article>
  `).join('');
}

// 6. Logique Modale Click & Collect
const orderable = MENU.filter((i) => !i.isSnack);
const pickList = $('#pick-list');
if (pickList) {
  pickList.innerHTML = orderable.map((i) => `
    <button type="button" class="pick-chip ${i.id === selected.id ? 'active' : ''}" data-id="${i.id}">
      <span>${i.name}</span>
      <span>${tnd(i.price)}</span>
    </button>
  `).join('');

  const SNACK_LABELS = {
    roll: ' + Cinnamon Roll',
    banana: ' + Banana Bread',
    cookie: ' + Cookie Sarrasin',
    bun: ' + Cardamom Bun'
  };

  const calcTotal = () => {
    const data = new FormData($('#order-form'));
    const hasSnack = data.get('snack') !== 'none';
    const total = Math.max(0, selected.price + (hasSnack ? 5.0 : 0) - (data.get('tumbler') ? 0.5 : 0));
    $('#submit-btn').textContent = `VALIDER MA COMMANDE (${tnd(total)})`;
    if ($('#cart-badge')) $('#cart-badge').textContent = hasSnack ? '2' : '1';
    return { data, total };
  };
  calcTotal();

  pickList.onclick = (e) => {
    const chip = e.target.closest('.pick-chip');
    if (!chip) return;
    const found = orderable.find((i) => i.id === chip.dataset.id);
    if (found) setSelected(found);
    document.querySelectorAll('.pick-chip').forEach((c) => c.classList.toggle('active', c === chip));
    calcTotal();
  };

  $('#order-form').onchange = calcTotal;
  $('#order-form').onsubmit = (e) => {
    e.preventDefault();
    const { data, total } = calcTotal();
    const snack = SNACK_LABELS[data.get('snack')] || '';
    const customer = (data.get('customer') || '').trim();
    const who = customer ? ` au nom de ${customer}` : '';
    $('#confirm-text').textContent = `Nos baristas préparent votre ${selected.name} (${data.get('milk')})${snack}${who}. Retrait ${data.get('pickup')} au comptoir à Monastir, 5000.`;
    $('#confirm-ref').textContent = `RÉFÉRENCE #KAV-${Math.floor(200 + Math.random() * 700)} • TOTAL : ${tnd(total)}`;
    orderModal.close();
    confirmModal.showModal();
  };

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) $(`#${openBtn.dataset.open}`).showModal();

    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) closeBtn.closest('dialog').close();

    const pickBtn = e.target.closest('[data-pick]');
    if (pickBtn && !pickBtn.classList.contains('mood-tile')) {
      const item = MENU.find((i) => i.id === pickBtn.dataset.pick);
      if (item?.isSnack) {
        const radio = $(`input[name="snack"][value="${item.id}"]`);
        if (radio) radio.checked = true;
      } else if (item) {
        setSelected(item);
        document.querySelectorAll('.pick-chip').forEach((c) => c.classList.toggle('active', c.dataset.id === item.id));
      }
      calcTotal();
      orderModal.showModal();
    }
  });
}

// 7. Ambiance sonore
let audioCtx = null;
if ($('#sound-btn')) {
  $('#sound-btn').onclick = function () {
    if (audioCtx) {
      audioCtx.close();
      audioCtx = null;
      this.classList.remove('is-playing');
      return;
    }
    audioCtx = new AudioContext();
    const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * 2, audioCtx.sampleRate);
    const out = buf.getChannelData(0);
    for (let i = 0, last = 0; i < out.length; i++) {
      out[i] = last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02 * 0.12;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(audioCtx.destination);
    src.start();
    this.classList.add('is-playing');
  };
}