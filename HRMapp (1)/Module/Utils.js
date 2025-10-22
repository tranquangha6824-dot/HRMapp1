// file này import các file module logics
// ...existing code...
// Utility nhỏ dùng chung trong các module
const Utils = {
  uid(prefix = '') {
    return `${prefix || 'id'}_${Math.random().toString(36).slice(2,9)}`;
  },
  formatCurrency(v) {
    return (Number(v) || 0).toLocaleString('vi-VN') + ' ₫';
  },
  safeGet(list, id, defaultLabel = id) {
    if (!Array.isArray(list)) return defaultLabel;
    const it = list.find(x => String(x.id) === String(id));
    return it ? it.name || it.title || defaultLabel : defaultLabel;
  }
};

export default Utils;
// ...existing code...
