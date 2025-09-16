document.addEventListener('DOMContentLoaded', () => {

    
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeIconSvg = {
        moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`,
        sun: `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`
    };
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.body.className = currentTheme === 'dark' ? 'dark-mode' : '';
    themeIcon.innerHTML = currentTheme === 'dark' ? themeIconSvg.sun : themeIconSvg.moon;
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        let theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        themeIcon.innerHTML = theme === 'dark' ? themeIconSvg.sun : themeIconSvg.moon;
        localStorage.setItem('theme', theme);
        initParticles(theme);
        
        updateChartThemes();
    });
    
    
    const simulatedData = {
        devicesWiped: 137,
        storageWipedTB: 85.5,
        assetsValueK: 20.5,
        ewastePreventedKG: 205,
        wipeLevels: {
            quick: 58,
            secure: 65,
            military: 14
        },
        monthlyActivity: [12, 19, 15, 25, 22, 31, 13] 
    };

    
    function animateCountUp(element, endValue, decimals = 0) {
        let startValue = 0;
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsedTime = currentTime - startTime;
            if (elapsedTime >= duration) {
                element.textContent = endValue.toFixed(decimals);
                return;
            }
            const progress = elapsedTime / duration;
            const currentVal = startValue + (endValue - startValue) * progress;
            element.textContent = currentVal.toFixed(decimals);
            requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    animateCountUp(document.getElementById('deviceCount'), simulatedData.devicesWiped);
    animateCountUp(document.getElementById('storageWiped'), simulatedData.storageWipedTB, 1);
    animateCountUp(document.getElementById('assetsValue'), simulatedData.assetsValueK, 1);
    animateCountUp(document.getElementById('ewastePrevented'), simulatedData.ewastePreventedKG);


    
    const ctxWipeLevel = document.getElementById('wipeLevelChart').getContext('2d');
    const ctxMonthlyActivity = document.getElementById('monthlyActivityChart').getContext('2d');
    let wipeLevelChart, monthlyActivityChart;

    function getChartThemeColors() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        return {
            textColor: isDarkMode ? '#f9fafb' : '#495057',
            gridColor: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
            primaryColors: {
                quick: isDarkMode ? '#93c5fd' : '#3b82f6', 
                secure: isDarkMode ? '#4ade80' : '#1a5e3b', 
                military: isDarkMode ? '#f87171' : '#dc3545'  
            }
        };
    }
    
    function createCharts() {
        const theme = getChartThemeColors();
        
        
        wipeLevelChart = new Chart(ctxWipeLevel, {
            type: 'doughnut',
            data: {
                labels: ['Quick Erase', 'Secure Erase', 'Military-Grade'],
                datasets: [{
                    label: 'Wipe Levels',
                    data: [simulatedData.wipeLevels.quick, simulatedData.wipeLevels.secure, simulatedData.wipeLevels.military],
                    backgroundColor: [theme.primaryColors.quick, theme.primaryColors.secure, theme.primaryColors.military],
                    borderColor: document.body.classList.contains('dark-mode') ? '#1f2937' : '#ffffff',
                    borderWidth: 4
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'top', labels: { color: theme.textColor } } }
            }
        });
        
        
        monthlyActivityChart = new Chart(ctxMonthlyActivity, {
            type: 'bar',
            data: {
                labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                datasets: [{
                    label: 'Devices Wiped',
                    data: simulatedData.monthlyActivity,
                    backgroundColor: theme.primaryColors.secure,
                    borderColor: theme.primaryColors.secure,
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                    y: { ticks: { color: theme.textColor }, grid: { color: theme.gridColor } },
                    x: { ticks: { color: theme.textColor }, grid: { color: 'transparent' } }
                }
            }
        });
    }

    function updateChartThemes() {
        const theme = getChartThemeColors();

        wipeLevelChart.data.datasets[0].backgroundColor = [theme.primaryColors.quick, theme.primaryColors.secure, theme.primaryColors.military];
        wipeLevelChart.data.datasets[0].borderColor = document.body.classList.contains('dark-mode') ? '#1f2937' : '#ffffff';
        wipeLevelChart.options.plugins.legend.labels.color = theme.textColor;
        

        monthlyActivityChart.data.datasets[0].backgroundColor = theme.primaryColors.secure;
        monthlyActivityChart.options.scales.y.ticks.color = theme.textColor;
        monthlyActivityChart.options.scales.y.grid.color = theme.gridColor;
        monthlyActivityChart.options.scales.x.ticks.color = theme.textColor;

        wipeLevelChart.update();
        monthlyActivityChart.update();
    }

    createCharts();

    
    function initParticles(theme) {
        const particleColor = theme === 'dark' ? '#4ade80' : '#1a5e3b';
        if (window.particlesJS) {
            particlesJS('particles-js', {"particles":{"number":{"value":50,"density":{"enable":true,"value_area":800}},"color":{"value":particleColor},"shape":{"type":"circle"},"opacity":{"value":0.5,"random":false},"size":{"value":3,"random":true},"line_linked":{"enable":true,"distance":150,"color":particleColor,"opacity":0.4,"width":1},"move":{"enable":true,"speed":2,"direction":"none","out_mode":"out"}},"interactivity":{"detect_on":"canvas","events":{"onhover":{"enable":true,"mode":"grab"},"onclick":{"enable":true,"mode":"push"}}},"retina_detect":true});
        }
    }
    initParticles(currentTheme);
});

    const aboutBtn = document.getElementById('aboutBtn');
    const aboutModal = document.getElementById('aboutModal');
    const closeAboutBtn = document.getElementById('closeAboutBtn');

    aboutBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        aboutModal.classList.add('active');
    });

    closeAboutBtn.addEventListener('click', () => {
        aboutModal.classList.remove('active');
    });

    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            aboutModal.classList.remove('active');
        }
    });

    
    aboutModal.addEventListener('click', (event) => {
        if (event.target === aboutModal) {
            aboutModal.classList.remove('active');
        }
    });