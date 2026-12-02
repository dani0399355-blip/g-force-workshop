const GForceApp = {
  state: {
    counter: 0,
    note: ''
  },

  init() {
    this.loadInitialData();
    this.bindEvents();
    this.renderAll();
    this.checkDiagnostics();
  },

  loadInitialData() {
    this.state.counter = Storage.load('counter', 0);
    this.state.note = Storage.load('note', '');
  },

  bindEvents() {
    document.getElementById('btn-inc').addEventListener('click', () => this.updateCounter(1));
    document.getElementById('btn-dec').addEventListener('click', () => this.updateCounter(-1));
    document.getElementById('btn-reset-counter').addEventListener('click', () => this.resetCounter());

    document.getElementById('note-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveNote();
    });

    window.addEventListener('online', () => this.updateNetworkStatus());
    window.addEventListener('offline', () => this.updateNetworkStatus());
  },

  updateCounter(delta) {
    this.state.counter += delta;
    Storage.save('counter', this.state.counter);
    this.renderCounter();
  },

  resetCounter() {
    this.state.counter = 0;
    Storage.save('counter', 0);
    this.renderCounter();
  },

  saveNote() {
    const input = document.getElementById('note-input');
    const text = input.value.trim();
    if (!text) return;

    this.state.note = text;
    Storage.save('note', text);
    input.value = '';
    this.renderNote();
  },

  renderAll() {
    this.renderCounter();
    this.renderNote();
    this.updateNetworkStatus();
  },

  renderCounter() {
    document.getElementById('counter-value').textContent = this.state.counter;
  },

  renderNote() {
    const display = document.getElementById('note-display');
    if (this.state.note) {
      display.textContent = `Tersimpan: "${this.state.note}"`;
      display.style.color = '#f3f4f6';
    } else {
      display.textContent = 'Belum ada catatan tersimpan.';
      display.style.color = '#9ca3af';
    }
  },

  updateNetworkStatus() {
    const badge = document.getElementById('net-status');
    const isOnline = navigator.onLine;
    badge.textContent = isOnline ? 'Online' : 'Offline';
    badge.className = `status-pill ${isOnline ? 'online' : 'offline'}`;
  },

  checkDiagnostics() {
    document.getElementById('info-storage').textContent = Storage.isAvailable() ? 'Aktif (Aman)' : 'Tidak Didukung';
    document.getElementById('info-screen').textContent = `${window.innerWidth} x ${window.innerHeight} px`;
    document.getElementById('info-platform').textContent = navigator.platform || 'Android WebView';
  }
};

document.addEventListener('DOMContentLoaded', () => GForceApp.init());
