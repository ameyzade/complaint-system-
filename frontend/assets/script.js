// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.content-section');
const complaintForm = document.getElementById('complaintForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const categoryFilter = document.getElementById('categoryFilter');
const complaintsList = document.getElementById('complaintsList');
const detailModal = document.getElementById('detailModal');
const closeModal = document.querySelector('.close');
const refreshStatsBtn = document.getElementById('refreshStats');

// Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
    setupNavigationListeners();
    setupFormListeners();
    setupTrackingListeners();
    setupStatsListeners();
    loadStatistics();
});

// Navigation Functions
function setupNavigationListeners() {
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const tabName = button.getAttribute('data-tab');
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(`${tabName}-section`).classList.add('active');
            
            if (tabName === 'stats') {
                loadStatistics();
            }
        });
    });
}

// Form Handling
function setupFormListeners() {
    complaintForm.addEventListener('submit', handleFormSubmit);
}

async function handleFormSubmit(e) {
    e.preventDefault();
    hideMessages();

    const formData = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        category: document.getElementById('category').value,
        location: {
            address: document.getElementById('address').value.trim(),
            latitude: document.getElementById('latitude').value ? parseFloat(document.getElementById('latitude').value) : null,
            longitude: document.getElementById('longitude').value ? parseFloat(document.getElementById('longitude').value) : null
        },
        reporter: {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim() || null
        },
        priority: document.getElementById('priority').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/complaints`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
            document.getElementById('complaintId').textContent = data.complaint.complaintId;
            successMessage.style.display = 'block';
            complaintForm.reset();
        } else {
            showErrorMessage(data.error || 'Failed to submit complaint');
        }
    } catch (error) {
        showErrorMessage('Network error: ' + error.message);
    }
}

// Tracking Functions
function setupTrackingListeners() {
    document.querySelector('.btn-search').addEventListener('click', searchComplaints);
    statusFilter.addEventListener('change', loadAllComplaints);
    categoryFilter.addEventListener('change', loadAllComplaints);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchComplaints();
    });
    closeModal.addEventListener('click', () => detailModal.classList.remove('show'));
    window.addEventListener('click', (e) => {
        if (e.target === detailModal) detailModal.classList.remove('show');
    });
}

async function searchComplaints() {
    const query = searchInput.value.trim();
    if (!query) {
        loadAllComplaints();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/complaints`);
        const data = await response.json();

        const filtered = data.complaints.filter(complaint => {
            const lowerQuery = query.toLowerCase();
            return complaint.complaintId.toLowerCase().includes(lowerQuery) ||
                   complaint.reporter.email.toLowerCase().includes(lowerQuery);
        });

        displayComplaints(filtered);
    } catch (error) {
        showErrorMessage('Error searching complaints: ' + error.message);
    }
}

async function loadAllComplaints() {
    const status = statusFilter.value;
    const category = categoryFilter.value;
    
    try {
        let url = `${API_BASE_URL}/complaints`;
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        if (category) params.append('category', category);
        if (params.toString()) url += '?' + params.toString();

        const response = await fetch(url);
        const data = await response.json();
        displayComplaints(data.complaints);
    } catch (error) {
        showErrorMessage('Error loading complaints: ' + error.message);
    }
}

function displayComplaints(complaints) {
    if (complaints.length === 0) {
        complaintsList.innerHTML = '<p class="placeholder">No complaints found</p>';
        return;
    }

    complaintsList.innerHTML = complaints.map(complaint => `
        <div class="complaint-card" onclick="viewComplaintDetail('${complaint.complaintId}')">
            <div class="complaint-header">
                <div class="complaint-title">${escapeHtml(complaint.title)}</div>
                <span class="status-badge ${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</span>
            </div>
            <div class="complaint-info">
                <div class="info-item">
                    <span class="info-label">ID:</span>
                    <span>${complaint.complaintId}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Category:</span>
                    <span>${complaint.category}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Priority:</span>
                    <span>${complaint.priority}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Date:</span>
                    <span>${formatDate(complaint.createdAt)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

async function viewComplaintDetail(complaintId) {
    try {
        const response = await fetch(`${API_BASE_URL}/complaints/${complaintId}`);
        const complaint = await response.json();
        
        if (response.ok) {
            const detailHTML = `
                <div class="detail-header">
                    <h2>${escapeHtml(complaint.title)}</h2>
                    <div class="detail-meta">
                        <div><strong>Complaint ID:</strong> ${complaint.complaintId}</div>
                        <div><strong>Status:</strong> <span class="status-badge ${complaint.status.toLowerCase().replace(' ', '-')}">${complaint.status}</span></div>
                        <div><strong>Priority:</strong> ${complaint.priority}</div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4>Description</h4>
                    <p>${escapeHtml(complaint.description)}</p>
                </div>
                
                <div class="detail-section">
                    <h4>Category & Location</h4>
                    <p><strong>Category:</strong> ${complaint.category}</p>
                    <p><strong>Location:</strong> ${escapeHtml(complaint.location.address)}</p>
                    ${complaint.location.latitude ? `<p><strong>Coordinates:</strong> ${complaint.location.latitude}, ${complaint.location.longitude}</p>` : ''}
                </div>
                
                <div class="detail-section">
                    <h4>Reporter Information</h4>
                    <p><strong>Name:</strong> ${escapeHtml(complaint.reporter.name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(complaint.reporter.email)}</p>
                    ${complaint.reporter.phone ? `<p><strong>Phone:</strong> ${escapeHtml(complaint.reporter.phone)}</p>` : ''}
                </div>
                
                <div class="detail-section">
                    <h4>Submitted On</h4>
                    <p>${formatDate(complaint.createdAt)}</p>
                </div>
                
                ${complaint.assignedTo ? `
                <div class="detail-section">
                    <h4>Assigned To</h4>
                    <p>${escapeHtml(complaint.assignedTo)}</p>
                </div>
                ` : ''}
                
                ${complaint.resolution ? `
                <div class="detail-section">
                    <h4>Resolution</h4>
                    <p>${escapeHtml(complaint.resolution)}</p>
                </div>
                ` : ''}
                
                <div class="detail-section">
                    <h4>Status History</h4>
                    <ul class="status-history">
                        ${complaint.statusHistory.map(history => `
                            <li>
                                <strong>${history.status}</strong> - ${formatDate(history.updatedAt)}
                                ${history.remarks ? `<br/><small>${escapeHtml(history.remarks)}</small>` : ''}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;

            document.getElementById('complaintDetail').innerHTML = detailHTML;
            detailModal.classList.add('show');
        } else {
            showErrorMessage(complaint.error || 'Failed to load complaint details');
        }
    } catch (error) {
        showErrorMessage('Error loading complaint details: ' + error.message);
    }
}

// Statistics Functions
function setupStatsListeners() {
    refreshStatsBtn.addEventListener('click', loadStatistics);
}

async function loadStatistics() {
    try {
        const response = await fetch(`${API_BASE_URL}/complaints/stats/all`);
        const stats = await response.json();

        if (response.ok) {
            updateStatisticsDisplay(stats);
        } else {
            showErrorMessage('Failed to load statistics');
        }
    } catch (error) {
        showErrorMessage('Error loading statistics: ' + error.message);
    }
}

function updateStatisticsDisplay(stats) {
    const total = stats.totalComplaints;
    
    // Update total
    document.getElementById('totalComplaints').textContent = total;

    // Calculate and display resolved count
    const resolved = stats.statusBreakdown.find(s => s._id === 'Resolved');
    const resolvedCount = resolved ? resolved.count : 0;
    document.getElementById('resolvedCount').textContent = resolvedCount;
    document.getElementById('resolvedPercent').textContent = `${total > 0 ? Math.round((resolvedCount / total) * 100) : 0}%`;

    // Calculate and display in-progress count
    const inProgress = stats.statusBreakdown.find(s => s._id === 'In Progress');
    const inProgressCount = inProgress ? inProgress.count : 0;
    document.getElementById('inProgressCount').textContent = inProgressCount;
    document.getElementById('inProgressPercent').textContent = `${total > 0 ? Math.round((inProgressCount / total) * 100) : 0}%`;

    // Calculate and display pending count
    const registered = stats.statusBreakdown.find(s => s._id === 'Registered');
    const underReview = stats.statusBreakdown.find(s => s._id === 'Under Review');
    const pendingCount = (registered ? registered.count : 0) + (underReview ? underReview.count : 0);
    document.getElementById('pendingCount').textContent = pendingCount;
    document.getElementById('pendingPercent').textContent = `${total > 0 ? Math.round((pendingCount / total) * 100) : 0}%`;

    // Display status breakdown
    displayBreakdown('statusBreakdown', stats.statusBreakdown);

    // Display category breakdown
    displayBreakdown('categoryBreakdown', stats.categoryBreakdown);

    // Display priority breakdown
    displayBreakdown('priorityBreakdown', stats.priorityBreakdown);
}

function displayBreakdown(elementId, data) {
    const element = document.getElementById(elementId);
    element.innerHTML = data.map(item => `
        <div class="breakdown-item">
            <span class="breakdown-label">${escapeHtml(item._id)}</span>
            <span class="breakdown-count">${item.count}</span>
        </div>
    `).join('');
}

// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function hideMessages() {
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
}

function showErrorMessage(message) {
    document.getElementById('errorText').textContent = message;
    errorMessage.style.display = 'block';
    successMessage.style.display = 'none';
}
