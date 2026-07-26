/* ============================================================
   PawTrack — Shared Data Store (localStorage-backed)
   ============================================================ */

const PawTrack = (() => {

  /* ---------- Seed Data ---------- */
  const SEED = {
    accounts: [
      { id: 'acc1', name: 'Dr. Maria Santos', email: 'admin@pawtrack.ph', staffId: 'ST-001', role: 'Admin', password: 'admin123', approved: true, avatar: 'MS', joined: '2024-01-10' },
      { id: 'acc2', name: 'Juan dela Cruz',   email: 'staff@pawtrack.ph', staffId: 'ST-002', role: 'Staff', password: 'staff123', approved: true, avatar: 'JD', joined: '2024-03-05' },
      { id: 'acc3', name: 'Ana Reyes',         email: 'ana@pawtrack.ph',   staffId: 'ST-003', role: 'Staff', password: 'ana123',   approved: false, avatar: 'AR', joined: '2024-06-20' },
    ],
    dogs: [
      { id: 'dog1',  name: 'Bantay',   breed: 'Aspin',          age: '2 yrs', sex: 'Male',   color: 'Brown',      status: 'Available', weight: 12, condition: 'Healthy',    intake: '2024-11-10', barangay: 'Poblacion',    rescueMethod: 'Reported', notes: 'Friendly and playful.', emoji: '🐕' },
      { id: 'dog2',  name: 'Luna',     breed: 'Labrador Mix',   age: '1 yr',  sex: 'Female', color: 'Black',      status: 'Available', weight: 14, condition: 'Healthy',    intake: '2024-12-01', barangay: 'San Roque',    rescueMethod: 'Patrol',   notes: 'Loves water.', emoji: '🐩' },
      { id: 'dog3',  name: 'Brownie',  breed: 'Aspin',          age: '3 yrs', sex: 'Male',   color: 'Brown/White',status: 'Adopted',   weight: 10, condition: 'Recovered',  intake: '2024-09-15', barangay: 'Bagong Silang',rescueMethod: 'Surrender',notes: 'Good with kids.', emoji: '🐕‍🦺' },
      { id: 'dog4',  name: 'Coco',     breed: 'Shih Tzu Mix',   age: '4 yrs', sex: 'Male',   color: 'White',      status: 'Available', weight: 6,  condition: 'Healthy',    intake: '2025-01-05', barangay: 'Sta. Cruz',    rescueMethod: 'Reported', notes: 'Apartment friendly.', emoji: '🐶' },
      { id: 'dog5',  name: 'Pebbles',  breed: 'Aspin',          age: '6 mos', sex: 'Female', color: 'Spotted',    status: 'Medical',   weight: 5,  condition: 'Under Treatment', intake: '2025-02-10', barangay: 'Talipapa',  rescueMethod: 'Rescue',   notes: 'Recovering from mange.', emoji: '🐾' },
      { id: 'dog6',  name: 'Rex',      breed: 'German Shepherd Mix', age: '5 yrs', sex: 'Male', color: 'Black/Tan', status: 'Available', weight: 20, condition: 'Healthy', intake: '2025-01-20', barangay: 'Novaliches', rescueMethod: 'Patrol',   notes: 'Needs experienced owner.', emoji: '🦮' },
      { id: 'dog7',  name: 'Mochi',    breed: 'Poodle Mix',     age: '1 yr',  sex: 'Female', color: 'Cream',      status: 'Available', weight: 8,  condition: 'Healthy',    intake: '2025-03-01', barangay: 'Fairview',   rescueMethod: 'Surrender',notes: 'Very gentle.', emoji: '🐩' },
      { id: 'dog8',  name: 'Thunder',  breed: 'Aspin',          age: '2 yrs', sex: 'Male',   color: 'Gray',       status: 'Quarantine',weight: 11, condition: 'Observation', intake: '2025-03-18', barangay: 'Kamuning',  rescueMethod: 'Rescue',   notes: 'Under observation.', emoji: '🐕' },
      { id: 'dog9',  name: 'Daisy',    breed: 'Beagle Mix',     age: '3 yrs', sex: 'Female', color: 'Tricolor',   status: 'Available', weight: 9,  condition: 'Healthy',    intake: '2025-02-25', barangay: 'Cubao',     rescueMethod: 'Reported', notes: 'Loves to run.', emoji: '🐕‍🦺' },
      { id: 'dog10', name: 'Spike',    breed: 'Aspin',          age: '4 yrs', sex: 'Male',   color: 'Black',      status: 'Adopted',   weight: 13, condition: 'Healthy',    intake: '2024-10-05', barangay: 'Tondo',     rescueMethod: 'Surrender',notes: 'Senior dog lover.', emoji: '🐶' },
      { id: 'dog11', name: 'Bella',    breed: 'Golden Mix',     age: '2 yrs', sex: 'Female', color: 'Golden',     status: 'Available', weight: 16, condition: 'Healthy',    intake: '2025-04-02', barangay: 'Malate',    rescueMethod: 'Patrol',   notes: 'Super friendly.', emoji: '🦮' },
      { id: 'dog12', name: 'Bruno',    breed: 'Rottweiler Mix', age: '3 yrs', sex: 'Male',   color: 'Black/Brown',status: 'Available', weight: 22, condition: 'Healthy',    intake: '2025-04-10', barangay: 'Sampaloc',  rescueMethod: 'Reported', notes: 'Needs socialization.', emoji: '🐕' },
    ],
    intakes: [
      { id: 'int1', dogId: 'dog1',  date: '2024-11-10', location: 'Rizal St., Poblacion',     barangay: 'Poblacion',    condition: 'Good',     rescueMethod: 'Reported', officer: 'Juan dela Cruz',   notes: 'Dog reported by neighbor.' },
      { id: 'int2', dogId: 'dog2',  date: '2024-12-01', location: 'San Roque Market Area',    barangay: 'San Roque',    condition: 'Good',     rescueMethod: 'Patrol',   officer: 'Juan dela Cruz',   notes: 'Found during patrol.' },
      { id: 'int3', dogId: 'dog3',  date: '2024-09-15', location: 'Bagong Silang Blk 40',     barangay: 'Bagong Silang',condition: 'Good',     rescueMethod: 'Surrender',officer: 'Maria Santos',     notes: 'Owner surrendered.' },
      { id: 'int4', dogId: 'dog4',  date: '2025-01-05', location: 'Sta. Cruz Elementary',     barangay: 'Sta. Cruz',    condition: 'Good',     rescueMethod: 'Reported', officer: 'Juan dela Cruz',   notes: 'Abandoned near school.' },
      { id: 'int5', dogId: 'dog5',  date: '2025-02-10', location: 'Talipapa Public Market',   barangay: 'Talipapa',     condition: 'Poor',     rescueMethod: 'Rescue',   officer: 'Maria Santos',     notes: 'Severe mange case.' },
      { id: 'int6', dogId: 'dog6',  date: '2025-01-20', location: 'Novaliches Proper',        barangay: 'Novaliches',   condition: 'Good',     rescueMethod: 'Patrol',   officer: 'Juan dela Cruz',   notes: 'Roaming near dam.' },
      { id: 'int7', dogId: 'dog8',  date: '2025-03-18', location: 'Kamuning Rd.',             barangay: 'Kamuning',     condition: 'Fair',     rescueMethod: 'Rescue',   officer: 'Maria Santos',     notes: 'Suspected rabies exposure.' },
    ],
    vetRecords: [
      { id: 'vet1', dogId: 'dog1', date: '2024-11-12', vet: 'Dr. Santos', findings: 'Healthy, no issues', treatment: 'Deworming, Flea treatment', weight: 11.5, nextVisit: '2025-05-12', vaccinated: true, vaccines: ['Rabies','5-in-1'] },
      { id: 'vet2', dogId: 'dog2', date: '2024-12-05', vet: 'Dr. Santos', findings: 'Minor ear infection', treatment: 'Ear drops, Antibiotics', weight: 13.8, nextVisit: '2025-06-05', vaccinated: true, vaccines: ['Rabies','5-in-1','Bordetella'] },
      { id: 'vet3', dogId: 'dog5', date: '2025-02-12', vet: 'Dr. Santos', findings: 'Severe mange, underweight', treatment: 'Anti-mange injection, Vitamins', weight: 4.2, nextVisit: '2025-03-12', vaccinated: false, vaccines: [] },
      { id: 'vet4', dogId: 'dog8', date: '2025-03-20', vet: 'Dr. Santos', findings: 'Slight lethargy, bites observed', treatment: 'Wound cleaning, Observation', weight: 10.9, nextVisit: '2025-04-20', vaccinated: false, vaccines: [] },
      { id: 'vet5', dogId: 'dog6', date: '2025-01-22', vet: 'Dr. Santos', findings: 'Healthy', treatment: 'Annual booster', weight: 19.5, nextVisit: '2026-01-22', vaccinated: true, vaccines: ['Rabies','5-in-1'] },
    ],
    adoptions: [
      { id: 'adp1', dogId: 'dog3',  applicant: 'Pedro Gomez',    email: 'pedro@example.com',  phone: '09171234567', address: 'Quezon City', reason: 'Family companion', status: 'Completed', date: '2024-10-01', source: 'admin' },
      { id: 'adp2', dogId: 'dog10', applicant: 'Liza Tan',       email: 'liza@example.com',   phone: '09189876543', address: 'Marikina',    reason: 'Love of dogs',    status: 'Completed', date: '2024-11-15', source: 'admin' },
      { id: 'adp3', dogId: 'dog1',  applicant: 'Carlo Reyes',    email: 'carlo@example.com',  phone: '09201112222', address: 'Caloocan',    reason: 'Want a guard dog', status: 'Pending', date: '2025-03-10', source: 'admin' },
      { id: 'adp4', dogId: 'dog4',  applicant: 'Maria Buenaventura', email: 'mbuena@example.com', phone: '09331234567', address: 'Pasig', reason: 'Kids love dogs', status: 'Pending', date: '2025-03-22', source: 'admin' },
      { id: 'adp5', dogId: 'dog9',  applicant: 'Guest Applicant',email: 'guest@example.com',  phone: '09990001111', address: 'Makati',      reason: 'Active lifestyle companion', status: 'Pending', date: '2025-04-01', source: 'guest' },
    ],
    activities: [
      { id: 'act1', dogId: 'dog1',  type: 'Feeding',    description: 'Morning feeding — 200g kibble', time: '07:00', date: '2025-04-15', staff: 'Juan dela Cruz',  done: true },
      { id: 'act2', dogId: 'dog2',  type: 'Exercise',   description: 'Leash walk — 30 minutes',       time: '08:00', date: '2025-04-15', staff: 'Juan dela Cruz',  done: true },
      { id: 'act3', dogId: 'dog5',  type: 'Medical',    description: 'Anti-mange treatment round 2',  time: '09:30', date: '2025-04-15', staff: 'Dr. Santos',      done: true },
      { id: 'act4', dogId: 'dog8',  type: 'Observation',description: 'Daily health check',            time: '10:00', date: '2025-04-15', staff: 'Dr. Santos',      done: false },
      { id: 'act5', dogId: 'dog4',  type: 'Grooming',   description: 'Bath and blow dry',             time: '11:00', date: '2025-04-15', staff: 'Ana Reyes',       done: false },
      { id: 'act6', dogId: 'dog6',  type: 'Feeding',    description: 'Afternoon feeding — 300g kibble',time: '17:00', date: '2025-04-15', staff: 'Juan dela Cruz',  done: false },
      { id: 'act7', dogId: 'dog9',  type: 'Exercise',   description: 'Group play session',            time: '16:00', date: '2025-04-15', staff: 'Ana Reyes',       done: false },
      { id: 'act8', dogId: 'dog7',  type: 'Training',   description: 'Basic commands practice',       time: '14:00', date: '2025-04-15', staff: 'Juan dela Cruz',  done: false },
    ],
  };

  /* ---------- Storage Helpers ---------- */
  function load(key) {
    try { return JSON.parse(localStorage.getItem('pawtrack_' + key)); } catch { return null; }
  }
  function save(key, val) {
    localStorage.setItem('pawtrack_' + key, JSON.stringify(val));
  }
  function init() {
    if (!load('seeded')) {
      Object.keys(SEED).forEach(k => save(k, SEED[k]));
      save('seeded', true);
    }
  }

  /* ---------- Generic CRUD ---------- */
  function getAll(key)         { return load(key) || []; }
  function getById(key, id)    { return getAll(key).find(x => x.id === id) || null; }
  function add(key, item)      { const list = getAll(key); list.push(item); save(key, list); }
  function update(key, id, patch) {
    const list = getAll(key).map(x => x.id === id ? { ...x, ...patch } : x);
    save(key, list);
  }
  function remove(key, id)     { save(key, getAll(key).filter(x => x.id !== id)); }
  function genId(prefix)       { return prefix + Date.now() + Math.random().toString(36).slice(2,6); }

  /* ---------- Auth ---------- */
  function currentUser()  { return load('currentUser'); }
  function login(email, password) {
    const acc = getAll('accounts').find(a => a.email === email && a.password === password);
    if (!acc) return { ok: false, msg: 'Invalid email or password.' };
    if (!acc.approved) return { ok: false, msg: 'Your account is pending admin approval.' };
    save('currentUser', acc);
    return { ok: true, user: acc };
  }
  function logout() { localStorage.removeItem('pawtrack_currentUser'); }
  function requireAuth() {
    if (!currentUser()) { window.location.href = 'login.html'; }
  }
  function requireAdmin() {
    const u = currentUser();
    if (!u || u.role !== 'Admin') { window.location.href = 'dashboard.html'; }
  }

  /* ---------- Domain helpers ---------- */
  function dogName(id) {
    const d = getById('dogs', id);
    return d ? d.name : id;
  }
  function availableDogs() {
    return getAll('dogs').filter(d => d.status === 'Available');
  }
  function pendingAdoptions() {
    return getAll('adoptions').filter(a => a.status === 'Pending');
  }
  function medicalAlerts() {
    const dogs = getAll('dogs').filter(d => d.status === 'Medical' || d.status === 'Quarantine');
    return dogs;
  }
  function vaccineAlerts() {
    const today = new Date();
    return getAll('vetRecords').filter(r => {
      if (!r.nextVisit) return false;
      const diff = (new Date(r.nextVisit) - today) / 86400000;
      return diff <= 30;
    });
  }
  function stats() {
    const dogs       = getAll('dogs');
    const intakes    = getAll('intakes');
    const adoptions  = getAll('adoptions');
    const activities = getAll('activities');
    return {
      totalDogs:     dogs.length,
      available:     dogs.filter(d => d.status === 'Available').length,
      adopted:       dogs.filter(d => d.status === 'Adopted').length,
      medical:       dogs.filter(d => d.status === 'Medical').length,
      quarantine:    dogs.filter(d => d.status === 'Quarantine').length,
      totalIntakes:  intakes.length,
      pendingAdopt:  adoptions.filter(a => a.status === 'Pending').length,
      todayTasks:    activities.filter(a => a.date === today()).length,
      doneTasks:     activities.filter(a => a.date === today() && a.done).length,
    };
  }
  function today() {
    return new Date().toISOString().slice(0,10);
  }

  /* ---------- Public API ---------- */
  return {
    init, load, save, genId,
    getAll, getById, add, update, remove,
    currentUser, login, logout, requireAuth, requireAdmin,
    dogName, availableDogs, pendingAdoptions, medicalAlerts, vaccineAlerts,
    stats, today,
  };
})();

// Auto-initialise seed data
PawTrack.init();
