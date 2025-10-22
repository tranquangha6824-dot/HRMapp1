// ...existing code...
const KEY = 'hrm_attendance_v1';

const Attendance = {
  init() {
    const cur = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!cur) localStorage.setItem(KEY, JSON.stringify([]));
  },

  _get() { return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  _save(v) { localStorage.setItem(KEY, JSON.stringify(v)); },

  checkIn(employeeId) {
    const arr = this._get();
    const today = new Date().toISOString().slice(0,10);
    arr.push({ id: `att_${Date.now()}`, date: today, employeeId, checkIn: new Date().toISOString(), checkOut: null });
    this._save(arr);
  },

  checkOut(employeeId) {
    const arr = this._get();
    const today = new Date().toISOString().slice(0,10);
    for (let i = arr.length -1; i >= 0; i--) {
      const r = arr[i];
      if (r.employeeId === employeeId && r.date === today && !r.checkOut) {
        r.checkOut = new Date().toISOString();
        break;
      }
    }
    this._save(arr);
  },

  getAttendanceReport(employeeId, fromDate, toDate) {
    const arr = this._get();
    const from = fromDate ? new Date(fromDate) : new Date('1970-01-01');
    const to = toDate ? new Date(toDate) : new Date();
    return arr.filter(r => {
      if (employeeId && String(r.employeeId) !== String(employeeId)) return false;
      const d = new Date(r.date);
      return d >= from && d <= to;
    });
  },

  totalHours(records) {
    return (records || []).reduce((acc, r) => {
      if (r.checkIn && r.checkOut) {
        acc += (new Date(r.checkOut) - new Date(r.checkIn)) / 3600000;
      }
      return acc;
    }, 0);
  },

  render(container, { EmployeeDb } = {}) {
    container = container || document.getElementById('app') || document.body;
    const div = document.createElement('div');
    div.innerHTML = '<h3>Attendance</h3>';
    const form = document.createElement('div');
    form.innerHTML = `
      <label>Employee ID <input id="eid" /></label>
      <button id="in" class="btn">Check In</button>
      <button id="btnOut" class="btn">Check Out</button>
      <button id="report" class="btn">Report</button>
      <div id="outArea"></div>
    `;
    div.appendChild(form);
    container.appendChild(div);

    form.querySelector('#in').addEventListener('click', () => {
      const id = form.querySelector('#eid').value.trim();
      if (!id) return alert('Enter id');
      this.checkIn(id);
      alert('Checked in');
    });

    form.querySelector('#btnOut').addEventListener('click', () => {
      const id = form.querySelector('#eid').value.trim();
      if (!id) return alert('Enter id');
      this.checkOut(id);
      alert('Checked out');
    });

    form.querySelector('#report').addEventListener('click', () => {
      const id = form.querySelector('#eid').value.trim();
      const recs = this.getAttendanceReport(id);
      const o = form.querySelector('#outArea');
      o.innerHTML = '';
      if (!recs.length) { o.textContent = 'No records'; return; }
      recs.forEach(r => {
        const p = document.createElement('div');
        p.textContent = `${r.date} in: ${r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-'} out: ${r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-'}`;
        o.appendChild(p);
      });
      o.appendChild(document.createElement('hr'));
      const total = document.createElement('div');
      total.textContent = 'Total hours: ' + this.totalHours(recs).toFixed(2);
      o.appendChild(total);
    });
  }
};

export default Attendance;
// ...existing code...
