// Initialize Lucide Icons
lucide.createIcons();

let radarChartInstance = null;

// DOM Elements
const candidateListEl = document.getElementById('candidate-list');
const candidateDetailEl = document.getElementById('candidate-detail');
const navDashboardEl = document.getElementById('nav-dashboard');
const navCandidatesEl = document.getElementById('nav-candidates');
const navOverviewEl = document.getElementById('nav-overview');
const navBiasEl = document.getElementById('nav-bias');
const dashboardViewEl = document.getElementById('dashboard-view');
const biasViewEl = document.getElementById('bias-view');
const overviewViewEl = document.getElementById('overview-view');

// Init
async function init() {
    let activeCandidates = candidates; // Fallback to mock_data.js
    
    try {
        const response = await fetch('http://localhost:8000/api/candidates');
        if (response.ok) {
            const apiData = await response.json();
            if (apiData && apiData.length > 0) {
                activeCandidates = apiData;
            }
        }
    } catch (e) {
        console.log('Backend API not running, using local mock data.');
    }
    
    window.currentCandidates = activeCandidates;
    renderCandidateList(activeCandidates);
    initNavigation();
    setActiveView('dashboard', navCandidatesEl);
    
    // Select first candidate by default
    if (activeCandidates.length > 0) {
        selectCandidate(activeCandidates[0].id);
    }
}

function initNavigation() {
    navDashboardEl.addEventListener('click', event => {
        event.preventDefault();
        setActiveView('dashboard', navDashboardEl);
    });

    navCandidatesEl.addEventListener('click', event => {
        event.preventDefault();
        setActiveView('dashboard', navCandidatesEl);
    });

    navOverviewEl.addEventListener('click', event => {
        event.preventDefault();
        setActiveView('overview', navOverviewEl);
    });

    navBiasEl.addEventListener('click', event => {
        event.preventDefault();
        setActiveView('bias', navBiasEl);
    });
}

function setActiveView(view, activeNavItem) {
    const allViews = [dashboardViewEl, biasViewEl, overviewViewEl];
    const allNavItems = document.querySelectorAll('.nav-item');

    allViews.forEach(el => {
        if (!el) return;
        el.style.display = el === getViewElement(view) ? 'block' : 'none';
    });

    allNavItems.forEach(item => item.classList.remove('active'));
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
}

function getViewElement(view) {
    if (view === 'overview') return overviewViewEl;
    if (view === 'bias') return biasViewEl;
    return dashboardViewEl;
}

function renderCandidateList(candidateData) {
    candidateListEl.innerHTML = '';
    
    candidateData.forEach(candidate => {
        const card = document.createElement('div');
        card.className = 'candidate-card';
        card.id = `card-${candidate.id}`;
        card.onclick = () => selectCandidate(candidate.id);
        
        // Calculate SVG circle dash offset based on score
        const strokeDasharray = 138;
        const strokeDashoffset = strokeDasharray - (strokeDasharray * candidate.matchScore) / 100;
        
        // Determine color based on score
        let scoreColor = 'var(--accent-success)';
        if (candidate.matchScore < 85) scoreColor = 'var(--accent-warning)';
        
        card.innerHTML = `
            <div class="match-score-circle">
                <svg width="50" height="50">
                    <circle class="bg" cx="25" cy="25" r="22"></circle>
                    <circle class="progress" cx="25" cy="25" r="22" style="stroke: ${scoreColor}; stroke-dashoffset: ${strokeDashoffset};"></circle>
                </svg>
                <div class="score-text" style="position: absolute; color: ${scoreColor}">${candidate.matchScore}</div>
            </div>
            <div class="candidate-card-info">
                <div class="candidate-card-name">${candidate.name}</div>
                <div class="candidate-card-role">${candidate.role}</div>
                <div class="skills-tags">
                    ${candidate.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    ${candidate.skills.length > 3 ? `<span class="skill-tag">+${candidate.skills.length - 3}</span>` : ''}
                </div>
            </div>
        `;
        candidateListEl.appendChild(card);
    });
}

function selectCandidate(id) {
    // Update active state in list
    document.querySelectorAll('.candidate-card').forEach(card => card.classList.remove('selected'));
    const cardEl = document.getElementById(`card-${id}`);
    if (cardEl) cardEl.classList.add('selected');
    
    const candidate = window.currentCandidates.find(c => c.id === id);
    if (!candidate) return;

    renderCandidateDetail(candidate);
}

function renderCandidateDetail(candidate) {
    // Generate Initials
    const initials = candidate.name.split(' ').map(n => n[0]).join('');

    candidateDetailEl.innerHTML = `
        <div class="profile-header">
            <div class="profile-info-main">
                <div class="profile-avatar">${initials}</div>
                <div class="profile-text">
                    <h2>${candidate.name}</h2>
                    <div class="profile-headline">${candidate.role} at ${candidate.company}</div>
                    <div class="profile-meta">
                        <span><i data-lucide="map-pin"></i> ${candidate.location}</span>
                        <span><i data-lucide="shield-check"></i> ${candidate.biasStatus}</span>
                    </div>
                </div>
            </div>
            <div class="profile-actions">
                <button class="btn-secondary"><i data-lucide="message-square"></i> Comment</button>
                <button class="btn-primary">Shortlist</button>
            </div>
        </div>

        <div class="profile-section">
            <div class="section-title"><i data-lucide="sparkles"></i> Contextual AI Summary</div>
            <div class="ai-summary-box">
                <span class="ai-badge">Hybrid Scorer (Vector + LLM)</span>
                <p>${candidate.aiSummary}</p>
                
                <div class="summary-highlights">
                    ${candidate.highlights.map(h => `
                        <div class="highlight-chip ${h.type}">
                            <i data-lucide="${h.icon}"></i> ${h.text}
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        
        <div class="profile-section" style="padding-top: 0; padding-bottom: 0; border-bottom: none;">
            <div class="section-title" style="margin-top: 16px;"><i data-lucide="trending-up"></i> Predictive Success Forecast</div>
            <div style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 12px; padding: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <div style="font-size: 14px; color: var(--text-muted);">Historical Success Probability</div>
                    <div style="font-family: var(--font-heading); font-size: 24px; font-weight: 600; color: var(--accent-success);">${candidate.success_forecast ? candidate.success_forecast.success_probability_percent + '%' : 'N/A'}</div>
                </div>
                <div style="font-size: 13px; color: var(--text-main);">${candidate.success_forecast ? candidate.success_forecast.forecast_insight : 'Forecast data unavailable.'}</div>
                <div style="margin-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: ${candidate.success_forecast && candidate.success_forecast.risk_level === 'High' ? 'var(--accent-warning)' : 'var(--accent-success)'};">
                    Risk Level: ${candidate.success_forecast ? candidate.success_forecast.risk_level : 'Unknown'}
                </div>
            </div>
        </div>

        <div class="profile-section" style="padding-top: 0; border-bottom: none;">
            <div class="section-title" style="margin-top: 16px;"><i data-lucide="scan-face"></i> Full Picture Signals</div>
            <div style="display: flex; gap: 24px;">
                <div style="flex: 1; background: var(--bg-surface); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color);">
                    <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px;"><i data-lucide="code" style="width:12px; height:12px;"></i> Platform Activity</div>
                    <div style="font-size: 13px;">${candidate.platform_activity}</div>
                </div>
                <div style="flex: 1; background: var(--bg-surface); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color);">
                    <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px;"><i data-lucide="users" style="width:12px; height:12px;"></i> Behavioral Signals</div>
                    <div style="font-size: 13px;">${candidate.behavioral_signals}</div>
                </div>
            </div>
        </div>

        <div class="profile-grid">
            <div class="chart-container">
                <div class="section-title">Skills Adjacency Radar</div>
                <canvas id="skillsRadar"></canvas>
            </div>
            
            <div class="experience-timeline">
                <div class="section-title"><i data-lucide="history"></i> Career Context</div>
                ${candidate.experience.map(exp => `
                    <div class="timeline-item">
                        <div class="timeline-role">${exp.role}</div>
                        <div class="timeline-company">${exp.company}</div>
                        <div class="timeline-context">${exp.context}</div>
                        <span class="context-tag">${exp.tag}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Re-initialize icons for newly added HTML
    lucide.createIcons();
    
    // Render Radar Chart
    renderRadarChart(candidate);
}

function renderRadarChart(candidate) {
    const ctx = document.getElementById('skillsRadar').getContext('2d');
    
    if (radarChartInstance) {
        radarChartInstance.destroy();
    }

    Chart.defaults.color = '#94A3B8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Tech Vector Score', 'LLM Trust Score', 'System Design', 'Cloud Infra', 'Leadership', 'NLP'],
            datasets: [{
                label: 'Candidate Match vs Role Required',
                data: candidate.radarData,
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: '#6366F1',
                pointBackgroundColor: '#6366F1',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#6366F1',
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: {
                        color: '#cbd5e1',
                        font: { size: 12 }
                    },
                    ticks: {
                        display: false,
                        min: 0,
                        max: 100
                    }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Boot
window.onload = init;
