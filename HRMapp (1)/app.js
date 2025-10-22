// app.js
document.getElementById('app').innerHTML
!!document.getElementById('app').children.length
console.log('APP: app.js loaded');
import * as EmployeeDb from './Module/Employeedata.js';
import Department from './Module/Department.js';
import Position from './Module/Position.js';
import Attendance from './Module/Attendance.js';
import Salary from './Module/Salary.js';
import Leave from './Module/Leave.js';
import Performance from './Module/Performance.js';
import SearchEmployee from './Module/SearchEmployee.js';
import { renderAddEmployee } from './Module/AddEmployee.js';
import * as Auth from './Module/Auth.js'; // Auth.js exports named functions, import as namespace
// NOTE: EditEmployee.js và DeleteEmployee.js có thể chưa có -> load động khi cần

document.addEventListener('DOMContentLoaded', () => {
  console.log('APP: DOMContentLoaded fired');
  // Init sample data (bảo đảm các module có hàm init trước khi gọi)
  Department.init && Department.init();
  Position.init && Position.init();
  EmployeeDb.initSampleEmployees && EmployeeDb.initSampleEmployees();

  console.log('APP: Modules initialized, rendering dashboard');

  const app = document.getElementById('app');
  const navLinks = document.querySelectorAll('nav a[data-page]');

  function showDashboard() {
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
      app.innerHTML = '';
      app.appendChild(dashboard.cloneNode(true));
    } else {
      app.innerHTML = '<h2>Dashboard</h2><p>Chọn chức năng từ menu</p>';
    }
  }

  // pages map cho những module đã chắc chắn tồn tại
  // pages map cho những module đã chắc chắn tồn tại
  // Each page renderer is wrapped to surface errors clearly
  const pages = {
    employee: () => {
      try { return SearchEmployee.render(app, { EmployeeDb, Department, Position }); }
      catch (e) { console.error('PAGE ERROR: employee', e); throw e; }
    },
    department: () => {
      try { return Department.render(app); }
      catch (e) { console.error('PAGE ERROR: department', e); throw e; }
    },
    salary: () => {
      try { return Salary.render(app, { EmployeeDb }); }
      catch (e) { console.error('PAGE ERROR: salary', e); throw e; }
    },
    attendance: () => {
      try { return Attendance.render(app, { EmployeeDb }); }
      catch (e) { console.error('PAGE ERROR: attendance', e); throw e; }
    },
    leave: () => {
      try { return Leave.render(app); }
      catch (e) { console.error('PAGE ERROR: leave', e); throw e; }
    },
    performance: () => {
      try { return Performance.render(app, { EmployeeDb }); }
      catch (e) { console.error('PAGE ERROR: performance', e); throw e; }
    },
    addemployee: () => {
      try { return renderAddEmployee(app); }
      catch (e) { console.error('PAGE ERROR: addemployee', e); throw e; }
    }
    // edit & delete sẽ load động
  };

  async function loadAndRenderEdit(appEl) {
    try {
  const mod = await import('./Module/EditEmployee.js');
      if (mod && mod.default && typeof mod.default.render === 'function') {
        try { mod.default.render(appEl, { EmployeeDb, Department, Position }); }
        catch (e) { console.error('DYNAMIC MODULE ERROR: EditEmployee.render', e); throw e; }
      } else if (typeof mod.render === 'function') {
        try { mod.render(appEl, { EmployeeDb, Department, Position }); }
        catch (e) { console.error('DYNAMIC MODULE ERROR: EditEmployee.render (named)', e); throw e; }
      } else {
        appEl.innerHTML = '<p>Module EditEmployee không có hàm render()</p>';
      }
    } catch (err) {
      console.error('Không thể load EditEmployee module:', err);
      appEl.innerHTML = '<p>Module sửa nhân viên chưa có hoặc không thể load.</p>';
    }
  }

  async function loadAndRenderDelete(appEl) {
    try {
  const mod = await import('./Module/DeleteEmployee.js');
      if (mod && mod.default && typeof mod.default.render === 'function') {
        try { mod.default.render(appEl, { EmployeeDb }); }
        catch (e) { console.error('DYNAMIC MODULE ERROR: DeleteEmployee.render', e); throw e; }
      } else if (typeof mod.render === 'function') {
        try { mod.render(appEl, { EmployeeDb }); }
        catch (e) { console.error('DYNAMIC MODULE ERROR: DeleteEmployee.render (named)', e); throw e; }
      } else {
        appEl.innerHTML = '<p>Module DeleteEmployee không có hàm render()</p>';
      }
    } catch (err) {
      console.error('Không thể load DeleteEmployee module:', err);
      appEl.innerHTML = '<p>Module xóa nhân viên chưa có hoặc không thể load.</p>';
    }
  }

  // Global error handlers to catch unexpected errors and promise rejections
  window.addEventListener('error', (ev) => {
    console.error('GLOBAL ERROR:', ev.message, ev.filename, ev.lineno, ev.colno, ev.error);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    console.error('UNHANDLED PROMISE REJECTION:', ev.reason);
  });

  navLinks.forEach(a => {
    a.addEventListener('click', async (e) => {
      e.preventDefault();
      const page = a.dataset.page;
      app.innerHTML = '';
      if (pages[page]) {
        pages[page]();
      } else if (page === 'edit') {
        await loadAndRenderEdit(app);
      } else if (page === 'delete') {
        await loadAndRenderDelete(app);
      } else {
        showDashboard();
      }
    });
  });

  // show default dashboard
  showDashboard();
  // add a temporary visible debug banner inside #app so the user can see the UI area
  try {
    const _app = document.getElementById('app');
    if (_app) {
      const bannerId = 'app-debug-banner';
      if (!document.getElementById(bannerId)) {
        const banner = document.createElement('div');
        banner.id = bannerId;
        banner.style.cssText = 'background:#fffbdd;color:#333;padding:8px;border-radius:4px;margin-bottom:8px;border:1px solid #ffd24d;font-weight:600;';
        
        _app.insertBefore(banner, _app.firstChild);
        console.log('APP: debug banner inserted');
      }
    }
  } catch (e) { console.warn('APP: could not insert debug banner', e); }
});
