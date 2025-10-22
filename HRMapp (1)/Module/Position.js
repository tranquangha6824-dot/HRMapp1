// module quản lí vị trí
// ...existing code...
const KEY = 'hrm_positions_v1';

const Position = {
  init(){
    if (!localStorage.getItem(KEY)) {
      const sample = [
        { id: 'p1', title: 'Junior' , salaryBase: 5000000},
        { id: 'p2', title: 'Senior' , salaryBase: 9000000},
        { id: 'p3', title: 'Lead' , salaryBase: 12000000}
      ];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },

  getAllPositions(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },

  addPosition(title, desc='', salaryBase=0){
    const list = this.getAllPositions();
    const id = `p_${Date.now()}`;
    list.push({ id, title, desc, salaryBase });
    localStorage.setItem(KEY, JSON.stringify(list));
    return id;
  },

  editPosition(id, updates){
    const list = this.getAllPositions();
    const idx = list.findIndex(p => String(p.id) === String(id));
    if (idx === -1) return false;
    list[idx] = { ...list[idx], ...updates };
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  },

  deletePosition(id){
    const list = this.getAllPositions().filter(p => String(p.id) !== String(id));
    localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  }
};

Position.render = function(container){
  container = container || document.getElementById('app') || document.body;
  const div = document.createElement('div');
  div.innerHTML = '<h3>Positions</h3>';
  const listArea = document.createElement('div');
  const refresh = ()=> {
    listArea.innerHTML = '';
    this.getAllPositions().forEach(p => {
      const row = document.createElement('div');
      row.textContent = `${p.id} — ${p.title} (${p.salaryBase.toLocaleString('vi-VN')})`;
      listArea.appendChild(row);
    });
  };
  refresh();
  const form = document.createElement('form');
  form.innerHTML = `
    <label>Title <input name="title" required/></label>
    <label>Base salary <input name="salary" type="number" value="0"/></label>
    <button class="btn">Add</button>
  `;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = form.querySelector('input[name="title"]').value.trim();
    const salary = Number(form.querySelector('input[name="salary"]').value) || 0;
    if (!title) return;
    this.addPosition(title, '', salary);
    form.reset();
    refresh();
  });
  div.appendChild(listArea);
  div.appendChild(form);
  container.appendChild(div);
};

export default Position;
// ...existing code...
