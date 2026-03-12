// Revenue Trend Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Revenue ($)',
            data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
            borderColor: '#007bff',
            backgroundColor: 'rgba(0, 123, 255, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Monthly Revenue Trend'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function (value) {
                        return '$' + value.toLocaleString();
                    }
                }
            }
        }
    }
});

// Traffic Sources Chart
const trafficCtx = document.getElementById('trafficChart').getContext('2d');
const trafficChart = new Chart(trafficCtx, {
    type: 'doughnut',
    data: {
        labels: ['Direct', 'Social Media', 'Email', 'Search', 'Referral'],
        datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: [
                '#007bff',
                '#28a745',
                '#ffc107',
                '#dc3545',
                '#6c757d'
            ],
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            },
            title: {
                display: true,
                text: 'Traffic Sources Distribution'
            }
        }
    }
});

// Monthly Performance Chart
const performanceCtx = document.getElementById('performanceChart').getContext('2d');
const performanceChart = new Chart(performanceCtx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Performance Score',
            data: [75, 80, 85, 78, 92, 88, 95, 90, 87, 93, 89, 96],
            backgroundColor: '#17a2b8',
            borderColor: '#17a2b8',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Monthly Performance Metrics'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add click effects to cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function () {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Simulate real-time updates
function updateMetrics() {
    const userCount = document.querySelector('.card-body h2.text-primary');
    const salesCount = document.querySelector('.card-body h2.text-success');
    const viewsCount = document.querySelector('.card-body h2.text-info');

    if (userCount && salesCount && viewsCount) {
        const currentUsers = parseInt(userCount.textContent.replace(/,/g, ''));
        const currentSales = parseInt(salesCount.textContent.replace(/[$,]/g, ''));
        const currentViews = parseInt(viewsCount.textContent.replace(/,/g, ''));

        userCount.textContent = (currentUsers + Math.floor(Math.random() * 10)).toLocaleString();
        salesCount.textContent = '$' + (currentSales + Math.floor(Math.random() * 1000)).toLocaleString();
        viewsCount.textContent = (currentViews + Math.floor(Math.random() * 100)).toLocaleString();
    }
}

// Update metrics every 30 seconds
setInterval(updateMetrics, 30000);

// Add loading animation
window.addEventListener('load', function () {
    document.body.classList.add('loaded');
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function () {
    // Add tooltips to progress bars
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const percentage = bar.style.width;
        bar.setAttribute('data-bs-toggle', 'tooltip');
        bar.setAttribute('title', `Progress: ${percentage}`);
    });

    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});