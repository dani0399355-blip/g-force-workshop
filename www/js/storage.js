const Storage = {
  prefix: 'gforce_',

  save(key, value) {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Gagal menyimpan data:', error);
      return false;
    }
  },

  load(key, defaultValue = null) {
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw !== null ? JSON.parse(raw) : defaultValue;
    } catch (error) {
      console.error('Gagal membaca data:', error);
      return defaultValue;
    }
  },

  remove(key) {
    localStorage.removeItem(this.prefix + key);
  },

  isAvailable() {
    try {
      const testKey = '__test__';
      localStorage.setItem(testKey, '1');
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }
};
