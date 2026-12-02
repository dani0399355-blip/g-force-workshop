const GForceApp = {
  state: {
    selectedWsId: WorkshopData[0]?.id || null,
    counter: 0,
    note: ''
  },

  init() {
    this.loadInitialData();
    this.initWorkshopDropdown();
    this.renderWorkshopDetail(this.state.selectedWsId);
    this.bindEvents();
    this.renderTools();
  },

  loadInitialData() {
    this.state.counter = Storage.load('counter', 0);
    this.state.note = Storage.load('note', '');
  },

  initWorkshopDropdown() {
    const select = document.getElementById('ws-select');
    select.innerHTML = WorkshopData.map(ws =>
      `<option value="${ws.id}">${ws.emoji} ${ws.name.toUpperCase()}</option>`
    ).join('');
  },

  renderWorkshopDetail(wsId) {
    const ws = WorkshopData.find(item => item.id === Number(wsId));
    const container = document.getElementById('ws-detail-container');
    if (!ws) return;

    const slidesHtml = ws.images.map(img => `
      <div class="slide-item">
        <img src="${img.src}" alt="${img.label}" />
        <span class="slide-caption">${img.label}</span>
      </div>
    `).join('');

    const dotsHtml = ws.images.map((_, idx) =>
      `<span class="dot ${idx === 0 ? 'active' : ''}"></span>`
    ).join('');

    const facilitiesHtml = ws.facilities.map(item => `<li>${item}</li>`).join('');

    container.innerHTML = `
      <section class="card">
        <h2 class="ws-title">${ws.emoji} ${ws.name}</h2>

        <div class="slider-wrapper">
          <div class="ws-slider" id="ws-slider">
            ${slidesHtml}
          </div>
          <div class="slider-dots" id="slider-dots">
            ${dotsHtml}
          </div>
        </div>

        <div class="ws-specs">
          <div class="spec-row">
            <span>Nama Workshop</span>
            <strong>${ws.name}</strong>
          </div>
          <div class="spec-row">
            <span>Id Workshop</span>
            <strong>${ws.id}</strong>
          </div>
          <div class="spec-row">
            <span>Lokasi Workshop</span>
            <strong>${ws.location}</strong>
          </div>
        </div>

        <div class="ws-fac-title">Fasilitas Yang Tersedia :</div>
        <ul class="ws-fac-list">
          ${facilitiesHtml}
        </ul>
      </section>
    `;

    // Sinkronkan indikator titik saat gambar digeser kiri/kanan
    const slider = document.getElementById('ws-slider');
    const dots = document.querySelectorAll('#slider-dots .dot');
    slider.addEventListener('scroll', () => {
      const index = Math.round(slider.scrollLeft / slider.clientWidth);
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    });
  },

  bindEvents() {
    // Ganti cabang workshop dari dropdown
    document.getElementById('ws-select').addEventListener('change', (e) => {
      this.state.selectedWsId = Number(e.target.value);
      this.renderWorkshopDetail(this.state.selectedWsId);
    });

    // Navigasi tab dashboard
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      });
    });

    // Tools Counter & Catatan
    document.getElementById('btn-inc').addEventListener('click', () => this.updateCounter(1));
    document.getElementById('btn-dec').addEventListener('click', () => this.updateCounter(-1));
    document.getElementById('btn-reset-counter').addEventListener('click', () => this.resetCounter());

    document.getElementById('note-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('note-input');
      if (!input.value.trim()) return;
      this.state.note = input.value.trim();
      Storage.save('note', this.state.note);
      input.value = '';
      this.renderTools();
    });

    window.addEventListener('online', () => this.updateNetworkStatus());
    window.addEventListener('offline', () => this.updateNetworkStatus());
  },

  updateCounter(delta) {
    this.state.counter += delta;
    Storage.save('counter', this.state.counter);
    this.renderTools();
  },

  resetCounter() {
    this.state.counter = 0;
    Storage.save('counter', 0);
    this.renderTools();
  },

  renderTools() {
    document.getElementById('counter-value').textContent = this.state.counter;
    const display = document.getElementById('note-display');
    display.textContent = this.state.note ? `Tersimpan: "${this.state.note}"` : 'Belum ada catatan tersimpan.';
    display.style.color = this.state.note ? '#f3f4f6' : '#9ca3af';
    this.updateNetworkStatus();
  },

  updateNetworkStatus() {
    const badge = document.getElementById('net-status');
    const isOnline = navigator.onLine;
    badge.textContent = isOnline ? 'Online' : 'Offline';
    badge.className = `status-pill ${isOnline ? 'online' : 'offline'}`;
  }
};

document.addEventListener('DOMContentLoaded', () => GForceApp.init());
