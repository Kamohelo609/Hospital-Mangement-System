// MediCore HMS — Shared Data & Utilities

const USERS = {
  manager: { id: 'USR-001', name: 'Dr. Rachel Osei', role: 'Manager', dept: 'Administration', initials: 'RO', avClass: 'av-teal', email: 'r.osei@medicore.gh', phone: '0302-100001' },
  doctor: { id: 'USR-002', name: 'Dr. Kwame Asante', role: 'Doctor', dept: 'Internal Medicine', initials: 'KA', avClass: 'av-blue', email: 'k.asante@medicore.gh', phone: '0302-100002' },
  nurse: { id: 'USR-003', name: 'Nurse Abena Mensah', role: 'Nurse', dept: 'ICU', initials: 'AM', avClass: 'av-rose', email: 'a.mensah@medicore.gh', phone: '0302-100003' },
  patient: { id: 'P-00142', name: 'James Mensah', role: 'Patient', dept: 'Internal Medicine', initials: 'JM', avClass: 'av-green', email: 'j.mensah@gmail.com', phone: '0244-500142' },
};

const PATIENTS = [
  { id: 'P-00142', name: 'James Mensah', age: 34, g: 'M', blood: 'O+', dept: 'Internal Medicine', doctor: 'Dr. Asante', status: 'admitted', date: 'May 5', room: 'A-101', i: 'JM', av: 'av-blue', phone: '0244-500142', ec: 'Abena Mensah — 0244-111222' },
  { id: 'P-00143', name: 'Amara Diallo', age: 28, g: 'F', blood: 'A+', dept: 'Cardiology', doctor: 'Dr. Chen', status: 'outpatient', date: 'May 6', room: '—', i: 'AD', av: 'av-green', phone: '0554-200143', ec: 'Kofi Diallo — 0554-333444' },
  { id: 'P-00144', name: 'Kweku Boateng', age: 52, g: 'M', blood: 'B-', dept: 'Orthopedics', doctor: 'Dr. Ibrahim', status: 'admitted', date: 'May 7', room: 'A-105', i: 'KB', av: 'av-purple', phone: '0302-300144', ec: 'Grace Boateng — 0302-555666' },
  { id: 'P-00145', name: 'Fatima Nkosi', age: 19, g: 'F', blood: 'AB+', dept: 'Neurology', doctor: 'Dr. Sharma', status: 'critical', date: 'May 7', room: 'ICU-2', i: 'FN', av: 'av-red', phone: '0208-400145', ec: 'Ali Nkosi — 0208-777888' },
  { id: 'P-00146', name: 'Samuel Osei', age: 45, g: 'M', blood: 'O-', dept: 'Pulmonology', doctor: 'Dr. Asante', status: 'admitted', date: 'May 8', room: 'A-108', i: 'SO', av: 'av-amber', phone: '0244-500146', ec: 'Ama Osei — 0244-999000' },
  { id: 'P-00147', name: 'Grace Owusu', age: 61, g: 'F', blood: 'A-', dept: 'Cardiology', doctor: 'Dr. Chen', status: 'discharged', date: 'May 3', room: '—', i: 'GO', av: 'av-teal', phone: '0554-600147', ec: 'Kweku Owusu — 0554-111333' },
  { id: 'P-00148', name: 'Emmanuel Addo', age: 38, g: 'M', blood: 'B+', dept: 'Emergency', doctor: 'Dr. Ibrahim', status: 'critical', date: 'May 8', room: 'ER-3', i: 'EA', av: 'av-red', phone: '0302-700148', ec: 'Sandra Addo — 0302-444555' },
  { id: 'P-00149', name: 'Abena Kyei', age: 72, g: 'F', blood: 'O+', dept: 'Geriatrics', doctor: 'Dr. Sharma', status: 'outpatient', date: 'May 4', room: '—', i: 'AK', av: 'av-blue', phone: '0208-800149', ec: 'Kofi Kyei — 0208-666777' },
  { id: 'P-00150', name: 'Kofi Agyei', age: 24, g: 'M', blood: 'A+', dept: 'Pediatrics', doctor: 'Dr. Mensah', status: 'discharged', date: 'May 1', room: '—', i: 'KA', av: 'av-green', phone: '0244-900150', ec: 'Ama Agyei — 0244-888999' },
  { id: 'P-00151', name: 'Ama Barimah', age: 33, g: 'F', blood: 'AB-', dept: 'Obstetrics', doctor: 'Dr. Darko', status: 'admitted', date: 'May 8', room: 'B-201', i: 'AB', av: 'av-rose', phone: '0554-000151', ec: 'Kweku Barimah — 0554-222333' },
];

const DOCTORS = [
  { id: 'D-001', name: 'Dr. Kwame Asante', spec: 'Internal Medicine', patients: 28, rating: 4.9, i: 'KA', av: 'av-blue', exp: '12 yrs', status: 'available', phone: '0302-100002', sched: 'Mon–Fri 08–16' },
  { id: 'D-002', name: 'Dr. Li Chen', spec: 'Cardiology', patients: 34, rating: 4.8, i: 'LC', av: 'av-green', exp: '18 yrs', status: 'in-surgery', phone: '0302-100010', sched: 'Mon–Sat 07–15' },
  { id: 'D-003', name: 'Dr. Yusuf Ibrahim', spec: 'Orthopedics', patients: 22, rating: 4.7, i: 'YI', av: 'av-purple', exp: '9 yrs', status: 'available', phone: '0302-100011', sched: 'Tue–Sat 09–17' },
  { id: 'D-004', name: 'Dr. Priya Sharma', spec: 'Neurology', patients: 19, rating: 4.9, i: 'PS', av: 'av-red', exp: '15 yrs', status: 'available', phone: '0302-100012', sched: 'Mon–Fri 08–16' },
  { id: 'D-005', name: 'Dr. Ama Mensah', spec: 'Pediatrics', patients: 41, rating: 4.8, i: 'AM', av: 'av-amber', exp: '7 yrs', status: 'on-leave', phone: '0302-100013', sched: 'Mon–Fri 09–17' },
  { id: 'D-006', name: 'Dr. Samuel Darko', spec: 'Obstetrics', patients: 26, rating: 4.6, i: 'SD', av: 'av-teal', exp: '11 yrs', status: 'available', phone: '0302-100014', sched: 'Mon–Fri 08–16' },
];

const APPOINTMENTS = [
  { id: 'APT-001', patient: 'James Mensah', pid: 'P-00142', doctor: 'Dr. Asante', dept: 'Internal Medicine', date: 'May 8', time: '09:00 AM', type: 'Follow-up', status: 'active', notes: 'Post-admission review' },
  { id: 'APT-002', patient: 'Amara Diallo', pid: 'P-00143', doctor: 'Dr. Chen', dept: 'Cardiology', date: 'May 8', time: '10:30 AM', type: 'Consultation', status: 'done', notes: 'Cardiac monitoring' },
  { id: 'APT-003', patient: 'Kweku Boateng', pid: 'P-00144', doctor: 'Dr. Ibrahim', dept: 'Orthopedics', date: 'May 8', time: '11:45 AM', type: 'Review', status: 'waiting', notes: 'Post-op check' },
  { id: 'APT-004', patient: 'Fatima Nkosi', pid: 'P-00145', doctor: 'Dr. Sharma', dept: 'Neurology', date: 'May 8', time: '14:00 PM', type: 'New Patient', status: 'upcoming', notes: 'Initial assessment' },
  { id: 'APT-005', patient: 'Samuel Osei', pid: 'P-00146', doctor: 'Dr. Asante', dept: 'Pulmonology', date: 'May 9', time: '09:30 AM', type: 'Follow-up', status: 'upcoming', notes: 'Breathing evaluation' },
  { id: 'APT-006', patient: 'Grace Owusu', pid: 'P-00147', doctor: 'Dr. Chen', dept: 'Cardiology', date: 'May 9', time: '11:00 AM', type: 'Consultation', status: 'upcoming', notes: 'Routine check' },
  { id: 'APT-007', patient: 'Emmanuel Addo', pid: 'P-00148', doctor: 'Dr. Ibrahim', dept: 'Emergency', date: 'May 8', time: '08:00 AM', type: 'Emergency', status: 'done', notes: 'Trauma assessment' },
  { id: 'APT-008', patient: 'James Mensah', pid: 'P-00142', doctor: 'Dr. Asante', dept: 'Internal Medicine', date: 'May 12', time: '10:00 AM', type: 'Follow-up', status: 'upcoming', notes: 'Discharge assessment' },
];

const PRESCRIPTIONS = [
  { id: 'RX-1001', patient: 'James Mensah', pid: 'P-00142', med: 'Amoxicillin 500mg', dose: '3× daily', days: 7, doctor: 'Dr. Asante', date: 'May 8', status: 'active', notes: 'Take with food' },
  { id: 'RX-1002', patient: 'Amara Diallo', pid: 'P-00143', med: 'Metformin 500mg', dose: '2× daily', days: 30, doctor: 'Dr. Chen', date: 'May 8', status: 'active', notes: 'After meals' },
  { id: 'RX-1003', patient: 'Fatima Nkosi', pid: 'P-00145', med: 'Lisinopril 10mg', dose: '1× daily', days: 14, doctor: 'Dr. Sharma', date: 'May 7', status: 'active', notes: 'Monitor BP' },
  { id: 'RX-1004', patient: 'Samuel Osei', pid: 'P-00146', med: 'Salbutamol Inhaler', dose: 'As needed', days: 30, doctor: 'Dr. Asante', date: 'May 7', status: 'active', notes: '2 puffs when needed' },
  { id: 'RX-1005', patient: 'James Mensah', pid: 'P-00142', med: 'Paracetamol 1g', dose: '4× daily', days: 5, doctor: 'Dr. Asante', date: 'May 5', status: 'completed', notes: 'For fever/pain' },
  { id: 'RX-1006', patient: 'Kweku Boateng', pid: 'P-00144', med: 'Ibuprofen 400mg', dose: '3× daily', days: 10, doctor: 'Dr. Ibrahim', date: 'May 8', status: 'active', notes: 'After food' },
];

const LAB = [
  { id: 'LB-401', patient: 'James Mensah', pid: 'P-00142', type: 'Blood Panel', by: 'Dr. Asante', date: 'May 8', status: 'completed', result: 'Normal', priority: 'routine' },
  { id: 'LB-402', patient: 'Fatima Nkosi', pid: 'P-00145', type: 'MRI Scan', by: 'Dr. Sharma', date: 'May 8', status: 'pending', result: '—', priority: 'urgent' },
  { id: 'LB-403', patient: 'Kweku Boateng', pid: 'P-00144', type: 'X-Ray (Knee)', by: 'Dr. Ibrahim', date: 'May 7', status: 'completed', result: 'Fracture', priority: 'routine' },
  { id: 'LB-404', patient: 'Samuel Osei', pid: 'P-00146', type: 'Pulmonary Function', by: 'Dr. Asante', date: 'May 7', status: 'in-progress', result: '—', priority: 'routine' },
  { id: 'LB-405', patient: 'Amara Diallo', pid: 'P-00143', type: 'ECG', by: 'Dr. Chen', date: 'May 6', status: 'completed', result: 'Abnormal', priority: 'urgent' },
  { id: 'LB-406', patient: 'Emmanuel Addo', pid: 'P-00148', type: 'CT Scan', by: 'Dr. Ibrahim', date: 'May 8', status: 'in-progress', result: '—', priority: 'stat' },
  { id: 'LB-407', patient: 'James Mensah', pid: 'P-00142', type: 'Urinalysis', by: 'Dr. Asante', date: 'May 6', status: 'completed', result: 'Normal', priority: 'routine' },
];

const MEDICINES = [
  { name: 'Amoxicillin 500mg', cat: 'Antibiotic', stock: 240, unit: 'tabs', threshold: 30, exp: 'Dec 2026' },
  { name: 'Metformin 500mg', cat: 'Antidiabetic', stock: 18, unit: 'tabs', threshold: 50, exp: 'Jun 2027' },
  { name: 'Lisinopril 10mg', cat: 'Antihypertensive', stock: 156, unit: 'tabs', threshold: 40, exp: 'Sep 2026' },
  { name: 'Ibuprofen 400mg', cat: 'NSAID', stock: 0, unit: 'tabs', threshold: 60, exp: 'Mar 2027' },
  { name: 'Paracetamol 1g', cat: 'Analgesic', stock: 380, unit: 'tabs', threshold: 80, exp: 'Jan 2028' },
  { name: 'Omeprazole 20mg', cat: 'PPI', stock: 92, unit: 'caps', threshold: 40, exp: 'Nov 2026' },
  { name: 'Salbutamol Inhaler', cat: 'Bronchodilator', stock: 34, unit: 'units', threshold: 15, exp: 'Aug 2026' },
  { name: 'Atorvastatin 20mg', cat: 'Statin', stock: 110, unit: 'tabs', threshold: 30, exp: 'Oct 2027' },
];

const STAFF = [
  { id: 'N-001', name: 'Nurse Abena Mensah', role: 'Head Nurse', dept: 'ICU', shift: 'Day', status: 'on-duty', phone: '0302-100003', i: 'AM', av: 'av-rose' },
  { id: 'N-002', name: 'Nurse Kofi Asare', role: 'Staff Nurse', dept: 'Emergency', shift: 'Night', status: 'on-duty', phone: '0554-100004', i: 'KA', av: 'av-blue' },
  { id: 'N-003', name: 'Nurse Grace Amponsah', role: 'Staff Nurse', dept: 'Maternity', shift: 'Eve', status: 'on-duty', phone: '0244-100005', i: 'GA', av: 'av-teal' },
  { id: 'S-001', name: 'James Owusu', role: 'Lab Technician', dept: 'Laboratory', shift: 'Day', status: 'on-duty', phone: '0554-100007', i: 'JO', av: 'av-amber' },
  { id: 'S-002', name: 'Ama Darko', role: 'Pharmacist', dept: 'Pharmacy', shift: 'Day', status: 'on-duty', phone: '0244-100008', i: 'AD', av: 'av-green' },
  { id: 'S-003', name: 'Kweku Boadu', role: 'Radiologist', dept: 'Radiology', shift: 'Day', status: 'off-duty', phone: '0302-100009', i: 'KB', av: 'av-purple' },
  { id: 'S-004', name: 'Afia Asante', role: 'Receptionist', dept: 'Admin', shift: 'Day', status: 'on-duty', phone: '0554-100010', i: 'AA', av: 'av-gold' },
];

const NURSE_TASKS = [
  { id: 'T-001', patient: 'James Mensah', room: 'A-101', task: 'Administer Amoxicillin 500mg', time: '09:00 AM', done: true, priority: 'normal' },
  { id: 'T-002', patient: 'Fatima Nkosi', room: 'ICU-2', task: 'Check vitals & IV line', time: '09:30 AM', done: true, priority: 'urgent' },
  { id: 'T-003', patient: 'Samuel Osei', room: 'A-108', task: 'Breathing exercise session', time: '10:00 AM', done: false, priority: 'normal' },
  { id: 'T-004', patient: 'Kweku Boateng', room: 'A-105', task: 'Wound dressing change', time: '10:30 AM', done: false, priority: 'normal' },
  { id: 'T-005', patient: 'Ama Barimah', room: 'B-201', task: 'Blood pressure monitoring', time: '11:00 AM', done: false, priority: 'urgent' },
  { id: 'T-006', patient: 'Fatima Nkosi', room: 'ICU-2', task: 'Medication IV (Lisinopril)', time: '12:00 PM', done: false, priority: 'urgent' },
  { id: 'T-007', patient: 'James Mensah', room: 'A-101', task: 'Afternoon vitals check', time: '14:00 PM', done: false, priority: 'normal' },
  { id: 'T-008', patient: 'Samuel Osei', room: 'A-108', task: 'Administer evening medication', time: '18:00 PM', done: false, priority: 'normal' },
];

const INVOICES = [
  { id: 'INV-2847', patient: 'James Mensah', amount: 2025, status: 'unpaid', date: 'May 8' },
  { id: 'INV-2846', patient: 'Amara Diallo', amount: 890, status: 'paid', date: 'May 7' },
  { id: 'INV-2845', patient: 'Kweku Boateng', amount: 1450, status: 'partial', date: 'May 7' },
  { id: 'INV-2844', patient: 'Grace Owusu', amount: 3200, status: 'paid', date: 'May 5' },
  { id: 'INV-2843', patient: 'Emmanuel Addo', amount: 6800, status: 'unpaid', date: 'May 8' },
  { id: 'INV-2842', patient: 'Kofi Agyei', amount: 420, status: 'paid', date: 'May 4' },
];

// ═══════════ UTILITIES ═══════════
const Session = {
  set(r) { sessionStorage.setItem('hms_role', r) },
  get() { return sessionStorage.getItem('hms_role') },
  clear() { sessionStorage.removeItem('hms_role') },
  guard(expected) {
    const r = Session.get();
    if (!r) { location.href = 'login.html'; return false }
    if (expected && r !== expected) { location.href = 'login.html'; return false }
    return true;
  }
};

/**
 * Logout and clear session
 */
function logout() {
  Session.clear();
  window.location.href = 'login.html';
}

let _toastTimer;
function toast(msg, type = 'ok') {
  let el = document.getElementById('_toast');
  if (!el) { el = document.createElement('div'); el.id = '_toast'; document.body.appendChild(el) }
  const c = type === 'ok' ? '#34D399' : type === 'err' ? '#F87171' : '#63BDFF';
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"><path d="${type === 'err' ? 'M18 6L6 18M6 6l12 12' : 'M20 6L9 17l-5-5'}"/></svg><span>${msg}</span>`;
  el.classList.add('show'); clearTimeout(_toastTimer); _toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/**
 * Global Navigation Handler
 * Switches between "page" divs in the dashboard
 */
function navigate(pageId, el) {
  // Switch visible page content
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById('pg-' + pageId);
  if (targetPage) targetPage.classList.add('active');

  // Update active state in sidebar
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');

  // Update Header Title based on the span in the nav-item
  const t = document.getElementById('_htitle');
  if (t && el) {
    t.textContent = el.querySelector('span')?.textContent || '';
  }
}

function setPill(el, cb) {
  el.closest('.pills').querySelectorAll('.pill').forEach(p => p.classList.remove('on'));
  el.classList.add('on'); cb?.(el.dataset.v);
}

// Status → badge class mapping
const BADGE_MAP = {
  admitted: 'b-teal', outpatient: 'b-blue', discharged: 'b-dim', critical: 'b-red',
  active: 'b-teal', done: 'b-green', waiting: 'b-amber', upcoming: 'b-purple',
  completed: 'b-green', pending: 'b-amber', 'in-progress': 'b-blue',
  'on-duty': 'b-green', 'off-duty': 'b-dim', 'on-leave': 'b-amber',
  available: 'b-green', 'in-surgery': 'b-amber',
  paid: 'b-green', unpaid: 'b-red', partial: 'b-amber',
  Normal: 'b-green', Abnormal: 'b-red', Fracture: 'b-amber',
  urgent: 'b-red', stat: 'b-red', routine: 'b-dim',
};
const badge = (s) => `<span class="badge ${BADGE_MAP[s] || 'b-dim'}">${s.replace(/-/g, ' ')}</span>`;
const medStatus = m => m.stock === 0 ? 'out-of-stock' : m.stock < m.threshold ? 'low-stock' : 'in-stock';
const fmt$ = n => '$' + Number(n).toLocaleString();
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

// Open modal
function openModal(title, body, actionLabel, onAction) {
  let bg = document.getElementById('_mbg');
  if (!bg) {
    bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = '_mbg';
    bg.innerHTML = `<div class="modal"><div class="modal-hd"><div class="modal-title" id="_mt"></div><button class="modal-x" onclick="closeModal()"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><div class="modal-bd" id="_mb"></div><div class="modal-ft" id="_mf"></div></div>`;
    bg.addEventListener('click', e => { if (e.target === bg) closeModal() });
    document.body.appendChild(bg);
  }
  document.getElementById('_mt').textContent = title;
  document.getElementById('_mb').innerHTML = body;
  document.getElementById('_mf').innerHTML = `<button class="btn btn-ghost btn-sm" onclick="closeModal()">Cancel</button>${actionLabel ? `<button class="btn btn-primary btn-sm" onclick="(${onAction.toString()})();closeModal()">${actionLabel}</button>` : ''}`;
  bg.classList.add('open');
}
function closeModal() { document.getElementById('_mbg')?.classList.remove('open') }

/**
 * Renders the user profile in the sidebar footer
 */
function renderUser(role) {
  const u = USERS[role];
  if (!u) return '';
  return `
    <div class="user-pill">
      <div class="av av-sm ${u.avClass}">${u.initials}</div>
      <div style="flex:1;min-width:0">
        <div class="u-name" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${u.name}</div>
        <div class="u-role">${u.role}</div>
      </div>
      <button class="logout-btn" onclick="logout()" title="Sign out">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>`;
}

// Check for valid session and render profile on dashboard load
window.addEventListener('DOMContentLoaded', () => {
  const role = Session.get();
  
  // Populate sidebar user if the element exists
  const sidebarUser = document.getElementById('sidebarUser');
  if (sidebarUser && role) {
    sidebarUser.innerHTML = renderUser(role);
  }
});

// Role tag colours
const ROLE_COLORS = {
  manager: { bg: 'var(--teal-dim)', color: 'var(--teal)', border: 'rgba(0,212,200,.3)' },
  doctor: { bg: 'var(--blue-dim)', color: 'var(--blue)', border: 'rgba(99,189,255,.3)' },
  nurse: { bg: 'var(--rose-dim)', color: 'var(--rose)', border: 'rgba(255,152,212,.3)' },
  patient: { bg: 'var(--green-dim)', color: 'var(--green)', border: 'rgba(52,211,153,.3)' },
};

// Filter table rows by text
function filterRows(tbodyId, q, cols) {
  document.getElementById(tbodyId)?.querySelectorAll('tr').forEach(row => {
    const text = cols.map(c => row.cells[c]?.textContent || '').join(' ').toLowerCase();
    row.style.display = text.includes(q.toLowerCase()) ? '' : 'none';
  });
}