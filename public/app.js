// ═══════════════════════════════════════
//  PRE-LOADED COMPANIES DATA
// ═══════════════════════════════════════
const COMPANIES = [
  { id:'c1', name:'Infosys', industry:'Information Technology', size:'300,000+ employees', location:'Bangalore, Karnataka', website:'https://infosys.com', desc:'Infosys is a global leader in next-generation digital services and consulting. We enable clients in 46 countries to navigate their digital transformation.', color:'#0052cc', jobs:[] },
  { id:'c2', name:'Wipro', industry:'Information Technology', size:'250,000+ employees', location:'Bangalore, Karnataka', website:'https://wipro.com', desc:'Wipro is a leading global information technology, consulting and business process services company. We harness the power of cognitive computing and more.', color:'#006400', jobs:[] },
  { id:'c3', name:'TCS', industry:'Information Technology', size:'600,000+ employees', location:'Mumbai, Maharashtra', website:'https://tcs.com', desc:'Tata Consultancy Services is an IT services, consulting and business solutions organization that has been partnering with the world\'s largest businesses.', color:'#003087', jobs:[] },
  { id:'c4', name:'Amazon', industry:'E-Commerce & Cloud', size:'1,500,000+ employees', location:'Hyderabad, Telangana', website:'https://amazon.in', desc:'Amazon is guided by four principles: customer obsession, passion for invention, commitment to operational excellence and long-term thinking.', color:'#ff9900', jobs:[] },
  { id:'c5', name:'Flipkart', industry:'E-Commerce', size:'30,000+ employees', location:'Bangalore, Karnataka', website:'https://flipkart.com', desc:'Flipkart is India\'s leading e-commerce marketplace. We offer over 150 million products across 80+ categories. We\'re driven by our purpose of transforming commerce.', color:'#2874f0', jobs:[] },
  { id:'c6', name:'Razorpay', industry:'FinTech', size:'3,000+ employees', location:'Bangalore, Karnataka', website:'https://razorpay.com', desc:'Razorpay is building innovative fintech products for businesses. We are on a mission to revolutionize money movement for businesses in India and Southeast Asia.', color:'#3395ff', jobs:[] },
  { id:'c7', name:'Swiggy', industry:'Food Technology', size:'5,000+ employees', location:'Bangalore, Karnataka', website:'https://swiggy.com', desc:'Swiggy is India\'s leading on-demand delivery platform with a tech-first approach to logistics and a solution-first approach to consumer demands.', color:'#fc8019', jobs:[] },
  { id:'c8', name:'Byju\'s', industry:'Education & EdTech', size:'10,000+ employees', location:'Bangalore, Karnataka', website:'https://byjus.com', desc:'BYJU\'S is a global edtech company that offers highly adaptive, engaging and effective learning programs for students across grades K-12 and beyond.', color:'#6c5ce7', jobs:[] },
];

// PRE-LOADED JOBS
const PRESET_JOBS = [
  { _id:'j1', title:'Frontend Developer', company:'Infosys', companyId:'c1', jobType:'Full Time', location:'Bangalore', salary:'₹4.5 LPA', experience:'Fresher', skills:'HTML, CSS, JavaScript, React', description:'We are looking for a passionate Frontend Developer to join our growing team. You will be responsible for building and maintaining high-quality web applications. Work with modern frameworks like React and deliver pixel-perfect UIs.', openings:'5', workMode:'Hybrid', deadline:'2026-05-30', postedBy:'employer1', createdAt:new Date().toISOString() },
  { _id:'j2', title:'Backend Developer (Node.js)', company:'Wipro', companyId:'c2', jobType:'Full Time', location:'Bangalore', salary:'₹5 LPA', experience:'1-3 years', skills:'Node.js, Express, MongoDB, REST API', description:'Join Wipro\'s engineering team to build scalable backend services. You will design REST APIs, work with MongoDB and collaborate with frontend teams. Strong problem-solving skills required.', openings:'3', workMode:'On-site', deadline:'2026-05-15', postedBy:'employer2', createdAt:new Date().toISOString() },
  { _id:'j3', title:'Data Analyst', company:'TCS', companyId:'c3', jobType:'Full Time', location:'Mumbai', salary:'₹4 LPA', experience:'Fresher', skills:'Python, SQL, Excel, Power BI, Tableau', description:'TCS is hiring fresher Data Analysts to work on large-scale data projects. You will analyze business data, create dashboards and present insights to stakeholders. Knowledge of Python and SQL is mandatory.', openings:'8', workMode:'Hybrid', deadline:'2026-06-10', postedBy:'employer3', createdAt:new Date().toISOString() },
  { _id:'j4', title:'Software Development Engineer', company:'Amazon', companyId:'c4', jobType:'Full Time', location:'Hyderabad', salary:'₹15 LPA', experience:'1-3 years', skills:'Java, Data Structures, Algorithms, AWS', description:'Amazon is looking for SDEs to build and operate highly available distributed systems. You will own entire features end-to-end, working closely with PMs and designers on products used by millions.', openings:'10', workMode:'On-site', deadline:'2026-05-20', postedBy:'employer4', createdAt:new Date().toISOString() },
  { _id:'j5', title:'Full Stack Developer', company:'Flipkart', companyId:'c5', jobType:'Full Time', location:'Bangalore', salary:'₹8 LPA', experience:'1-3 years', skills:'React, Node.js, MongoDB, Docker', description:'Flipkart is seeking a Full Stack Developer to work on our e-commerce platform. You will build features for our web and mobile apps that serve 400M+ users. Agile environment with fast iterations.', openings:'4', workMode:'Hybrid', deadline:'2026-05-25', postedBy:'employer5', createdAt:new Date().toISOString() },
  { _id:'j6', title:'React Native Developer', company:'Razorpay', companyId:'c6', jobType:'Full Time', location:'Bangalore', salary:'₹6 LPA', experience:'1-3 years', skills:'React Native, JavaScript, iOS, Android', description:'Build Razorpay\'s mobile payment apps used by millions of customers. You will own the mobile development lifecycle from design to deployment. Experience with payment integrations is a plus.', openings:'2', workMode:'Remote', deadline:'2026-06-01', postedBy:'employer6', createdAt:new Date().toISOString() },
  { _id:'j7', title:'Python Developer (ML)', company:'Swiggy', companyId:'c7', jobType:'Full Time', location:'Bangalore', salary:'₹7 LPA', experience:'1-3 years', skills:'Python, Machine Learning, TensorFlow, SQL', description:'Swiggy\'s Data team is looking for a Python Developer to build recommendation systems and demand forecasting models. You will work on real-time ML pipelines that power our food discovery engine.', openings:'3', workMode:'Hybrid', deadline:'2026-05-28', postedBy:'employer7', createdAt:new Date().toISOString() },
  { _id:'j8', title:'UI/UX Designer', company:'Byju\'s', companyId:'c8', jobType:'Full Time', location:'Bangalore', salary:'₹5 LPA', experience:'Fresher', skills:'Figma, Adobe XD, UI Design, Prototyping', description:'BYJU\'S is looking for a creative UI/UX Designer to craft beautiful learning experiences for millions of students. You will work with product teams to design intuitive interfaces for web and mobile.', openings:'2', workMode:'On-site', deadline:'2026-06-15', postedBy:'employer8', createdAt:new Date().toISOString() },
  { _id:'j9', title:'DevOps Engineer', company:'Infosys', companyId:'c1', jobType:'Full Time', location:'Pune', salary:'₹6 LPA', experience:'1-3 years', skills:'Docker, Kubernetes, AWS, CI/CD, Jenkins', description:'Infosys DevOps team is hiring engineers to manage our cloud infrastructure. You will automate deployment pipelines, monitor systems and ensure 99.9% uptime for client applications.', openings:'4', workMode:'Hybrid', deadline:'2026-05-31', postedBy:'employer1', createdAt:new Date().toISOString() },
  { _id:'j10', title:'Android Developer', company:'Flipkart', companyId:'c5', jobType:'Full Time', location:'Bangalore', salary:'₹7 LPA', experience:'1-3 years', skills:'Android, Kotlin, Java, REST API', description:'Join Flipkart\'s mobile team to build the Android app used by 300M+ users. You will develop new features, fix bugs and optimize performance for low-end devices across India.', openings:'3', workMode:'On-site', deadline:'2026-06-05', postedBy:'employer5', createdAt:new Date().toISOString() },
  { _id:'j11', title:'Fresher Software Engineer', company:'Wipro', companyId:'c2', jobType:'Full Time', location:'Chennai', salary:'₹3.5 LPA', experience:'Fresher', skills:'C, Java, Data Structures, DBMS, OS', description:'Wipro is hiring fresh graduates for its WILP and Turbo programs. You will go through an intensive training program and then be deployed on client projects. Great opportunity for 2025/2026 pass-outs.', openings:'50', workMode:'On-site', deadline:'2026-07-01', postedBy:'employer2', createdAt:new Date().toISOString() },
  { _id:'j12', title:'Remote Frontend Intern', company:'Razorpay', companyId:'c6', jobType:'Internship', location:'Remote', salary:'₹20,000/month', experience:'Fresher', skills:'HTML, CSS, JavaScript, React', description:'6-month paid internship at Razorpay working on the dashboard frontend. Great opportunity to learn from senior engineers and contribute to products used by 8M+ businesses. PPO opportunity available.', openings:'5', workMode:'Remote', deadline:'2026-05-20', postedBy:'employer6', createdAt:new Date().toISOString() },
];

// ═══════════════════════════════════════
//  CONFIG & STATE
// ═══════════════════════════════════════
const API = 'http://localhost:3000/api';
let currentUser = JSON.parse(sessionStorage.getItem('hh_user')) || null;
let applyJobId   = null;
let allJobs      = [...PRESET_JOBS];

// Color palette for logos
const COLORS = ['#2563eb','#7c3aed','#059669','#dc2626','#d97706','#0891b2','#be185d','#4f46e5'];
function getColor(str) { let h=0; for(let c of str) h=(h*31+c.charCodeAt(0))%COLORS.length; return COLORS[h]; }
function getInitials(n) { return n.split(' ').map(w=>w[0]).join('').substring(0,3).toUpperCase(); }

// ═══════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function gotoDashboard() {
  if (!currentUser) return showPage('login-page');
  if (currentUser.role === 'admin')    { showPage('admin-dash');    loadAdminData(); }
  else if (currentUser.role === 'employer') { showPage('employer-dash'); loadMyJobs(); loadCompanyProfileTab(); }
  else { showPage('seeker-dash'); loadMyApps(); loadSeekerProfile(); loadResumeTab(); }
}

function dTab(btn, id) {
  btn.closest('.dash-wrap').querySelectorAll('.dtab').forEach(t => t.classList.remove('active'));
  btn.closest('.dash-wrap').querySelectorAll('.dtab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
}

function updateNav() {
  const loggedIn = !!currentUser;
  document.getElementById('nav-login').style.display    = loggedIn ? 'none' : '';
  document.getElementById('nav-register').style.display = loggedIn ? 'none' : '';
  document.getElementById('nav-logout').style.display   = loggedIn ? '' : 'none';
  document.getElementById('nav-dashboard').style.display = loggedIn ? '' : 'none';
}

// ═══════════════════════════════════════
//  MESSAGES
// ═══════════════════════════════════════
function setMsg(id, text, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = 'msg-box ' + (type === 'ok' ? 'ok' : type === 'err' ? 'err' : '');
}

// ═══════════════════════════════════════
//  ROLE TOGGLE
// ═══════════════════════════════════════
function setRole(role) {
  document.getElementById('btn-seeker').classList.toggle('active', role === 'seeker');
  document.getElementById('btn-employer').classList.toggle('active', role === 'employer');
  document.getElementById('seeker-extra').style.display   = role === 'seeker'   ? 'block' : 'none';
  document.getElementById('employer-extra').style.display = role === 'employer' ? 'block' : 'none';
}
function getRole() { return document.getElementById('btn-seeker').classList.contains('active') ? 'seeker' : 'employer'; }

function onResumeChange() {
  const f = document.getElementById('r-resume').files[0];
  document.getElementById('upload-text').textContent = f ? '✅ ' + f.name : 'Click to upload your resume';
}

// ═══════════════════════════════════════
//  REGISTER
// ═══════════════════════════════════════
async function register() {
  const name  = document.getElementById('r-name').value.trim();
  const email = document.getElementById('r-email').value.trim();
  const pass  = document.getElementById('r-pass').value;
  const role  = getRole();

  if (!name || !email || !pass) return setMsg('r-msg','Please fill all required fields.','err');
  if (pass.length < 6)          return setMsg('r-msg','Password must be at least 6 characters.','err');

  const body = { name, email, password: pass, role };

  if (role === 'seeker') {
    const skills = document.getElementById('r-skills').value.trim();
    if (!skills) return setMsg('r-msg','Please enter your skills.','err');
    body.skills   = skills;
    body.location = document.getElementById('r-loc').value.trim();
    const rf = document.getElementById('r-resume').files[0];
    body.resumeName = rf ? rf.name : '';
  } else {
    const company = document.getElementById('r-company').value.trim();
    const industry = document.getElementById('r-industry').value;
    const desc = document.getElementById('r-desc').value.trim();
    if (!company)  return setMsg('r-msg','Please enter company name.','err');
    if (!industry) return setMsg('r-msg','Please select an industry.','err');
    if (!desc)     return setMsg('r-msg','Please describe your company.','err');
    body.company         = company;
    body.industry        = industry;
    body.companySize     = document.getElementById('r-size').value;
    body.companyLocation = document.getElementById('r-cloc').value.trim();
    body.website         = document.getElementById('r-web').value.trim();
    body.companyDesc     = desc;
  }

  try {
    const res  = await fetch(`${API}/register`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    const data = await res.json();
    if (!res.ok) return setMsg('r-msg', data.error || 'Registration failed.', 'err');
    setMsg('r-msg','✅ Account created! Redirecting to login...','ok');
    setTimeout(() => showPage('login-page'), 1400);
  } catch {
    setMsg('r-msg','❌ Cannot connect to server. Make sure backend is running.','err');
  }
}

// ═══════════════════════════════════════
//  LOGIN
// ═══════════════════════════════════════
async function login() {
  const email = document.getElementById('l-email').value.trim();
  const pass  = document.getElementById('l-pass').value;
  if (!email || !pass) return setMsg('l-msg','Enter email and password.','err');

  try {
    const res  = await fetch(`${API}/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email, password:pass }) });
    const data = await res.json();
    if (!res.ok) return setMsg('l-msg', data.error || 'Login failed.', 'err');
    currentUser = data.user;
    sessionStorage.setItem('hh_user', JSON.stringify(currentUser));
    document.getElementById('l-email').value = '';
    document.getElementById('l-pass').value  = '';
    updateNav();
    gotoDashboard();
  } catch {
    setMsg('l-msg','❌ Cannot connect to server.','err');
  }
}

// ═══════════════════════════════════════
//  LOGOUT
// ═══════════════════════════════════════
function logout() {
  currentUser = null;
  sessionStorage.removeItem('hh_user');
  updateNav();
  showPage('home');
  renderHomeJobs();
  renderHomeCompanies();
}

// ═══════════════════════════════════════
//  HERO SEARCH
// ═══════════════════════════════════════
function heroSearch() {
  const q = document.getElementById('hero-q').value.trim();
  showPage('jobs-page');
  document.getElementById('job-search').value = q;
  renderJobs();
}
function filterTag(tag) {
  showPage('jobs-page');
  document.getElementById('job-search').value = tag;
  renderJobs();
}

// ═══════════════════════════════════════
//  FETCH + MERGE JOBS
// ═══════════════════════════════════════
async function fetchJobs() {
  try {
    const res  = await fetch(`${API}/jobs`);
    const dbJobs = await res.json();
    // merge preset + db jobs, avoid duplicates by _id
    const presetIds = new Set(PRESET_JOBS.map(j => j._id));
    const newJobs = dbJobs.filter(j => !presetIds.has(j._id));
    allJobs = [...PRESET_JOBS, ...newJobs];
  } catch {
    allJobs = [...PRESET_JOBS];
  }
}

// ═══════════════════════════════════════
//  RENDER JOBS
// ═══════════════════════════════════════
function renderJobs() {
  const q       = (document.getElementById('job-search')?.value || '').toLowerCase();
  const checked = [...document.querySelectorAll('#jobs-page .filter-opts input:checked')].map(c => c.value);

  let filtered = allJobs.filter(j => {
    const matchQ = !q ||
      j.title.toLowerCase().includes(q) ||
      (j.company||'').toLowerCase().includes(q) ||
      (j.skills||'').toLowerCase().includes(q) ||
      (j.location||'').toLowerCase().includes(q);

    let matchF = true;
    if (checked.length) {
      matchF = checked.every(f => {
        if (['Full Time','Part Time','Remote','Internship'].includes(f)) return (j.jobType||'') === f || (j.location||'').includes(f);
        if (['Fresher','1-3','3-5','5+'].includes(f)) return (j.experience||'').includes(f);
        return (j.location||'').includes(f);
      });
    }
    return matchQ && matchF;
  });

  const count = document.getElementById('jobs-count');
  if (count) count.textContent = `${filtered.length} job${filtered.length !== 1?'s':''} found`;

  const container = document.getElementById('jobs-container');
  container.innerHTML = filtered.length
    ? filtered.map(j => jobCardHTML(j, true)).join('')
    : '<div class="empty-msg">No jobs match your search. Try different keywords or clear filters.</div>';
}

function clearFilters() {
  document.querySelectorAll('#jobs-page .filter-opts input').forEach(c => c.checked = false);
  document.getElementById('job-search').value = '';
  renderJobs();
}

// ═══════════════════════════════════════
//  JOB CARD HTML
// ═══════════════════════════════════════
function jobCardHTML(j, showApply = false) {
  const color  = getColor(j.company || 'A');
  const skills = (j.skills||'').split(',').slice(0,4).map(s => `<span class="skill-tag">${esc(s.trim())}</span>`).join('');
  const typeClass = j.jobType === 'Remote' ? 'type-remote' : j.jobType === 'Internship' ? 'type-intern' : j.jobType === 'Part Time' ? 'type-part' : 'type-full';
  return `
    <div class="job-card" onclick="openJobDetail('${j._id}')">
      <div class="jc-head">
        <div class="jc-logo" style="background:${color}">${getInitials(j.company||'CO')}</div>
        <span class="jc-type ${typeClass}">${j.jobType||'Full Time'}</span>
      </div>
      <p class="jc-title">${esc(j.title)}</p>
      <p class="jc-company">${esc(j.company||'')}</p>
      <div class="jc-meta">
        <span class="jc-tag">📍 ${esc(j.location||'')}</span>
        <span class="jc-tag">🎓 ${esc(j.experience||'Any')}</span>
        ${j.openings ? `<span class="jc-tag">👥 ${j.openings} openings</span>` : ''}
      </div>
      <p class="jc-desc">${esc((j.description||'').substring(0,100))}...</p>
      <div class="jc-skills">${skills}</div>
      <div class="jc-footer">
        <span class="jc-sal">${esc(j.salary||'Not disclosed')}</span>
        <button class="btn-apply" onclick="event.stopPropagation();triggerApply('${j._id}','${esc(j.title)}')">Apply Now</button>
      </div>
    </div>`;
}

// ═══════════════════════════════════════
//  HOME JOBS & COMPANIES
// ═══════════════════════════════════════
function renderHomeJobs() {
  const el = document.getElementById('home-jobs');
  if (!el) return;
  const featured = allJobs.slice(0, 6);
  el.innerHTML = featured.map(j => jobCardHTML(j)).join('');
}

function renderHomeCompanies() {
  const el = document.getElementById('home-companies');
  if (!el) return;
  el.innerHTML = COMPANIES.slice(0,8).map(c => {
    const jobCount = allJobs.filter(j => j.companyId === c.id || j.company === c.name).length;
    return `
      <div class="co-mini" onclick="showPage('companies-page');renderCompanies()">
        <div class="co-mini-logo" style="background:${c.color}">${getInitials(c.name)}</div>
        <h4>${esc(c.name)}</h4>
        <p>${esc(c.industry)}</p>
        <p class="open-jobs">${jobCount} open position${jobCount!==1?'s':''}</p>
      </div>`;
  }).join('');
}

// ═══════════════════════════════════════
//  COMPANIES PAGE
// ═══════════════════════════════════════
function renderCompanies() {
  const q  = (document.getElementById('co-search')?.value || '').toLowerCase();
  const el = document.getElementById('companies-container');

  // Merge preset companies with registered employer companies
  let companyList = [...COMPANIES];

  // Add any registered employers from DB if available
  fetch(`${API}/admin/users`).then(r => r.json()).then(users => {
    const employers = users.filter(u => u.role === 'employer');
    employers.forEach(e => {
      if (!companyList.find(c => c.name === e.company)) {
        companyList.push({ id:e._id, name:e.company||e.name, industry:e.industry||'Technology', size:e.companySize||'N/A', location:e.companyLocation||'India', website:e.website||'', desc:e.companyDesc||'A great company with exciting opportunities.', color:getColor(e.company||e.name) });
      }
    });
    drawCompanies(companyList, q, el);
  }).catch(() => drawCompanies(companyList, q, el));
}

function drawCompanies(list, q, el) {
  const filtered = q ? list.filter(c => c.name.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)) : list;

  if (!filtered.length) { el.innerHTML = '<div class="empty-msg">No companies found.</div>'; return; }

  el.innerHTML = filtered.map(c => {
    const jobCount = allJobs.filter(j => j.companyId === c.id || j.company === c.name).length;
    return `
      <div class="co-card">
        <div class="co-card-top">
          <div class="co-card-logo" style="background:${c.color}">${getInitials(c.name)}</div>
          <div>
            <p class="co-card-name">${esc(c.name)}</p>
            <p class="co-card-industry">${esc(c.industry)}</p>
          </div>
        </div>
        <p class="co-card-desc">${esc(c.desc)}</p>
        <div class="co-card-meta">
          <span class="co-meta-tag">👥 ${esc(c.size)}</span>
          <span class="co-meta-tag">📍 ${esc(c.location)}</span>
          ${c.website ? `<span class="co-meta-tag">🌐 ${esc(c.website)}</span>` : ''}
        </div>
        <div class="co-card-footer">
          <span class="co-open">💼 ${jobCount} open position${jobCount!==1?'s':''}</span>
          <button class="btn-view-jobs" onclick="filterTag('${esc(c.name)}');showPage('jobs-page');renderJobs()">View Jobs</button>
        </div>
      </div>`;
  }).join('');
}

// ═══════════════════════════════════════
//  JOB DETAIL MODAL
// ═══════════════════════════════════════
function openJobDetail(jobId) {
  const j = allJobs.find(x => x._id === jobId);
  if (!j) return;
  const color  = getColor(j.company||'A');
  const skills = (j.skills||'').split(',').map(s => `<span class="skill-tag">${esc(s.trim())}</span>`).join('');
  document.getElementById('job-modal-body').innerHTML = `
    <div class="jd-top">
      <div class="jd-logo" style="background:${color}">${getInitials(j.company||'CO')}</div>
      <div>
        <p class="jd-title">${esc(j.title)}</p>
        <p class="jd-company">${esc(j.company||'')}</p>
      </div>
    </div>
    <div class="jd-meta-row">
      <span class="jd-tag">📍 ${esc(j.location||'')}</span>
      <span class="jd-tag">💰 ${esc(j.salary||'Not disclosed')}</span>
      <span class="jd-tag">🎓 ${esc(j.experience||'Any')}</span>
      <span class="jd-tag">⏱ ${esc(j.jobType||'Full Time')}</span>
      ${j.openings ? `<span class="jd-tag">👥 ${j.openings} openings</span>` : ''}
      ${j.workMode ? `<span class="jd-tag">🏠 ${esc(j.workMode)}</span>` : ''}
      ${j.deadline ? `<span class="jd-tag">📅 Apply by ${j.deadline}</span>` : ''}
    </div>
    <div class="jd-section">
      <h4>Job Description</h4>
      <p>${esc(j.description||'').replace(/\n/g,'<br/>')}</p>
    </div>
    <div class="jd-section">
      <h4>Skills Required</h4>
      <div class="jd-skills">${skills}</div>
    </div>
    <br/>
    <button class="btn-submit" onclick="closeModals();triggerApply('${j._id}','${esc(j.title)}')">Apply for this Job →</button>`;
  document.getElementById('job-modal').classList.remove('hidden');
}

// ═══════════════════════════════════════
//  APPLY
// ═══════════════════════════════════════
function triggerApply(jobId, jobTitle) {
  if (!currentUser) { alert('Please login or register as a Job Seeker to apply.'); return showPage('login-page'); }
  if (currentUser.role !== 'seeker') { alert('Only Job Seekers can apply for jobs. Please login as a Job Seeker.'); return; }
  applyJobId = jobId;
  document.getElementById('apply-job-name').textContent = jobTitle;
  document.getElementById('apply-cover').value = '';
  setMsg('apply-msg','');
  // Show resume status
  document.getElementById('apply-resume-info').textContent = currentUser.resumeName
    ? `📄 Resume attached: ${currentUser.resumeName}`
    : '⚠️ No resume uploaded. Consider updating your profile with a resume.';
  document.getElementById('apply-modal').classList.remove('hidden');
}

function closeModals() {
  document.getElementById('job-modal').classList.add('hidden');
  document.getElementById('apply-modal').classList.add('hidden');
  applyJobId = null;
}

async function submitApplication() {
  const cover = document.getElementById('apply-cover').value.trim();

  // ✅ FIX: Skip API call for preset/demo jobs (not real MongoDB IDs)
  const presetIds = ['j1','j2','j3','j4','j5','j6','j7','j8','j9','j10','j11','j12'];
  if (presetIds.includes(applyJobId)) {
    const job = allJobs.find(j => j._id === applyJobId);
    const localApps = JSON.parse(localStorage.getItem('preset_apps') || '[]');
    localApps.push({
      jobId: { _id: applyJobId, title: job?.title, company: job?.company },
      status: 'pending',
      appliedAt: new Date().toISOString(),
      coverLetter: cover
    });
    localStorage.setItem('preset_apps', JSON.stringify(localApps));
    setMsg('apply-msg', '✅ Application submitted!', 'ok');
    setTimeout(() => { closeModals(); gotoDashboard(); }, 1500);
    return;
  }
  try {
    const res  = await fetch(`${API}/applications`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ jobId:applyJobId, seekerId:currentUser._id, coverLetter:cover })
    });
    const data = await res.json();
    if (!res.ok) return setMsg('apply-msg', data.error||'Failed to apply.', 'err');
    setMsg('apply-msg','✅ Application submitted successfully!','ok');
    setTimeout(() => { closeModals(); gotoDashboard(); }, 1500);
  } catch {
    setMsg('apply-msg','❌ Cannot connect to server.','err');
  }
}

// ═══════════════════════════════════════
//  SEEKER DASHBOARD
// ═══════════════════════════════════════
async function loadMyApps() {
  const el = document.getElementById('s-apps-list');
  el.innerHTML = '<p style="color:var(--muted)">Loading...</p>';

  // ✅ Load preset apps from localStorage
  const localApps = JSON.parse(localStorage.getItem('preset_apps') || '[]');

  try {
    const res  = await fetch(`${API}/applications/seeker/${currentUser._id}`);
    const apps = await res.json();
    const allApps = [...localApps, ...apps]; // ✅ merge both

    if (!allApps.length) {
      el.innerHTML = '<div class="empty-msg">No applications yet. Browse jobs and apply!</div>';
      return;
    }
    el.innerHTML = allApps.map(a => {
      const j = a.jobId;
      const color = j ? getColor(j.company||'A') : '#999';
      return `
        <div class="app-card">
          <div class="app-card-logo" style="background:${color}">${j ? getInitials(j.company||'CO') : '?'}</div>
          <div class="app-card-info">
            <h4>${j ? esc(j.title) : '(Job removed)'}</h4>
            <p>🏢 ${j ? esc(j.company||'') : ''} &nbsp;|&nbsp; 📍 ${j ? esc(j.location||'') : ''} &nbsp;|&nbsp; 💰 ${j ? esc(j.salary||'') : ''}</p>
            <p>Applied: ${fmt(a.appliedAt)}</p>
            <span class="status-pill st-${a.status}">${a.status.toUpperCase()}</span>
          </div>
        </div>`;
    }).join('');
  } catch {
    // ✅ Fallback — show only local apps if server fails
    if (!localApps.length) {
      el.innerHTML = '<div class="empty-msg">No applications yet. Browse jobs and apply!</div>';
      return;
    }
    el.innerHTML = localApps.map(a => {
      const j = a.jobId;
      const color = j ? getColor(j.company||'A') : '#999';
      return `
        <div class="app-card">
          <div class="app-card-logo" style="background:${color}">${j ? getInitials(j.company||'CO') : '?'}</div>
          <div class="app-card-info">
            <h4>${j ? esc(j.title) : '(Job removed)'}</h4>
            <p>🏢 ${j ? esc(j.company||'') : ''}</p>
            <p>Applied: ${fmt(a.appliedAt)}</p>
            <span class="status-pill st-${a.status}">${a.status.toUpperCase()}</span>
          </div>
        </div>`;
    }).join('');
  }
}

function loadSeekerProfile() {
  document.getElementById('s-name').textContent     = currentUser.name;
  document.getElementById('s-role-text').textContent = `${currentUser.location || 'Job Seeker'} · Looking for opportunities`;
  document.getElementById('s-avatar').textContent   = currentUser.name[0].toUpperCase();
  if (currentUser.skills) {
    document.getElementById('s-skills-display').innerHTML =
      currentUser.skills.split(',').map(s => `<span>${esc(s.trim())}</span>`).join('');
  }
  document.getElementById('s-profile-content').innerHTML = `
    <div class="profile-card">
      <div class="profile-row"><span class="pr-label">Full Name</span><span class="pr-val">${esc(currentUser.name)}</span></div>
      <div class="profile-row"><span class="pr-label">Email</span><span class="pr-val">${esc(currentUser.email)}</span></div>
      <div class="profile-row"><span class="pr-label">Location</span><span class="pr-val">${esc(currentUser.location||'Not set')}</span></div>
      <div class="profile-row"><span class="pr-label">Skills</span><span class="pr-val">${esc(currentUser.skills||'Not set')}</span></div>
      <div class="profile-row"><span class="pr-label">Resume</span><span class="pr-val">${currentUser.resumeName ? '✅ '+esc(currentUser.resumeName) : '❌ Not uploaded'}</span></div>
    </div>`;
}

function loadResumeTab() {
  const el = document.getElementById('s-resume-content');
  if (currentUser.resumeName) {
    el.innerHTML = `
      <div class="resume-card has-resume">
        <div class="rc-icon">📄</div>
        <p class="rc-name">${esc(currentUser.resumeName)}</p>
        <p class="rc-hint">✅ Your resume is attached to all job applications</p>
        <p class="rc-hint" style="margin-top:8px">Employers can see your resume name when you apply</p>
      </div>`;
  } else {
    el.innerHTML = `
      <div class="resume-card">
        <div class="rc-icon">📂</div>
        <p class="rc-name">No Resume Uploaded</p>
        <p class="rc-hint">You didn't upload a resume during registration.</p>
        <p class="rc-hint" style="margin-top:8px;color:var(--red)">Tip: Register again with a PDF resume to improve your chances!</p>
      </div>`;
  }
}

// ═══════════════════════════════════════
//  EMPLOYER DASHBOARD
// ═══════════════════════════════════════
async function postJob() {
  const title = document.getElementById('p-title').value.trim();
  const desc  = document.getElementById('p-desc').value.trim();
  const loc   = document.getElementById('p-loc').value.trim();
  const skills = document.getElementById('p-skills').value.trim();
  if (!title || !desc || !loc || !skills) return setMsg('p-msg','Please fill all required fields.','err');

  const body = {
    title, description:desc, location:loc, salary:document.getElementById('p-sal').value.trim(),
    skills, jobType:document.getElementById('p-type').value, experience:document.getElementById('p-exp').value,
    openings:document.getElementById('p-open').value, workMode:document.getElementById('p-mode').value,
    deadline:document.getElementById('p-deadline').value,
    postedBy:currentUser._id, company:currentUser.company
  };

  try {
    const res  = await fetch(`${API}/jobs`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    const data = await res.json();
    if (!res.ok) return setMsg('p-msg', data.error||'Failed.', 'err');

    // Add to local allJobs so it shows immediately
    allJobs.push(data.job);
    setMsg('p-msg','✅ Job posted successfully! It\'s now live on the Jobs page.','ok');
    ['p-title','p-desc','p-loc','p-sal','p-skills','p-open','p-deadline'].forEach(id => document.getElementById(id).value='');
  } catch {
    setMsg('p-msg','❌ Server error.','err');
  }
}

async function loadMyJobs() {
  const el = document.getElementById('e-jobs-list');
  el.innerHTML = '<p style="color:var(--muted)">Loading...</p>';
  try {
    const res  = await fetch(`${API}/jobs/employer/${currentUser._id}`);
    const jobs = await res.json();
    if (!jobs.length) { el.innerHTML = '<div class="empty-msg">No jobs posted yet. Use Post Job tab.</div>'; return; }
    el.innerHTML = jobs.map(j => `
      <div class="listing-card">
        <h4>${esc(j.title)}</h4>
        <p>📍 ${esc(j.location)} &nbsp;|&nbsp; 💰 ${esc(j.salary||'N/A')} &nbsp;|&nbsp; ⏱ ${esc(j.jobType||'Full Time')}</p>
        <p>🎓 ${esc(j.experience||'Any')} &nbsp;|&nbsp; 👥 ${j.openings||'N/A'} openings &nbsp;|&nbsp; 🛠 ${esc(j.skills||'')}</p>
        <p>Posted: ${fmt(j.createdAt)}</p>
        <div class="listing-actions">
          <button class="btn-red" onclick="deleteJob('${j._id}')">🗑 Delete</button>
        </div>
      </div>`).join('');
  } catch { el.innerHTML = '<div class="empty-msg">❌ Error loading jobs.</div>'; }
}

async function deleteJob(id) {
  if (!confirm('Delete this job?')) return;
  await fetch(`${API}/jobs/${id}`, { method:'DELETE' });
  allJobs = allJobs.filter(j => j._id !== id);
  loadMyJobs();
}

function loadCompanyProfileTab() {
  document.getElementById('e-name').textContent     = currentUser.company || currentUser.name;
  document.getElementById('e-industry').textContent = currentUser.industry || 'Technology';
  document.getElementById('e-location').textContent = currentUser.companyLocation || '';
  document.getElementById('e-avatar').textContent   = getInitials(currentUser.company || currentUser.name);
  document.getElementById('e-company-content').innerHTML = `
    <div class="profile-card">
      <div class="profile-row"><span class="pr-label">Company Name</span><span class="pr-val">${esc(currentUser.company||'')}</span></div>
      <div class="profile-row"><span class="pr-label">Industry</span><span class="pr-val">${esc(currentUser.industry||'')}</span></div>
      <div class="profile-row"><span class="pr-label">Company Size</span><span class="pr-val">${esc(currentUser.companySize||'N/A')}</span></div>
      <div class="profile-row"><span class="pr-label">Location</span><span class="pr-val">${esc(currentUser.companyLocation||'N/A')}</span></div>
      <div class="profile-row"><span class="pr-label">Website</span><span class="pr-val">${esc(currentUser.website||'N/A')}</span></div>
      <div class="profile-row"><span class="pr-label">About</span><span class="pr-val">${esc(currentUser.companyDesc||'N/A')}</span></div>
      <div class="profile-row"><span class="pr-label">Contact Email</span><span class="pr-val">${esc(currentUser.email)}</span></div>
    </div>`;
}

// ═══════════════════════════════════════
//  ADMIN
// ═══════════════════════════════════════
async function loadAdminData() {
  try {
    const [uRes, jRes, aRes] = await Promise.all([
      fetch(`${API}/admin/users`), fetch(`${API}/admin/jobs`), fetch(`${API}/admin/applications`)
    ]);
    const [users, jobs, apps] = await Promise.all([uRes.json(), jRes.json(), aRes.json()]);

    document.getElementById('admin-stats-row').innerHTML = `
      <div class="ast"><h3>${users.length}</h3><p>Total Users</p></div>
      <div class="ast"><h3>${jobs.length + PRESET_JOBS.length}</h3><p>Total Jobs</p></div>
      <div class="ast"><h3>${apps.length}</h3><p>Applications</p></div>
      <div class="ast"><h3>${users.filter(u=>u.role==='employer').length}</h3><p>Companies</p></div>`;

    document.getElementById('a-users-list').innerHTML = users.map(u => `
      <div class="admin-row">
        <span><strong>${esc(u.name)}</strong> — ${esc(u.email)} &nbsp;<em>(${u.role})</em>${u.company?' | 🏢 '+esc(u.company):''}</span>
        <button class="btn-red" onclick="deleteUser('${u._id}')">Delete</button>
      </div>`).join('') || '<div class="empty-msg">No users.</div>';

    document.getElementById('a-jobs-list').innerHTML = [...PRESET_JOBS, ...jobs].map(j => `
      <div class="admin-row">
        <span><strong>${esc(j.title)}</strong> — ${esc(j.company||'?')} | 📍 ${esc(j.location)} | ⏱ ${esc(j.jobType||'Full Time')}</span>
      </div>`).join('') || '<div class="empty-msg">No jobs.</div>';

    document.getElementById('a-apps-list').innerHTML = apps.map(a => `
      <div class="admin-row">
        <span><strong>${a.seekerId?.name||'?'}</strong> applied to <strong>${a.jobId?.title||'?'}</strong> at ${a.jobId?.company||'?'} — <em>${a.status}</em> — ${fmt(a.appliedAt)}</span>
      </div>`).join('') || '<div class="empty-msg">No applications.</div>';
  } catch { console.error('Admin load error'); }
}

async function deleteUser(id) {
  if (!confirm('Delete this user?')) return;
  await fetch(`${API}/admin/users/${id}`, { method:'DELETE' });
  loadAdminData();
}

// ═══════════════════════════════════════
//  UTILS
// ═══════════════════════════════════════
function esc(s) { return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmt(d) { return new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}); }

// ═══════════════════════════════════════
//  INIT
// ═══════════════════════════════════════
window.addEventListener('DOMContentLoaded', async () => {
  setRole('seeker');
  updateNav();
  await fetchJobs();
  renderHomeJobs();
  renderHomeCompanies();
  if (currentUser) gotoDashboard();
});
