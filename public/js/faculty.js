document.addEventListener('DOMContentLoaded', async () => {
    // Initial stats fetch
    const res = await fetch('/api/faculty/stats');
    const stats = await res.json();
    
    document.getElementById('count-unapplied').innerText = stats.total_students - stats.total_apps;
    document.getElementById('count-applied').innerText = stats.total_apps;
    document.getElementById('count-offers').innerText = stats.total_offers;
});

async function loadStudents(category) {
    document.getElementById('tableTitle').innerText = `Students: ${category}`;
    const res = await fetch(`/api/faculty/list?type=${category}`);
    const students = await res.json();
    
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = students.map(s => `
        <tr>
            <td>${s.userId}</td>
            <td>${s.name}</td>
            <td>${s.applied_company}</td>
            <td><span class="status-badge ${s.status}">${s.status || 'N/A'}</span></td>
            <td><button class="btn-small">Remind</button></td>
        </tr>
    `).join('');
}