// module quản lí nghỉ phép
// ...existing code...
const KEY = 'hrm_leaves_v1';

const Leave = {
  init(){
    const cur = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!cur) localStorage.setItem(KEY, JSON.stringify([]));
  },

  _get(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  _save(v){ localStorage.setItem(KEY, JSON.stringify(v)); },

  requestLeave(employeeId, startDate, endDate, type='annual'){
    const leaves = this._get();
    const id = `lv_${Date.now()}`;
    leaves.push({id, employeeId, startDate, endDate, type, status:'pending'});
    this._save(leaves);
    return id;
  },

  approveLeave(leaveId){
    const leaves = this._get();
    const idx = leaves.findIndex(l => String(l.id) === String(leaveId));
    if (idx === -1) return false;
    leaves[idx].status = 'approved';
    this._save(leaves);
    return true;
  },

  getLeaveBalance(employeeId){
    const all = this._get().filter(l => String(l.employeeId) === String(employeeId) && l.status === 'approved');
    const used = all.reduce((acc, l) => {
      const s = new Date(l.startDate);
      const e = new Date(l.endDate);
      const days = Math.round((e - s) / (24*3600*1000)) + 1;
      return acc + (days > 0 ? days : 0);
    }, 0);
    return 12 - used;
  },

  render(container){
    container = container || document.getElementById('app') || document.body;
    const div = document.createElement('div');
    div.innerHTML = `
      <h3>Leave Requests</h3>
      <label>Employee ID <input id="lv_eid" /></label>
      <label>From <input id="lv_from" type="date" /></label>
      <label>To <input id="lv_to" type="date" /></label>
      <select id="lv_type"><option value="annual">Annual</option><option value="sick">Sick</option></select>
      <button id="lv_req" class="btn">Request</button>
      <div id="lv_out"></div>
    `;
    container.appendChild(div);
    div.querySelector('#lv_req').addEventListener('click', () => {
      const id = div.querySelector('#lv_eid').value.trim();
      const from = div.querySelector('#lv_from').value;
      const to = div.querySelector('#lv_to').value;
      const type = div.querySelector('#lv_type').value;
      if (!id || !from || !to) return alert('Enter all fields');
      const rid = this.requestLeave(id, from, to, type);
      div.querySelector('#lv_out').textContent = `Requested: ${rid}`;
    });
  }
};

export default Leave;
// ...existing code...
