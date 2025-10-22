// module thêm nhân viên
// ...existing code...
export function renderAddEmployee(container = document.getElementById('app')) {
  const root = container || document.getElementById('app') || document.body;
  root.innerHTML = `
    <section class="add-employee">
      <h2>Thêm nhân viên</h2>
      <form id="addEmpForm">
        <label>Tên</label><input type="text" id="empName" required />
        <label>Phòng ban (id, ví dụ: d1)</label><input type="text" id="empDept" value="d1" required />
        <label>Vị trí (id, ví dụ: p1)</label><input type="text" id="empPos" value="p1" required />
        <label>Lương</label><input type="number" id="empSalary" value="5000000" required />
        <label>Ngày tuyển (YYYY-MM-DD)</label><input type="date" id="empHireDate" required />
        <div style="margin-top:.6rem;">
          <button type="submit">Lưu</button>
          <button type="button" id="cancelAdd">Hủy</button>
        </div>
        <p id="addEmpMsg"></p>
      </form>
    </section>
  `;

  const form = document.getElementById('addEmpForm');
  const msg = document.getElementById('addEmpMsg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';

    const name = document.getElementById('empName').value.trim();
    const dept = document.getElementById('empDept').value.trim();
    const pos = document.getElementById('empPos').value.trim();
    const salary = Number(document.getElementById('empSalary').value);
    const hireDate = document.getElementById('empHireDate').value;

    if (!name) { msg.style.color = 'red'; msg.textContent = 'Tên không được để trống'; return; }
    if (!salary || salary <= 0) { msg.style.color = 'red'; msg.textContent = 'Lương phải > 0'; return; }
    if (!hireDate) { msg.style.color = 'red'; msg.textContent = 'Chọn ngày tuyển'; return; }

    const key = 'hrm_employees_v1';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const id = `e_${Date.now()}`;
    const emp = { id, name, departmentId: dept, positionId: pos, salary, hireDate, bonus:0, deduction:0 };
    list.push(emp);
    localStorage.setItem(key, JSON.stringify(list));

    msg.style.color = 'green';
    msg.textContent = `Thêm thành công: ${emp.name} (id: ${emp.id})`;
    document.dispatchEvent(new CustomEvent('employee:added', { detail: emp }));
    form.reset();
  });

  document.getElementById('cancelAdd').addEventListener('click', () => {
    const app = document.getElementById('app');
    if (app) app.innerHTML = '<p>Đã hủy</p>';
  });
}
// ...existing code...
