// ...existing code...
const DeleteEmployee = {
  render(container, { EmployeeDb } = {}) {
    container = container || document.getElementById('app') || document.body;
    const div = document.createElement('div');
    div.innerHTML = `<h3>Delete Employee</h3>
      <label>
        Search ID or name
        <input id="q" placeholder="id or name"/>
      </label>
      <button id="find" class="btn">Find</button>
      <div id="result"></div>
    `;
    div.querySelector('#find').addEventListener('click', () => {
      const q = div.querySelector('#q').value.trim().toLowerCase();
      let list = [];
      if (EmployeeDb && typeof EmployeeDb.getAllEmployees === 'function') list = EmployeeDb.getAllEmployees();
      else list = JSON.parse(localStorage.getItem('hrm_employees_v1') || '[]');

      const found = list.filter(e => String(e.id).toLowerCase() === q || (e.name && e.name.toLowerCase().includes(q)));
      const out = div.querySelector('#result');
      out.innerHTML = '';
      if (!found.length) { out.textContent = 'Not found'; return; }
      found.forEach(f => {
        const p = document.createElement('div');
        p.innerHTML = `<strong>${f.id}</strong> - ${f.name} <button class="del btn">Delete</button>`;
        p.querySelector('.del').addEventListener('click', () => {
          const remaining = list.filter(x => String(x.id) !== String(f.id));
          localStorage.setItem('hrm_employees_v1', JSON.stringify(remaining));
          out.textContent = `Deleted ${f.id}`;
        });
        out.appendChild(p);
      });
    });
    container.appendChild(div);
  }
};

export default DeleteEmployee;
// ...existing code...
