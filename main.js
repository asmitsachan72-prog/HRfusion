/**
 * HRFusion Elite v2.0 - Core Intelligence
 */

// --- Bulletproof LocalStorage State Handlers ---
const safeJSONParse = (key, fallback) => {
    try {
        const item = localStorage.getItem(key);
        if (item === null || item === undefined || item === 'undefined') {
            return fallback;
        }
        return JSON.parse(item);
    } catch (e) {
        console.warn(`Error parsing localStorage key "${key}":`, e);
        return fallback;
    }
};

const state = {
    currentPage: 'login',
    user: safeJSONParse('hrfusion-session-v2', null),
    theme: localStorage.getItem('hrfusion-theme-v3') || 'dark',
    employees: safeJSONParse('hrfusion-employees-v2', [
        { id: 'EMP-001', name: 'Asmit', role: 'Lead Architect', department: 'Engineering', status: 'active', email: 'asmit@hrfusion.io', joinDate: '2026-05-01', salary: 14000 },
        { id: 'EMP-002', name: 'Divyank', role: 'Experience Lead', department: 'Design', status: 'active', email: 'divyank@hrfusion.io', joinDate: '2026-04-28', salary: 11000 },
        { id: 'EMP-003', name: 'Radhika', role: 'Product Strategist', department: 'Product', status: 'on-leave', email: 'radhika@hrfusion.io', joinDate: '2026-05-02', salary: 13500 },
        { id: 'EMP-004', name: 'Shyam', role: 'Security Engineer', department: 'Engineering', status: 'active', email: 'shyam@hrfusion.io', joinDate: '2026-05-04', salary: 12500 }
    ]),
    attendance: safeJSONParse('hrfusion-attendance-v2', [
        { id: 1, empId: 'EMP-001', date: '2023-11-26', status: 'present', checkIn: '08:55', checkOut: '18:10' },
        { id: 2, empId: 'EMP-002', date: '2023-11-26', status: 'late', checkIn: '09:45', checkOut: '17:50' }
    ]),
    leaves: safeJSONParse('hrfusion-leaves-v3', [
        { id: 101, empId: 'EMP-003', type: 'Strategic Restoration', startDate: '2026-05-10', endDate: '2026-05-15', status: 'approved', reason: 'High-altitude research' },
        { id: 102, empId: 'EMP-001', type: 'System Unplug', startDate: '2026-06-01', endDate: '2026-06-05', status: 'pending', reason: 'Neural recalibration phase' },
        { id: 103, empId: 'EMP-002', type: 'Medical Protocol', startDate: '2026-05-20', endDate: '2026-05-22', status: 'rejected', reason: 'Hardware malfunction check' },
        { id: 104, empId: 'EMP-004', type: 'Strategic Restoration', startDate: '2026-07-01', endDate: '2026-07-10', status: 'pending', reason: 'Off-grid security training' }
    ]),
    payroll: safeJSONParse('hrfusion-payroll-v2', [
        { id: 'FIN-001', empId: 'EMP-001', month: 'Nov 2023', salary: 14000, status: 'validated' },
        { id: 'FIN-002', empId: 'EMP-002', month: 'Nov 2023', salary: 11000, status: 'validated' }
    ]),
    projects: safeJSONParse('hrfusion-projects-v2', [
        { id: 'PRJ-ALPHA', name: 'Neural Core UI', lead: 'Divyank', progress: 85, health: 'stable' },
        { id: 'PRJ-BETA', name: 'Quantum Ledger', lead: 'Asmit', progress: 40, health: 'at-risk' }
    ]),
    performance: safeJSONParse('hrfusion-performance-v2', [
        { id: 'PRF-01', empId: 'EMP-001', reviewer: 'Executive Admin', period: 'Q1 2026', score: 95, feedback: 'Exceptional architectural foresight and system stability.' },
        { id: 'PRF-02', empId: 'EMP-002', reviewer: 'Radhika', period: 'Q1 2026', score: 82, feedback: 'Strong capability in quantum deployment. Needs focus on cross-node communication.' }
    ]),
    training: safeJSONParse('hrfusion-training-v2', [
        { id: 'TRN-10', empId: 'EMP-001', course: 'Advanced Cybernetics Security', startDate: '2026-01-15', endDate: '2026-03-30', status: 'In Progress' },
        { id: 'TRN-11', empId: 'EMP-002', course: 'Quantum Neural Algorithms', startDate: '2026-02-01', endDate: '2026-04-15', status: 'Enrolled' }
    ]),
    grievances: safeJSONParse('hrfusion-grievances-v2', [
        { id: 'TCK-505', empId: 'EMP-002', subject: 'Project Transfer Request', description: 'Requesting mobility strictly to the Neural Core engineering division.', status: 'Pending', date: new Date().toISOString().split('T')[0] }
    ])
};

// --- Currency Core ---
const formatCurrency = (amountInBaseUSD) => {
    // 1 USD ~ 83.5 INR fixed conversion base
    const rate = 83.5;
    return `₹${(amountInBaseUSD * rate).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
};

// --- Storage & Sync ---
const saveData = () => {
    localStorage.setItem('hrfusion-employees-v2', JSON.stringify(state.employees));
    localStorage.setItem('hrfusion-attendance-v2', JSON.stringify(state.attendance));
    localStorage.setItem('hrfusion-leaves-v3', JSON.stringify(state.leaves));
    localStorage.setItem('hrfusion-payroll-v2', JSON.stringify(state.payroll));
    localStorage.setItem('hrfusion-projects-v2', JSON.stringify(state.projects));
    localStorage.setItem('hrfusion-performance-v2', JSON.stringify(state.performance));
    localStorage.setItem('hrfusion-training-v2', JSON.stringify(state.training));
    localStorage.setItem('hrfusion-grievances-v2', JSON.stringify(state.grievances));
};

// --- Router Intelligence ---
const navigateTo = (page) => {
    state.currentPage = page;
    updateActiveNavItem();
    renderPage();
};

const updateActiveNavItem = () => {
    const isHR = state.user?.role === 'HR';
    document.querySelectorAll('.sidebar-nav li').forEach(li => {
        // Hide Settings & full Workforce navigation for non-HR
        const targetPage = li.dataset.page;
        if (!isHR && targetPage === 'settings') {
            li.style.display = 'none';
        } else {
            li.style.display = 'flex';
        }

        if (targetPage === state.currentPage) {
            li.classList.add('active');
        } else {
            li.classList.remove('active');
        }
    });
};

// --- Premium UI Templates ---
const templates = {
    login: () => `
        <div class="login-wrapper">
            <div class="login-banner">
                <div class="banner-content">
                    <h1>Welcome to HRFusion Core</h1>
                    <p>The next-generation enterprise workforce platform. Precision-engineered for scale and seamless human capital management.</p>
                </div>
            </div>
            <div class="login-container">
                <div class="login-card premium-glass">
                    <div class="logo-center">
                        <i class="fas fa-layer-group"></i>
                        <span>HR<span>Fusion</span></span>
                    </div>
                    <h2>Secure Gateway</h2>
                    <p class="subtitle">Authenticate your identity to enter the workspace.</p>
                    <form id="loginForm">
                        <div class="form-group floating-group">
                            <input type="email" id="loginEmail" placeholder=" " value="admin@hrfusion.io" required>
                            <label for="loginEmail">Institutional Email</label>
                        </div>
                        <div class="form-group floating-group">
                            <input type="password" id="loginPass" placeholder=" " value="password" required>
                            <label for="loginPass">Security Clearance</label>
                        </div>
                        <button type="submit" class="btn btn-primary btn-block btn-lg">
                            Establish Uplink
                        </button>
                    </form>
                    <div class="demo-credentials">
                        <div class="demo-badge">Demo Mode</div>
                        <div class="demo-roles">
                            <div><strong>HR Portal:</strong> admin@hrfusion.io</div>
                            <div><strong>Employee Portal:</strong> asmit@hrfusion.io</div>
                        </div>
                        <div class="demo-tip">Password can be anything</div>
                    </div>
                    <div style="margin-top: 24px; text-align: center; border-top: 1px solid var(--border); padding-top: 16px;">
                        <span style="color: var(--text-muted); font-size: 0.9rem;">New to HRFusion?</span>
                        <a href="#" onclick="state.currentPage='register'; renderPage(); return false;" style="color: var(--primary); font-weight: 700; text-decoration: none; margin-left: 8px;">Request Access</a>
                    </div>
                </div>
            </div>
        </div>
    `,
    register: () => `
        <div class="login-wrapper">
            <div class="login-banner">
                <div class="banner-content">
                    <h1>Join the Nexus</h1>
                    <p>Initialize your corporate identity and gain access to the HRFusion enterprise network.</p>
                </div>
            </div>
            <div class="login-container">
                <div class="login-card premium-glass">
                    <div class="logo-center">
                        <i class="fas fa-layer-group"></i>
                        <span>HR<span>Fusion</span></span>
                    </div>
                    <h2>Asset Initialization</h2>
                    <p class="subtitle">Complete the protocol to register your designation.</p>
                    <form id="registerForm">
                        <div class="form-group floating-group" style="margin-bottom: 16px;">
                            <input type="text" id="regName" placeholder=" " required>
                            <label for="regName">Full Designation (Name)</label>
                        </div>
                        <div class="form-group floating-group" style="margin-bottom: 16px;">
                            <input type="email" id="regEmail" placeholder=" " required>
                            <label for="regEmail">Institutional Email</label>
                        </div>
                        <div class="form-group floating-group" style="margin-bottom: 24px;">
                            <input type="password" id="regPass" placeholder=" " required>
                            <label for="regPass">Security Clearance</label>
                        </div>
                        <button type="submit" class="btn btn-primary btn-block btn-lg">
                            Submit Registration
                        </button>
                    </form>
                    <div style="margin-top: 24px; text-align: center; border-top: 1px solid var(--border); padding-top: 16px;">
                        <span style="color: var(--text-muted); font-size: 0.9rem;">Identity already established?</span>
                        <a href="#" onclick="state.currentPage='login'; renderPage(); return false;" style="color: var(--primary); font-weight: 700; text-decoration: none; margin-left: 8px;">Return to Gateway</a>
                    </div>
                </div>
            </div>
        </div>
    `,
    dashboard: () => {
        const isHR = state.user?.role === 'HR';
        
        // HR sees all data, Employee sees only their own data or simplified metrics
        const relevantEmployees = isHR ? state.employees : [state.user.employeeData];
        const relevantLeaves = isHR ? state.leaves : state.leaves.filter(l => l.empId === state.user.employeeData.id);
        
        const activeEmps = relevantEmployees.filter(e => e.status === 'active').length;
        const totalEmps = relevantEmployees.length;
        const leaveRequests = relevantLeaves.filter(l => l.status === 'pending').length;

        return `
            <div class="page-header slide-in">
                <div class="page-title">
                    <h1>Executive Dashboard</h1>
                    <p>${isHR ? 'Global metrics and workforce activity monitor.' : 'Your personal activity overview.'}</p>
                </div>
                ${isHR ? `<div class="page-actions">
                    <button class="btn btn-primary" id="exportReportBtn"><i class="fas fa-cloud-download-alt"></i> Generate Report</button>
                </div>` : `<div class="page-actions"><button class="btn btn-outline" onclick="navigateTo('payroll')">View My Payslips</button></div>`}
            </div>

            <div class="stats-grid fade-in-up">
                <div class="stat-card">
                    <div class="stat-icon primary"><i class="fas fa-users"></i></div>
                    <div class="stat-info">
                        <h3>${isHR ? totalEmps : 1}</h3>
                        <p>${isHR ? 'Total Workforce' : 'Active Account'}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon success"><i class="fas fa-user-check"></i></div>
                    <div class="stat-info">
                        <h3>${activeEmps}</h3>
                        <p>${isHR ? 'Active Operations' : 'Current Status'}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon warning"><i class="fas fa-calendar-alt"></i></div>
                    <div class="stat-info">
                        <h3>${leaveRequests}</h3>
                        <p>${isHR ? 'Pending Overrides' : 'My Pending Leaves'}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon secondary"><i class="fas fa-chart-line"></i></div>
                    <div class="stat-info">
                        <h3>${isHR ? formatCurrency(45200) : formatCurrency(8000)}</h3>
                        <p>${isHR ? 'Total Monthly Burn' : 'My Current Base'}</p>
                    </div>
                </div>
            </div>

            <div class="dashboard-grid-main fade-in-up" style="animation-delay: 0.1s">
                <div class="card premium-glass">
                    <div class="card-header" style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <h2>Activity Pulse</h2>
                            <p style="font-size: 0.85rem; color: var(--text-muted);">Workforce engagement metric over time</p>
                        </div>
                    </div>
                    <div class="attendance-chart-container" style="height: 250px; position: relative;">
                        <canvas id="attendanceChart"></canvas>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header">
                        <h2>Active Operations</h2>
                        <p style="font-size: 0.85rem; color: var(--text-muted);">Real-time project tracking</p>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 24px;">
                        ${state.projects.map(p => `
                            <div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.95rem;">
                                    <span style="font-weight: 700;">${p.name}</span>
                                    <span style="color: var(--text-muted);">${p.progress}%</span>
                                </div>
                                <div style="height: 10px; background: var(--bg-main); border-radius: 10px; overflow: hidden; border: 1px solid var(--border);">
                                    <div style="width: ${p.progress}%; height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); border-radius: 10px;"></div>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-top: 6px; font-size: 0.75rem;">
                                    <span>Lead: ${p.lead}</span>
                                    <span style="color: ${p.health === 'stable' ? 'var(--success)' : 'var(--accent)'}; font-weight: 700;">${p.health.toUpperCase()}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Recent Network Activity</h2>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Identity</th>
                                <th>Specification</th>
                                <th>Availability</th>
                                <th>Registration</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${(isHR ? state.employees.slice(0, 5) : [state.user.employeeData]).map(emp => `
                                <tr>
                                    <td>
                                        <div class="emp-cell">
                                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=random&bold=true&size=128" alt="">
                                            <div>
                                                <div style="font-weight: 700; font-size: 1rem;">${emp.name}</div>
                                                <div style="font-size: 0.75rem; color: var(--text-muted); font-family: 'JetBrains Mono';">${emp.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div style="font-weight: 600; color: var(--primary);">${emp.department}</div>
                                        <div style="font-size: 0.75rem; color: var(--text-muted);">${emp.role}</div>
                                    </td>
                                    <td><span class="status-badge ${emp.status}">${emp.status.toUpperCase()}</span></td>
                                    <td><i class="far fa-clock" style="margin-right: 6px; opacity: 0.5;"></i> ${emp.joinDate}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },
    employees: () => {
        const isHR = state.user?.role === 'HR';
        const empsToShow = isHR ? state.employees : [state.user.employeeData];
        return `
        <div class="page-header">
            <div class="page-title">
                <h1>Workforce Inventory</h1>
                <p>Register and manage high-level human assets.</p>
            </div>
            ${isHR ? `<div class="page-actions">
                <button class="btn btn-primary" id="addEmpBtn"><i class="fas fa-user-plus"></i> Register Asset</button>
            </div>` : ''}
        </div>

        <div class="card">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Identity & Protocol</th>
                            <th>Allocation</th>
                            <th>Comm Link</th>
                            <th>Salary</th>
                            <th>Status Phase</th>
                            <th>Operations</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${empsToShow.map(emp => `
                            <tr>
                                <td>
                                    <div class="emp-cell" style="display: flex; align-items: center; gap: 12px;">
                                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=random" alt="" style="width:36px; height:36px; border-radius:10px;">
                                        <div>
                                            <div style="font-weight: 700;">${emp.name}</div>
                                            <div style="font-size: 0.8rem; color: var(--text-muted); font-family: 'JetBrains Mono';">${emp.role}</div>
                                        </div>
                                    </div>
                                </td>
                                <td><span style="font-weight: 700; color: var(--primary); letter-spacing: 0.05em;">${emp.department}</span></td>
                                <td style="font-size: 0.85rem; color: var(--text-muted);">${emp.email}</td>
                                <td><span style="font-family: 'JetBrains Mono'; font-weight: 700; color: var(--success);">${formatCurrency(emp.salary || 0)}</span></td>
                                <td><span class="status-badge ${emp.status}">${emp.status.toUpperCase()}</span></td>
                                <td>
                                    ${isHR ? `
                                    <div style="display: flex; gap: 10px;">
                                        <button class="btn-icon" onclick="editEmployee('${emp.id}')" title="Modify" style="background:none; border:none; cursor:pointer; color:var(--text-muted);"><i class="fas fa-pen-nib"></i></button>
                                        <button class="btn-icon" onclick="deleteEmployee('${emp.id}')" title="Terminate" style="background:none; border:none; cursor:pointer; color:var(--accent);"><i class="fas fa-power-off"></i></button>
                                    </div>
                                    ` : '<span style="color:var(--text-muted); font-size:0.8rem;">Restricted</span>'}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `},
    attendance: () => {
        const isHR = state.user?.role === 'HR';
        const attendanceToShow = isHR ? state.attendance : state.attendance.filter(a => a.empId === state.user.employeeData.id);
        return `
        <div class="page-header slide-in">
            <div class="page-title">
                <h1>Presence Log</h1>
                <p>Temporal check on workforce availability.</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary" id="markAttendanceBtn"><i class="fas fa-fingerprint"></i> ${isHR ? 'System Clock-In' : 'Mark Present'}</button>
            </div>
        </div>
        <div class="card premium-glass fade-in-up">
             <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Personnel Identity</th>
                            <th>Entry Timeline</th>
                            <th>Arrival Matrix</th>
                            <th>Departure Matrix</th>
                            <th>Verification Check</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${attendanceToShow.map(a => {
                            const emp = state.employees.find(e => e.id === a.empId) || (a.empId === 'ADM-001' ? {name: 'Executive Admin'} : null);
                            return `
                                <tr>
                                    <td>
                                        <div class="user-info-table">
                                            <div class="avatar-small" style="background: var(--primary);">${emp ? emp.name.charAt(0) : 'U'}</div>
                                            <div>
                                                <div style="font-weight: 600;">${emp ? emp.name : 'Unknown Asset'}</div>
                                                <div style="font-size: 0.75rem; color: var(--text-muted);">${a.empId}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><i class="fas fa-calendar-day" style="margin-right: 10px; color: var(--secondary);"></i> ${a.date}</td>
                                    <td style="font-family: 'JetBrains Mono'; font-weight: 600; color: var(--success);">${a.checkIn}</td>
                                    <td style="font-family: 'JetBrains Mono'; font-weight: 600; opacity: 0.6;">${a.checkOut}</td>
                                    <td>
                                        ${isHR ? `
                                        <select class="status-select-modern ${a.status.toLowerCase()}" onchange="updateAttendanceStatus(${a.id}, this.value)">
                                            <option value="present" ${a.status === 'present' ? 'selected' : ''}>VALIDATED</option>
                                            <option value="absent" ${a.status === 'absent' ? 'selected' : ''}>ABSENT</option>
                                            <option value="late" ${a.status === 'late' ? 'selected' : ''}>TEMPORAL LAG</option>
                                        </select>
                                        ` : `
                                        <span class="status-badge ${a.status}">${a.status.toUpperCase()}</span>
                                        `}
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `},
    leaves: () => {
        const isHR = state.user?.role === 'HR';
        const leavesToShow = isHR ? state.leaves : state.leaves.filter(l => l.empId === state.user.employeeData.id);
        return `
        <div class="page-header">
            <div class="page-title">
                <h1>Flux Management</h1>
                <p>Allocation of restoration periods.</p>
            </div>
        </div>
        <div class="card">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Identity</th>
                            <th>Restoration Type</th>
                            <th>Span</th>
                            <th>Phase</th>
                            <th>Operations</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${leavesToShow.map(l => {
        const emp = state.employees.find(e => e.id === l.empId);
        return `
                                <tr>
                                    <td><div style="font-weight: 700;">${emp ? emp.name : l.empId}</div></td>
                                    <td><span style="color: var(--secondary); font-weight: 600;">${l.type}</span></td>
                                    <td>${l.startDate} to ${l.endDate}</td>
                                    <td><span class="status-badge ${l.status}">${l.status.toUpperCase()}</span></td>
                                    <td>
                                        ${isHR && l.status === 'pending' ? `
                                        <div style="display: flex; gap: 10px;">
                                            <button class="btn-icon" title="Approve" onclick="updateLeaveStatus(${l.id}, 'approved')" style="background:none; border:none; cursor:pointer;"><i class="fas fa-check" style="color: var(--success);"></i></button>
                                            <button class="btn-icon" title="Reject" onclick="updateLeaveStatus(${l.id}, 'rejected')" style="background:none; border:none; cursor:pointer;"><i class="fas fa-times" style="color: var(--accent);"></i></button>
                                        </div>
                                        ` : (isHR ? `<span style="font-size: 0.8rem; color: var(--text-muted);">Processed</span>` : `<span style="font-size: 0.8rem; color: var(--text-muted);">View Only</span>`)}
                                    </td>
                                </tr>
                            `;
    }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `},
    payroll: () => {
        const isHR = state.user?.role === 'HR';
        const payrollToShow = isHR ? state.payroll : state.payroll.filter(p => p.empId === state.user.employeeData.id);
        return `
        <div class="page-header slide-in">
            <div class="page-title">
                <h1>Financial Disbursement</h1>
                <p>${isHR ? 'Budget allocation for the workforce.' : 'Review your direct deposits and payslips.'}</p>
            </div>
            ${isHR ? `<div class="page-actions">
                <button class="btn btn-primary" id="generatePayrollBtn"><i class="fas fa-file-invoice-dollar"></i> Initialize Cycle</button>
            </div>` : ''}
        </div>
        
        <div class="dashboard-grid fade-in-up" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); margin-bottom: 32px; gap: 24px;">
            <div class="card premium-glass" style="padding: 24px;">
                <div style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 8px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">${isHR ? 'Global Disbursement (YTD)' : 'Personal Earnings (YTD)'}</div>
                <div style="font-size: 2rem; font-weight: 800; color: var(--text-main); font-family: 'JetBrains Mono';">${formatCurrency(isHR ? 1345000 : 72000)}</div>
                <div style="font-size: 0.8rem; color: var(--success); margin-top: 12px; font-weight: 600;"><i class="fas fa-arrow-trend-up"></i> 14.2% Growth vs Last Cycle</div>
            </div>
            <div class="card premium-glass" style="padding: 24px;">
                <div style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 8px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Next Scheduled Transfer</div>
                <div style="font-size: 2rem; font-weight: 800; color: var(--primary);">28th ${new Date().toLocaleString('default', { month: 'short' })}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 12px; font-weight: 500;"><i class="fas fa-robot"></i> Automated Network Clearance</div>
            </div>
            <div class="card premium-glass" style="padding: 24px;">
                <div style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 8px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">${isHR ? 'Pending Authorizations' : 'Projected Tax Withholding'}</div>
                <div style="font-size: 2rem; font-weight: 800; color: var(--warning);">${isHR ? '4 Vault Requests' : formatCurrency(8400)}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 12px; font-weight: 500;"><i class="fas fa-shield-alt"></i> Requires Executive Sign-off</div>
            </div>
        </div>

        <div class="card premium-glass fade-in-up" style="animation-delay: 0.1s">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Employee Identity</th>
                            <th>Billing Cycle</th>
                            <th>Total Compensation</th>
                            <th>Status</th>
                            <th style="text-align: right;">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${payrollToShow.map(p => {
        const emp = state.employees.find(e => e.id === p.empId);
        return `
                                <tr>
                                    <td>
                                        <div style="font-weight: 700; color: var(--text-main);">${emp ? emp.name : p.empId}</div>
                                        <div style="font-size: 0.75rem; color: var(--text-muted);">${emp ? emp.role : ''}</div>
                                    </td>
                                    <td><span class="pill-badge">${p.month}</span></td>
                                    <td style="font-family: 'JetBrains Mono', monospace; font-weight: 700; color: var(--primary);">${formatCurrency(p.salary)}</td>
                                    <td><span class="status-badge validated" style="background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16,185,129,0.3);"><i class="fas fa-check-circle"></i> VERIFIED</span></td>
                                    <td style="text-align: right;">
                                        <button class="btn" style="padding: 6px 14px; background: rgba(14, 165, 233, 0.1); color: var(--primary); border-radius: 6px; font-size: 0.8rem; font-weight: 600;" onclick="downloadSalaryReceipt('${emp ? emp.name : 'Unknown'}', '${p.month}', '${p.salary}')"><i class="fas fa-download"></i> Statement</button>
                                    </td>
                                </tr>
                            `;
    }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `},
    settings: () => {
        const isHR = state.user?.role === 'HR';
        return `
        <div class="page-header slide-in">
            <div class="page-title">
                <h1>System Config</h1>
                <p>Modify HRFusion Core parameters.</p>
            </div>
        </div>
        <div class="card premium-glass fade-in-up" style="max-width: 600px;">
            <div class="form-group floating-group">
                <input type="text" id="configIdentity" placeholder=" " value="HRFusion Cybernetics">
                <label for="configIdentity">Institutional Identity</label>
            </div>
            <div class="form-group floating-group">
                <input type="email" id="configAdmin" placeholder=" " value="admin@hrfusion.io">
                <label for="configAdmin">Admin Uplink</label>
            </div>
            <div class="form-group floating-group">
                <input type="text" id="configMonetary" disabled placeholder=" " value="INR (₹) - Locked by Corp Policy">
                <label for="configMonetary">Monetary Unit</label>
            </div>
            <div style="margin-top: 32px; display: flex; gap: 16px;">
                <button class="btn btn-primary"><i class="fas fa-save"></i> Save Parameters</button>
                <button class="btn" style="background: rgba(244, 63, 94, 0.1); color: var(--accent);"><i class="fas fa-radiation"></i> Emergency Flush</button>
            </div>
            </div>
        </div>
    `},
    performance: () => {
        const isHR = state.user?.role === 'HR';
        const perfsToShow = isHR ? state.performance : state.performance.filter(p => p.empId === state.user.employeeData.id);
        return `
        <div class="page-header slide-in">
            <div class="page-title">
                <h1>Performance Ratings</h1>
                <p>Track capability scoring and systemic evaluations.</p>
            </div>
            ${isHR ? `<div class="page-actions"><button class="btn btn-primary" onclick="alert('Feature locked for simulation.')"><i class="fas fa-star"></i> New Review</button></div>` : ''}
        </div>
        <div class="dashboard-grid fade-in-up" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
            ${perfsToShow.map(p => {
                const emp = state.employees.find(e => e.id === p.empId) || {name: 'Unknown Asset'};
                return `
                <div class="card premium-glass" style="padding: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 16px;">
                        <div>
                            <div style="font-weight: 700; font-size: 1.1rem; color: var(--text-main); margin-bottom: 4px;">${emp.name}</div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);"><i class="fas fa-calendar"></i> ${p.period}</div>
                        </div>
                        <div style="background: rgba(16, 185, 129, 0.15); color: var(--success); padding: 6px 14px; border-radius: 8px; font-weight: 800; border: 1px solid rgba(16,185,129,0.3); font-family: 'JetBrains Mono';">
                            Score: ${p.score}/100
                        </div>
                    </div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase;">Reviewer: ${p.reviewer}</div>
                    <p style="font-size: 0.95rem; color: var(--text-main); line-height: 1.6; background: rgba(255,255,255,0.03); padding: 16px; border-radius: 8px; border-left: 3px solid var(--primary); font-style: italic;">"${p.feedback}"</p>
                </div>
                `;
            }).join('') || '<div class="card premium-glass" style="grid-column: 1/-1; padding: 32px; text-align: center; color: var(--text-muted);">No evaluations found.</div>'}
        </div>
        `;
    },
    training: () => {
        const isHR = state.user?.role === 'HR';
        const trainToShow = isHR ? state.training : state.training.filter(t => t.empId === state.user.employeeData.id);
        return `
        <div class="page-header slide-in">
            <div class="page-title">
                <h1>Development Pathways</h1>
                <p>Skill augmentation and official training certifications.</p>
            </div>
            ${isHR ? `<div class="page-actions"><button class="btn btn-primary" onclick="alert('Feature locked for simulation.')"><i class="fas fa-graduation-cap"></i> Assign Course</button></div>` : ''}
        </div>
        <div class="card premium-glass fade-in-up">
            <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Personnel Identity</th>
                        <th>Course Module</th>
                        <th>Start Vector</th>
                        <th>Target Completion</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${trainToShow.map(t => {
                        const emp = state.employees.find(e => e.id === t.empId) || {name: 'Unknown'};
                        return `
                        <tr>
                            <td style="font-weight: 600;">${emp.name}</td>
                            <td style="color: var(--primary); font-weight: 600;">${t.course}</td>
                            <td style="font-family: 'JetBrains Mono'; opacity: 0.8;">${t.startDate}</td>
                            <td style="font-family: 'JetBrains Mono'; opacity: 0.8;">${t.endDate}</td>
                            <td><span class="status-badge valid" style="background: var(--primary); color: white;">${t.status}</span></td>
                        </tr>
                        `;
                    }).join('') || '<tr><td colspan="5" style="text-align: center; padding: 32px;">No active training modules deployed.</td></tr>'}
                </tbody>
            </table>
            </div>
        </div>
        `;
    },
    grievance: () => {
        const isHR = state.user?.role === 'HR';
        const tckToShow = isHR ? state.grievances : state.grievances.filter(g => g.empId === state.user.employeeData.id);
        return `
        <div class="page-header slide-in">
            <div class="page-title">
                <h1>Helpdesk Tickets</h1>
                <p>Submit security, grievance, or systemic requests (e.g. Transfers).</p>
            </div>
            ${!isHR ? `<div class="page-actions"><button class="btn btn-primary" onclick="showNotification('Network Link', 'Routing request payload...')"><i class="fas fa-ticket-alt"></i> Open Ticket</button></div>` : ''}
        </div>
        <div class="dashboard-grid fade-in-up" style="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 24px;">
            ${tckToShow.map(t => {
                const emp = state.employees.find(e => e.id === t.empId) || {name: 'Unknown'};
                return `
                <div class="card premium-glass" style="padding: 24px; border-left: 4px solid var(--warning);">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 16px;">
                        <div>
                            <div style="font-weight: 700; font-size: 1.15rem; color: var(--text-main); margin-bottom: 6px;">${t.subject}</div>
                            <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">
                                <i class="fas fa-fingerprint" style="margin-right: 6px;"></i> ${emp.name} | ${t.id}
                            </div>
                        </div>
                        <span class="status-badge" style="background: rgba(245, 158, 11, 0.1); color: var(--warning); border: 1px solid rgba(245,158,11,0.3); font-weight: 700;">${t.status}</span>
                    </div>
                    <div style="background: rgba(0,0,0,0.2); padding: 16px; border-radius: 8px; border: 1px solid var(--border);">
                        <p style="font-size: 0.95rem; color: rgba(255,255,255,0.85); line-height: 1.6; margin: 0;">"${t.description}"</p>
                    </div>
                    <div style="margin-top: 16px; font-size: 0.75rem; color: var(--text-muted); text-align: right; font-family: 'JetBrains Mono';">
                        <i class="fas fa-clock"></i> Timestamp: ${t.date}
                    </div>
                </div>
                `;
            }).join('') || '<div class="card premium-glass" style="grid-column: 1/-1; padding: 32px; text-align: center; color: var(--text-muted);">No active tickets.</div>'}
        </div>
        `;
    }
};

const setupAppUI = () => {
    if (state.currentPage === 'login' || state.currentPage === 'register') {
        document.getElementById('sidebar').style.display = 'none';
        document.querySelector('.top-bar').style.display = 'none';
        document.querySelector('.main-content').style.marginLeft = '0';
    } else {
        document.getElementById('sidebar').style.display = 'flex';
        document.querySelector('.top-bar').style.display = 'flex';
        document.querySelector('.main-content').style.marginLeft = 'var(--sidebar-width)';
        
        if (state.user) {
            document.getElementById('userNameDisplay').innerText = state.user.name;
            document.getElementById('userRoleDisplay').innerText = state.user.roleDesc;
            document.getElementById('userAvatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(state.user.name)}&background=0ea5e9&color=fff&bold=true`;
        }
    }
};

// --- Execution Engine ---
const renderPage = () => {
    const content = document.getElementById('page-content');
    content.innerHTML = '<div class="loader-container" style="height: 60vh;"><div class="loader"></div></div>';

    setTimeout(() => {
        const templateFn = templates[state.currentPage] || templates.dashboard;
        content.innerHTML = templateFn();

        // Lifecycle Hooks
        if (state.currentPage === 'dashboard') {
            document.getElementById('quickAddBtn')?.addEventListener('click', () => showAddEmployeeModal());
            document.getElementById('exportReportBtn')?.addEventListener('click', () => {
                showNotification('Intelligence', 'Synchronizing with remote cluster...');
                setTimeout(() => showNotification('Success', 'Encrypted data package prepared.'), 1500);
            });
            initAttendanceVisualization();
        }
        if (state.currentPage === 'employees') {
            document.getElementById('addEmpBtn')?.addEventListener('click', () => showAddEmployeeModal());
        }
        if (state.currentPage === 'payroll') {
            document.getElementById('generatePayrollBtn')?.addEventListener('click', () => generatePayroll());
        }
        if (state.currentPage === 'attendance') {
            document.getElementById('markAttendanceBtn')?.addEventListener('click', () => markMyAttendance());
        }
    }, 500);
};

const initAttendanceVisualization = () => {
    const canvas = document.getElementById('attendanceChart');
    if (!canvas) return;
    
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js CDN is offline or blocked. Attendance visualization bypassed.');
        canvas.parentElement.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; color:var(--text-muted); font-size:0.9rem; gap:8px;">
                <i class="fas fa-exclamation-triangle" style="font-size:1.5rem; color:var(--warning);"></i>
                <span>Visualization Engine Offline</span>
            </div>`;
        return;
    }

    const ctx = canvas.getContext('2d');
    
    // Create stunning gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, 'rgba(79, 70, 229, 0.4)');
    gradient.addColorStop(1, 'rgba(79, 70, 229, 0.0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
            datasets: [{
                label: 'Global Link Integrity (%)',
                data: [82, 90, 85, 93, 88, 70, 65],
                borderColor: '#4f46e5',
                backgroundColor: gradient,
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#10b981',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleFont: { family: 'Inter', size: 13, weight: 'bold' },
                    bodyFont: { family: 'Inter', size: 13 },
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y}% Active Nodes`;
                        }
                    }
                }
            },
            scales: {
                y: { 
                    beginAtZero: false, 
                    min: 50,
                    grid: { color: 'rgba(200, 200, 200, 0.1)', drawBorder: false },
                    ticks: { color: 'var(--text-muted)', font: { family: 'Inter' } }
                },
                x: { 
                    grid: { display: false, drawBorder: false },
                    ticks: { color: 'var(--text-muted)', font: { family: 'Inter' } }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        }
    });
};

// --- Human Interfacing ---
const showAddEmployeeModal = () => {
    const modal = document.getElementById('modal-container');
    const modalContent = modal.querySelector('.modal-content');

    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
            <h2 style="margin: 0; font-size: 1.8rem;">Register New Asset</h2>
            <button class="btn-icon" id="closeModal"><i class="fas fa-times"></i></button>
        </div>
        <form id="addEmpForm">
            <div class="form-group">
                <label>Nominal Identity</label>
                <input type="text" name="name" required placeholder="e.g. Victor Prime">
            </div>
            <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px;">
                <div class="form-group">
                    <label>Designation Protocol</label>
                    <input type="text" name="role" required placeholder="e.g. Quantum Dev">
                </div>
                <div class="form-group">
                    <label>Department Unit</label>
                    <select name="department">
                        <option>Engineering</option>
                        <option>Core Design</option>
                        <option>Strategy</option>
                        <option>Intelligence</option>
                        <option>Logistics</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Communication Uplink (Email)</label>
                <input type="email" name="email" required placeholder="uplink@hrfusion.io">
            </div>
            <div class="form-group">
                <label>Base Salary</label>
                <input type="number" name="salary" required placeholder="e.g. 12000">
            </div>
            <div style="margin-top: 40px; display: flex; justify-content: flex-end; gap: 16px;">
                <button type="button" class="btn" id="cancelModal" style="border: 1px solid var(--border);">Abort</button>
                <button type="submit" class="btn btn-primary">Establish Registration</button>
            </div>
        </form>
    `;

    modal.classList.remove('hidden');

    const close = () => modal.classList.add('hidden');
    document.getElementById('closeModal').onclick = close;
    document.getElementById('cancelModal').onclick = close;

    document.getElementById('addEmpForm').onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newEmpId = 'EMP-' + String(state.employees.length + 101).padStart(3, '0');
        const newEmp = {
            id: newEmpId,
            name: formData.get('name'),
            role: formData.get('role'),
            department: formData.get('department'),
            status: 'active',
            email: formData.get('email'),
            salary: Number(formData.get('salary')),
            joinDate: new Date().toISOString().split('T')[0]
        };

        state.employees.unshift(newEmp);

        // Add to active operations (projects)
        state.projects.push({
            id: 'PRJ-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
            name: 'Network Integration Phase I',
            lead: newEmp.name,
            progress: Math.floor(Math.random() * 30) + 10,
            health: 'stable'
        });

        // Add dummy attendance for today
        state.attendance.push({
            id: Date.now(),
            empId: newEmpId,
            date: new Date().toISOString().split('T')[0],
            status: 'present',
            checkIn: '09:00',
            checkOut: '--:--'
        });

        // Add initial payroll cycle
        state.payroll.push({
            id: 'FIN-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
            empId: newEmpId,
            month: new Date().toLocaleString('default', { month: 'short', year: 'numeric' }),
            salary: newEmp.salary,
            status: 'validated'
        });

        saveData();
        close();
        renderPage();
        showNotification('Success', 'New asset successfully registered to core & deployed to active operations.');
    };
};

// Global Handlers (Modernized)
window.deleteEmployee = (id) => {
    if (confirm('Initiate decommissioning protocol for this asset?')) {
        state.employees = state.employees.filter(e => e.id !== id);
        saveData();
        renderPage();
        showNotification('Decommissioned', 'Asset removed from network.');
    }
};

window.editEmployee = (id) => {
    const emp = state.employees.find(e => e.id === id);
    if (!emp) return;

    const modal = document.getElementById('modal-container');
    const modalContent = modal.querySelector('.modal-content');

    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
            <h2 style="margin: 0;">Modify Protocol: ${emp.id}</h2>
            <button class="btn-icon" id="closeModal"><i class="fas fa-times"></i></button>
        </div>
        <form id="editEmpForm">
            <div class="form-group">
                <label>Nominal Identity</label>
                <input type="text" name="name" required value="${emp.name}">
            </div>
            <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px;">
                <div class="form-group">
                    <label>Designation</label>
                    <input type="text" name="role" required value="${emp.role}">
                </div>
                <div class="form-group">
                    <label>Department</label>
                    <select name="department">
                        <option ${emp.department === 'Engineering' ? 'selected' : ''}>Engineering</option>
                        <option ${emp.department === 'Core Design' ? 'selected' : ''}>Core Design</option>
                        <option ${emp.department === 'Strategy' ? 'selected' : ''}>Strategy</option>
                        <option ${emp.department === 'Logistics' ? 'selected' : ''}>Logistics</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Status Phase</label>
                <select name="status">
                    <option value="active" ${emp.status === 'active' ? 'selected' : ''}>ACTIVE</option>
                    <option value="inactive" ${emp.status === 'inactive' ? 'selected' : ''}>INACTIVE</option>
                    <option value="on-leave" ${emp.status === 'on-leave' ? 'selected' : ''}>ON-LEAVE</option>
                </select>
            </div>
            <div class="form-group">
                <label>Base Salary</label>
                <input type="number" name="salary" required value="${emp.salary || 0}">
            </div>
            <div style="margin-top: 40px; display: flex; justify-content: flex-end; gap: 16px;">
                <button type="button" class="btn" id="cancelModal" style="border: 1px solid var(--border);">Abort</button>
                <button type="submit" class="btn btn-primary">Override Data</button>
            </div>
        </form>
    `;

    modal.classList.remove('hidden');
    const close = () => modal.classList.add('hidden');
    document.getElementById('closeModal').onclick = close;
    document.getElementById('cancelModal').onclick = close;

    document.getElementById('editEmpForm').onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const index = state.employees.findIndex(e => e.id === id);

        state.employees[index] = {
            ...state.employees[index],
            name: formData.get('name'),
            role: formData.get('role'),
            department: formData.get('department'),
            status: formData.get('status'),
            salary: Number(formData.get('salary'))
        };

        saveData();
        close();
        renderPage();
        showNotification('Synchronized', 'Asset data updated.');
    };
};

window.updateAttendanceStatus = (id, newStatus) => {
    const index = state.attendance.findIndex(a => a.id === id);
    if (index !== -1) {
        state.attendance[index].status = newStatus;
        saveData();
        renderPage();
        showNotification('Temporal Update', 'Phase status verified.');
    }
};

const generatePayroll = () => {
    showNotification('System Calculation', 'Processing global disbursement...');
    
    setTimeout(() => {
        const date = new Date();
        const monthStr = date.toLocaleString('default', { month: 'short' }) + ' ' + date.getFullYear();

        const alreadyGenerated = state.payroll.some(p => p.month === monthStr);
        
        if (alreadyGenerated) {
            showNotification('Abort', `Disbursement for ${monthStr} already exists.`);
            return;
        }

        const activeEmps = state.employees.filter(emp => emp.status === 'active');
        activeEmps.forEach((emp, index) => {
            const newEntry = {
                id: 'FIN-' + (state.payroll.length + 101 + index),
                empId: emp.id,
                month: monthStr,
                salary: Math.floor(Math.random() * 7000) + 8000,
                status: 'validated'
            };
            state.payroll.unshift(newEntry);
        });

        saveData();
        renderPage();
        showNotification('Complete', 'Digital credits transferred for ' + monthStr + '.');
    }, 1000);
};

const markMyAttendance = () => {
    const today = new Date().toISOString().split('T')[0];
    const userRole = state.user?.role;
    const empId = userRole === 'HR' ? 'ADM-001' : state.user?.employeeData?.id;
    const empName = userRole === 'HR' ? 'Executive Admin' : state.user?.name;

    if (!empId) {
        showNotification('Error', 'Unable to recognize identity.');
        return;
    }

    const exists = state.attendance.find(a => a.date === today && a.empId === empId);
    if (exists) {
        showNotification('System Halt', 'You have already recorded presence for this cycle.');
        return;
    }

    const newEntry = {
        id: Date.now(),
        empId: empId,
        date: today,
        status: 'present',
        checkIn: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        checkOut: '--:--'
    };

    state.attendance.unshift(newEntry);
    saveData();
    renderPage();
    showNotification('Pulse Recorded', `${empName} access validated.`);
};

window.updateLeaveStatus = (id, newStatus) => {
    const index = state.leaves.findIndex(l => l.id === id);
    if (index !== -1) {
        state.leaves[index].status = newStatus;
        saveData();
        renderPage();
        showNotification('Status Shift', `Flux request ${newStatus}.`);
    }
};

window.downloadSalaryReceipt = (name, month, salary) => {
    const receiptContent = `
=========================================
          HRFUSION CORE SYSTEMS
=========================================
         OFFICIAL SALARY RECEIPT
=========================================
Asset Name     : ${name}
Billing Cycle  : ${month}
Total Payout   : ₹${Number(salary).toLocaleString('en-IN', { maximumFractionDigits: 0 })}

Status         : VERIFIED & DISBURSED
Generated On   : ${new Date().toLocaleString()}
=========================================
"Precision-engineered for modern enterprises"
=========================================
`;
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Salary_Receipt_${name.replace(/\\s+/g, '_')}_${month.replace(/\\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('Download Complete', 'Encrypted salary statement securely downloaded.');
};

const showNotification = (title, message) => {
    const notifBtn = document.getElementById('notifBtn');
    notifBtn.querySelector('.badge').style.display = 'block';

    // Create actual toast
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed; bottom: 30px; right: 30px; 
        background: var(--bg-card); color: var(--text-main);
        padding: 16px 24px; border-radius: 16px;
        box-shadow: var(--shadow-lg); border-left: 4px solid var(--primary);
        z-index: 10000; animation: modalSlide 0.4s ease-out;
        display: flex; flex-direction: column; gap: 4px; border: 1px solid var(--border);
    `;
    toast.innerHTML = `<span style="font-weight: 800; font-size: 0.8rem; color: var(--primary);">${title.toUpperCase()}</span><span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'all 0.4s';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
};

// --- Temporal Engine (Live Clock) ---
const startClock = () => {
    const clockDisplay = document.querySelector('#liveDateTime span');
    if (!clockDisplay) return;

    setInterval(() => {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const dateString = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
        clockDisplay.innerText = `${dateString} • ${timeString}`;
    }, 1000);
};

// --- System Initialization ---
const initializeSystem = () => {
    if (!state.user && state.currentPage !== 'login' && state.currentPage !== 'register') state.currentPage = 'login';
    else if (state.user && (state.currentPage === 'login' || state.currentPage === 'register')) state.currentPage = 'dashboard';

    setupAppUI();
    
    startClock();

    // Theme Engine
    const themeToggle = document.getElementById('themeToggle');
    const updateThemeIcon = (theme) => {
        themeToggle.querySelector('i').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        document.body.setAttribute('data-theme', theme);
    };
    updateThemeIcon(state.theme);

    themeToggle.addEventListener('click', () => {
        state.theme = state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('hrfusion-theme-v3', state.theme);
        updateThemeIcon(state.theme);
    });

    // Command Navigation
    document.querySelectorAll('.sidebar-nav li').forEach(li => {
        li.onclick = () => navigateTo(li.dataset.page);
    });

    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        state.user = null;
        state.currentPage = 'login';
        localStorage.removeItem('hrfusion-session-v2');
        setupAppUI();
        renderPage();
        showNotification('Logged Out', 'Session terminated successfully.');
    });

    // Authentication Protocol
    document.addEventListener('submit', (e) => {
        if (e.target.id === 'loginForm') {
            e.preventDefault();
            const emailInput = e.target.querySelector('input[type="email"]').value;
            let role, name, roleDesc, empData;

            if (emailInput === 'admin@hrfusion.io') {
                role = 'HR';
                name = 'Executive Admin';
                roleDesc = 'System Architect';
                empData = null;
            } else {
                const emp = state.employees.find(emp => emp.email === emailInput) || state.employees[0];
                role = 'Employee';
                name = emp.name;
                roleDesc = emp.role;
                empData = emp;
            }

            state.user = { role, name, roleDesc, employeeData: empData };
            state.currentPage = 'dashboard';
            localStorage.setItem('hrfusion-session-v2', JSON.stringify(state.user));
            setupAppUI();
            renderPage();
            showNotification('Access Granted', `Welcome, ${name}.`);
        } else if (e.target.id === 'registerForm') {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            
            // Determine a new sequential ID
            const highestIdNum = state.employees.reduce((max, emp) => {
                const match = emp.id.match(/EMP-(\d+)/);
                return match ? Math.max(max, parseInt(match[1], 10)) : max;
            }, 0);
            
            const newId = 'EMP-' + String(highestIdNum + 1).padStart(3, '0');
            
            const newEmp = {
                id: newId,
                name: name,
                role: 'Pending Analyst',
                department: 'Unassigned',
                status: 'inactive',
                email: email
            };
            
            state.employees.push(newEmp);
            saveData();
            
            showNotification('Initialization Complete', 'Your identity has been cataloged. HR will activate your profile shortly.');
            
            // Return back to login screen smoothly
            state.currentPage = 'login';
            renderPage();
        }
    });

    renderPage();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSystem);
} else {
    initializeSystem();
}
