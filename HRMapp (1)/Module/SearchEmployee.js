// module tìm kiếm nhân viên
// ...existing code...
const SearchEmployee = {

  render(container, {EmployeeDb, Department, Position} = {}) {
    container = container || document.getElementById('app') || document.body;
    container.innerHTML = `
      <h3>Search Employee</h3>
      <label>Query <input id="q" placeholder="id or name"/></label>
      <button id="btnSearch" class="btn">Search</button>
      <div id="searchResult"></div>
    `;
    const out = container.querySelector('#searchResult');
    const qIn = container.querySelector('#q');

    const getAll = () => {
      if (EmployeeDb && typeof EmployeeDb.getAllEmployees === 'function') return EmployeeDb.getAllEmployees();
      return JSON.parse(localStorage.getItem('hrm_employees_v1') || '[]');
    };

    container.querySelector('#btnSearch').addEventListener('click', () => {
      const q = (qIn.value || '').trim().toLowerCase();
      const list = getAll().filter(e => {
        if (!q) return true;
        return String(e.id).toLowerCase() === q || (e.name && e.name.toLowerCase().includes(q));
      });
      renderTable(list, out, {Department, Position});
    });
  }
};

function renderTable(list, container, {Department, Position} = {}) {
  container.innerHTML = '';
  if (!Array.isArray(list) || !list.length) {
    container.textContent = 'No results';
    return;
  }

  const table = document.createElement('table');
  table.innerHTML = `
    <thead>
      <tr>
        <th>ID</th><th>Name</th><th>Department</th><th>Position</th><th>Salary</th>
      </tr>
    </thead>`;
  const tbody = document.createElement('tbody');

  const depts = (Department && typeof Department.getAllDepartments === 'function') ? Department.getAllDepartments() : JSON.parse(localStorage.getItem('hrm_departments_v1')||'[]');
  const poss = (Position && typeof Position.getAllPositions === 'function') ? Position.getAllPositions() : JSON.parse(localStorage.getItem('hrm_positions_v1')||'[]');

  list.forEach(l => {
    const tr = document.createElement('tr');
    const deptName = depts.find(d => String(d.id) === String(l.departmentId))?.name || l.departmentId || '';
    const posName = poss.find(p => String(p.id) === String(l.positionId))?.title || l.positionId || '';
    tr.innerHTML = `
      <td>${l.id}</td>
      <td>${l.name || ''}</td>
      <td>${deptName}</td>
      <td>${posName}</td>
      <td>${Number(l.salary || 0).toLocaleString('vi-VN')}</td>
    `;
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  container.appendChild(table);
}

export default SearchEmployee;
// ...existing code...
