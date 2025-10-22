// Module/Dashboard.js
!!document.getElementById('dashboard')
import { renderAddEmployee } from './AddEmployee.js';

export function showDashboard(app) {
  const root = app || document.getElementById('app') || document.body;
  root.innerHTML = `
    <div class="dashboard-container">
      <h1>🎯 Trung tâm điều khiển HRM</h1>
      <p>Chào mừng bạn đến với hệ thống quản lý nhân sự.</p>
      
      <div class="dashboard-buttons">
        <button id="btnAddEmployee">Thêm nhân viên</button>
        <button id="btnViewEmployee">Xem danh sách nhân viên</button>
        <button id="btnLogout">Đăng xuất</button>
      </div>
    </div>
  `;

  // Thêm sự kiện nút — đảm bảo các phần tử tồn tại trước khi gán
  const btnAdd = document.getElementById('btnAddEmployee');
  const btnView = document.getElementById('btnViewEmployee');
  const btnLogout = document.getElementById('btnLogout');

  if (btnAdd) btnAdd.addEventListener('click', () => renderAddEmployee(root));
  if (btnView) btnView.addEventListener('click', () => {
    alert('Chuyển sang module Xem danh sách nhân viên (sẽ thêm sau)');
  });
  if (btnLogout) btnLogout.addEventListener('click', () => {
    // dùng cùng key 'session' như module Auth
    localStorage.removeItem('session');
    window.location.reload();
  });
}
