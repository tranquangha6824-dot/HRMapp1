// ...existing code...
const Salary = {

  render(container, {EmployeeDb} = {}) {
    container = container || document.getElementById('app') || document.body;
    const div = document.createElement('div');
    div.innerHTML = '<h3>Payroll</h3>';
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.textContent = 'Generate Payroll';
    div.appendChild(btn);
    const out = document.createElement('div');
    div.appendChild(out);
    container.appendChild(div);

    const getAll = () => {
      if (EmployeeDb && typeof EmployeeDb.getAllEmployees === 'function') return EmployeeDb.getAllEmployees();
      return JSON.parse(localStorage.getItem('hrm_employees_v1') || '[]');
    };

    btn.addEventListener('click', () => {
      const list = getAll();
      const report = this.generatePayrollReport(list);
      out.innerHTML = '';
      const table = document.createElement('table');
      table.innerHTML = `<thead><tr><th>ID</th><th>Name</th><th>Salary</th><th>Bonus</th><th>Deduction</th><th>Net</th></tr></thead>`;
      const tbody = document.createElement('tbody');
      report.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${r.id}</td><td>${r.name}</td><td>${r.salary.toLocaleString('vi-VN')}</td><td>${r.bonus.toLocaleString('vi-VN')}</td><td>${r.deduction.toLocaleString('vi-VN')}</td><td>${r.net.toLocaleString('vi-VN')}</td>`;
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      out.appendChild(table);
    });

  },

  calculateNetSalary(emp) {
    const salary = Number(emp.salary || 0);
    const bonus = Number(emp.bonus || 0);
    const deduction = Number(emp.deduction || 0);
    return salary + bonus - deduction;
  },

  generatePayrollReport(list) {
    return (list || []).map(emp => {
      const net = this.calculateNetSalary(emp);
      return { id: emp.id, name: emp.name, salary: Number(emp.salary||0), bonus: Number(emp.bonus||0), deduction: Number(emp.deduction||0), net };
    });
  }
};

export default Salary;
// ...existing code...
