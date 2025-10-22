// module đánh giá hiệu suất làm việc 
// ...existing code...
const KEY = 'hrm_reviews_v1';

const Performance = {
  init(){
    if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify([]));
  },

  _get(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  _save(v){ localStorage.setItem(KEY, JSON.stringify(v)); },

  addReview(employeeId, rating, feedback){
    const all = this._get();
    all.push({
      id: `r_${Date.now()}`,
      employeeId,
      date: new Date().toISOString(),
      rating: Number(rating) || 0,
      feedback: feedback || ''
    });
    this._save(all);
  },

  getAverageRating(employeeId){
    const list = this._get().filter(r => String(r.employeeId) === String(employeeId));
    if (!list.length) return 0;
    const s = list.reduce((a,b) => a + (Number(b.rating)||0), 0);
    return s / list.length;
  },

  render(container, {EmployeeDb} = {}) {
    container = container || document.getElementById('app') || document.body;
    container.innerHTML = `
      <h3>Performance</h3>
      <label>Employee ID <input id="perf_eid" /></label>
      <label>Rating (1-5) <input id="perf_rate" type="number" min="1" max="5" value="5" /></label>
      <label>Feedback <input id="perf_fb" /></label>
      <button id="perf_add" class="btn">Add Review</button>
      <div id="perf_list"></div>
    `;
    const btn = container.querySelector('#perf_add');
    const out = container.querySelector('#perf_list');
    btn.addEventListener('click', () => {
      const id = container.querySelector('#perf_eid').value.trim();
      const r = Number(container.querySelector('#perf_rate').value);
      const fb = container.querySelector('#perf_fb').value.trim();
      if (!id) return alert('Enter employee id');
      this.addReview(id, r, fb);
      out.textContent = `Added. Avg rating: ${this.getAverageRating(id).toFixed(2)}`;
    });
  }
};

export default Performance;
// ...existing code...
