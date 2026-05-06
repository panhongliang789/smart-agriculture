// 项目详情页逻辑

let projectId = null;
let projectData = null;
let greenhouses = [];

document.addEventListener('DOMContentLoaded', async function() {
    const urlParams = new URLSearchParams(window.location.search);
    projectId = urlParams.get('id');
    
    if (!projectId) {
        alert('项目ID不存在');
        window.location.href = 'index.html';
        return;
    }
    
    await loadProjectData();
    initClock();
    initWeatherData();
    loadGreenhouses();
});

async function loadProjectData() {
    projectData = await db.getProjectById(projectId);
    
    if (!projectData) {
        projectData = {
            id: projectId,
            name: `项目${projectId}`,
            location: '未知位置',
            greenhouse_count: 20
        };
    }
    
    document.getElementById('projectName').textContent = projectData.name;
    document.getElementById('projectInfo').textContent = `${projectData.location || '未知位置'} | ${projectData.greenhouse_count || 20}个大棚`;
    document.getElementById('weatherStationName').textContent = `${projectData.name}气象站`;
}

function initClock() {
    function updateTime() {
        const now = new Date();
        const timeStr = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const el = document.getElementById('currentTime');
        if (el) el.textContent = timeStr;
    }
    updateTime();
    setInterval(updateTime, 1000);
}

function initWeatherData() {
    function updateWeather() {
        const temp = (20 + Math.random() * 10).toFixed(1);
        const humidity = Math.floor(50 + Math.random() * 30);
        const windSpeed = (2 + Math.random() * 6).toFixed(1);
        const windDirs = ['东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风', '北风'];
        const windDir = windDirs[Math.floor(Math.random() * windDirs.length)];
        const rainfall = (Math.random() * 3).toFixed(1);
        const co2 = Math.floor(400 + Math.random() * 200);
        const light = Math.floor(10000 + Math.random() * 50000);

        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };

        setVal('projectTemp', temp);
        setVal('projectHumidity', humidity);
        setVal('projectWindSpeed', windSpeed);
        setVal('projectWindDir', windDir);
        setVal('projectRainfall', rainfall);
        setVal('projectCo2', co2);
        setVal('projectLight', light);

        const label = document.getElementById('projectStationLabel');
        if (label && projectData) {
            label.textContent = projectData.name;
        }
    }

    updateWeather();
    setInterval(updateWeather, 3000);
}

async function loadGreenhouses() {
    greenhouses = await db.getGreenhousesByProject(projectId);
    
    console.log(`项目 ${projectId} 的大棚数据:`, greenhouses);
    console.log(`从数据库获取到 ${greenhouses.length} 个大棚`);
    
    // 检查是否是搜途示范项目
    const isStProject = projectData && projectData.name === '搜途示范项目';
    
    if (greenhouses.length === 0) {
        console.warn('数据库中没有大棚数据，使用默认虚拟大棚');
        greenhouses = Array.from({ length: 20 }, (_, i) => ({
            id: i + 1,
            name: `大棚${String(i + 1).padStart(2, '0')}`,
            status: Math.random() > 0.1 ? 'online' : 'offline'
        }));
        
        // 如果是搜途示范项目，将第一个大棚改为"虚拟示范大棚"
        if (isStProject && greenhouses.length > 0) {
            greenhouses[0].name = '虚拟示范大棚';
            greenhouses[0].isDemo = true;
        }
    } else {
        // 如果数据库中有大棚数据，检查是否需要添加虚拟示范大棚
        if (isStProject && greenhouses.length > 0) {
            // 在第一个位置插入虚拟示范大棚
            const demoGreenhouse = {
                id: 'demo',
                name: '虚拟示范大棚',
                status: 'online',
                isDemo: true
            };
            greenhouses.unshift(demoGreenhouse);
        }
    }
    
    renderGreenhouses();
}

function renderGreenhouses() {
    const grid = document.getElementById('greenhouseGrid');
    if (!grid) return;
    
    grid.innerHTML = greenhouses.map(gh => {
        const idParam = typeof gh.id === 'string' ? `'${gh.id}'` : gh.id;
        return `
            <div class="greenhouse-card" onclick="viewGreenhouse(${idParam})">
                <div class="number">${gh.name}</div>
                <div class="status ${gh.status === 'online' ? 'status-online' : 'status-offline'}"></div>
            </div>
        `;
    }).join('');
}

async function refreshGreenhouses() {
    const btn = document.querySelector('.refresh-btn');
    if (btn) {
        btn.classList.add('spinning');
    }
    
    try {
        await loadGreenhouses();
        console.log('大棚列表已刷新');
    } finally {
        if (btn) {
            setTimeout(() => btn.classList.remove('spinning'), 500);
        }
    }
}

function viewGreenhouse(greenhouseId) {
    // 检查是否是虚拟示范大棚
    const greenhouse = greenhouses.find(gh => gh.id === greenhouseId || gh.id === 'demo');
    if (greenhouse && greenhouse.isDemo) {
        // 跳转到动画示范大棚页面
        window.location.href = `demo-greenhouse.html?projectId=${projectId}&greenhouseId=demo`;
    } else {
        // 其他大棚使用原来的 greenhouse.html
        window.location.href = `greenhouse.html?projectId=${projectId}&greenhouseId=${greenhouseId}`;
    }
}

function goBack() {
    window.location.href = 'index.html';
}