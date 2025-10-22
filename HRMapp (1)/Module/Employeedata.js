// module cơ sở dữ liệu nhân viên 
// ...existing code...
// module cơ sở dữ liệu nhân viên (localStorage)
const KEY = 'hrm_employees_v1';

export function initSampleEmployees() {
  const exist = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (exist && Array.isArray(exist) && exist.length > 0) return;
  const samples = [
    { id: 'e1', name: 'Nguyễn Văn A', departmentId: 'd1', positionId: 'p1', salary: 8000000, hireDate: '2022-01-10', bonus:0, deduction:0 },
    { id: 'e2', name: 'Trần Thị B', departmentId: 'd2', positionId: 'p2', salary: 9000000, hireDate: '2021-05-15', bonus:0, deduction:0 },
    { id: 'e3', name: 'Lê Văn C', departmentId: 'd1', positionId: 'p3', salary: 7000000, hireDate: '2023-03-20', bonus:0, deduction:0 },
    { id: 'e4', name: 'Phạm Thị D', departmentId: 'd3', positionId: 'p2', salary: 8500000, hireDate: '2020-09-01', bonus:0, deduction:0 },
    { id: 'e5', name: 'Hoàng Văn E', departmentId: 'd2', positionId: 'p1', salary: 7500000, hireDate: '2019-11-11', bonus:0, deduction:0 }
  ];
  localStorage.setItem(KEY, JSON.stringify(samples));
}

export function getAllEmployees() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

export function getEmployeeById(id) {
  const list = getAllEmployees();
  return list.find(e => String(e.id) === String(id)) || null;
}

export function saveEmployees(list) {
  localStorage.setItem(KEY, JSON.stringify(list || []));
  return true;
}

export function addEmployee(emp) {
  const list = getAllEmployees();
  const newEmp = { ...emp, id: emp.id ?? `e_${Date.now()}` };
  list.push(newEmp);
  saveEmployees(list);
  return newEmp;
}

export function updateEmployee(id, updates) {
  const list = getAllEmployees();
  const idx = list.findIndex(e => String(e.id) === String(id));
  if (idx === -1) return false;
  list[idx] = { ...list[idx], ...updates };
  saveEmployees(list);
  return list[idx];
}

export function deleteEmployee(id) {
  const list = getAllEmployees().filter(e => String(e.id) !== String(id));
  saveEmployees(list);
  return true;
}

export function filterEmployees(predicate) {
  const list = getAllEmployees();
  if (!predicate) return list;
  return list.filter(predicate);
}

export function sortEmployees(list, key = 'id', dir = 'asc') {
  const s = [...(list || [])].sort((a, b) => {
    if (a[key] == null) return -1;
    if (b[key] == null) return 1;
    if (typeof a[key] === 'number') return a[key] - b[key];
    return String(a[key]).localeCompare(String(b[key]));
  });
  return dir === 'desc' ? s.reverse() : s;
}
// ...existing code...
