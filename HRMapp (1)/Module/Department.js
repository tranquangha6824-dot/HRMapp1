// module quản lí phòng ban 
// ...existing code...
const KEY = 'hrm_departments_v1';

const Department = {
  init(){
    if (!localStorage.getItem(KEY)) {
      const sample = [
        { id: 'd1', name: 'Sales' },
        { id: 'd2', name: 'HR' },
        { id: 'd3', name: 'Engineering' }
      ];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },

  getAllDepartments(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },

  addDepartment(name){
    const list = this.getAllDepartments();
    const id = `d_${Date.now()}`;
    list.push({ id, name });
    localStorage.setItem(KEY, JSON.stringify(list));
    return id;
  },

  editDepartment(id, newName){
    const list = this.getAllDepartments();
    const idx = list.findIndex(d => String(d.id) === String(id));
    if (idx === -1) return false;
    list[idx].name = newName;
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  },

  deleteDepartment(id){
    const list = this.getAllDepartments().filter(d => String(d.id) !== String(id));
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  }
};

Department.render = function(container){
  container = container || document.getElementById('app') || document.body;
  const div = document.createElement('div');
  div.innerHTML = '<h3>Departments</h3>';
  const listArea = document.createElement('div');
  const refresh = () => {
    listArea.innerHTML = '';
    const items = Department.getAllDepartments();
    items.forEach(it => {
      const row = document.createElement('div');
      row.textContent = `${it.id} — ${it.name}`;
      listArea.appendChild(row);
    });
  };
  refresh();
  const form = document.createElement('form');
  form.innerHTML = `
    <label>
      Name
      <input name="name" required />
    </label>
    <button class="btn">Add</button>
  `;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('input[name="name"]').value.trim();
    if (!name) return;
    Department.addDepartment(name);
    form.reset();
    refresh();
  });
  div.appendChild(listArea);
  div.appendChild(form);
  container.appendChild(div);
};

export default Department;
// ...existing code...
