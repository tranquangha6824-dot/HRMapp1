// Module quản lý lưu trữ dữ liệu HRM
// ================================

// Lưu dữ liệu (dưới dạng JSON)
export function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Lấy dữ liệu
export function loadData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Xóa dữ liệu
export function deleteData(key) {
    localStorage.removeItem(key);
}

// Cập nhật dữ liệu (ghi đè lên key cũ)
export function updateData(key, newData) {
    saveData(key, newData);
}

// Hàm dùng để thêm mới vào danh sách (VD: thêm nhân viên)
export function addItem(key, newItem) {
    const data = loadData(key);
    data.push(newItem);
    saveData(key, data);
}

// Hàm xoá item theo ID
export function deleteItemById(key, id) {
    const data = loadData(key).filter(item => item.id !== id);
    saveData(key, data);
}
