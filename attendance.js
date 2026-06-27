// Sample attendance data
const attendanceData = [
    { date: '01-01-2024', day: 'Monday', status: 'Present', timeIn: '08:30 AM', timeOut: '03:30 PM', remarks: '-' },
    { date: '02-01-2024', day: 'Tuesday', status: 'Present', timeIn: '08:25 AM', timeOut: '03:32 PM', remarks: '-' },
    { date: '03-01-2024', day: 'Wednesday', status: 'Absent', timeIn: '-', timeOut: '-', remarks: 'Medical Reason' },
    { date: '04-01-2024', day: 'Thursday', status: 'Present', timeIn: '08:35 AM', timeOut: '03:28 PM', remarks: '-' },
    { date: '05-01-2024', day: 'Friday', status: 'Present', timeIn: '08:30 AM', timeOut: '03:30 PM', remarks: '-' },
    { date: '08-01-2024', day: 'Monday', status: 'Leave', timeIn: '-', timeOut: '-', remarks: 'Casual Leave' },
    { date: '09-01-2024', day: 'Tuesday', status: 'Present', timeIn: '08:28 AM', timeOut: '03:29 PM', remarks: '-' },
    { date: '10-01-2024', day: 'Wednesday', status: 'Present', timeIn: '08:30 AM', timeOut: '03:30 PM', remarks: '-' },
    { date: '11-01-2024', day: 'Thursday', status: 'Present', timeIn: '08:32 AM', timeOut: '03:31 PM', remarks: '-' },
    { date: '12-01-2024', day: 'Friday', status: 'Holiday', timeIn: '-', timeOut: '-', remarks: 'Republic Day' },
    { date: '15-01-2024', day: 'Monday', status: 'Present', timeIn: '08:30 AM', timeOut: '03:30 PM', remarks: '-' },
    { date: '16-01-2024', day: 'Tuesday', status: 'Leave', timeIn: '-', timeOut: '-', remarks: 'Sick Leave' },
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayAttendance(attendanceData);
    initChart();
    updateSummary();
});

// Display attendance records
function displayAttendance(data) {
    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';

    data.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.date}</td>
            <td>${record.day}</td>
            <td><span class="status-badge status-${record.status.toLowerCase()}">${record.status}</span></td>
            <td>${record.timeIn}</td>
            <td>${record.timeOut}</td>
            <td>${record.remarks}</td>
        `;
        tbody.appendChild(row);
    });
}

// Filter attendance by month
function filterAttendance() {
    // This is a simplified filter - in real app, you'd filter by month
    displayAttendance(attendanceData);
}

// Update attendance summary
function updateSummary() {
    const present = attendanceData.filter(r => r.status === 'Present').length;
    const absent = attendanceData.filter(r => r.status === 'Absent').length;
    const leave = attendanceData.filter(r => r.status === 'Leave').length;
    const total = present + absent + leave;
    const percentage = Math.round((present / total) * 100);

    document.getElementById('presentCount').textContent = present;
    document.getElementById('absentCount').textContent = absent;
    document.getElementById('leaveCount').textContent = leave;
    document.getElementById('percentage').textContent = percentage + '%';
}

// Initialize Chart
function initChart() {
    const ctx = document.getElementById('attendanceCanvas').getContext('2d');

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const presentDays = [20, 22, 19, 21, 23, 20];
    const absentDays = [2, 1, 3, 1, 0, 2];
    const leaveDays = [1, 2, 2, 2, 1, 3];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Present',
                    data: presentDays,
                    backgroundColor: '#10b981',
                    borderRadius: 5,
                    borderSkipped: false
                },
                {
                    label: 'Absent',
                    data: absentDays,
                    backgroundColor: '#ef4444',
                    borderRadius: 5,
                    borderSkipped: false
                },
                {
                    label: 'Leave',
                    data: leaveDays,
                    backgroundColor: '#f59e0b',
                    borderRadius: 5,
                    borderSkipped: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12,
                            weight: 'bold'
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 25,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}