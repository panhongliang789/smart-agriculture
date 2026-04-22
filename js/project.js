// 智慧农业大数据平台 - 项目详情页逻辑

// 项目数据（与首页保持一致）
const projects = [
    {
        id: 1,
        name: "北京顺义智慧农业示范园",
        lng: 116.654839,
        lat: 40.130367,
        address: "北京市顺义区",
        greenhouses: 100
    },
    {
        id: 2,
        name: "通州现代农业科技园",
        lng: 116.656527,
        lat: 39.909736,
        address: "北京市通州区",
        greenhouses: 80
    },
    {
        id: 3,
        name: "大兴生态种植基地",
        lng: 116.338767,
        lat: 39.726562,
        address: "北京市大兴区",
        greenhouses: 60
    },
    {
        id: 4,
        name: "昌平有机农场",
        lng: 116.231331,
        lat: 40.220593,
        address: "北京市昌平区",
        greenhouses: 50
    },
    {
        id: 5,
        name: "房山绿色蔬菜基地",
        lng: 115.992427,
        lat: 39.748825,
        address: "北京市房山区",
        greenhouses: 70
    }
];

let currentProject = null;
let displayedCount = 0;
const DISPLAY_LIMIT = 20; // 每次显示20个

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initClock();
    loadProjectInfo();
    initProjectWeatherData();
    generateGreenhouseGrid();
});

// 时钟功能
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
        document.getElementById('currentTime').textContent = timeStr;
    }
    updateTime();
    setInterval(updateTime, 1000);
}

// 加载项目信息
function loadProjectInfo() {
    // 从URL参数获取项目ID
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = parseInt(urlParams.get('id')) || 1;

    currentProject = projects.find(p => p.id === projectId) || projects[0];

    document.getElementById('projectName').textContent = currentProject.name;
    document.getElementById('projectInfo').innerHTML = `
        <i class="fas fa-map-marker-alt"></i> ${currentProject.address} |
        <i class="fas fa-warehouse"></i> 大棚数量: ${currentProject.greenhouses}个 |
        <i class="fas fa-chart-line"></i> 在线率: ${(90 + Math.random() * 10).toFixed(1)}%
    `;
}

// 项目详情页气象数据
function initProjectWeatherData() {
    // 更新园区名称标签
    const projectIndex = (currentProject ? currentProject.id : 1) - 1;
    updateProjectStationLabel(projectIndex);

    function updateProjectWeather() {
        const idx = (currentProject ? currentProject.id : 1) - 1;

        // 温度: 不同项目有细微差异
        const tempBase = [22, 21, 23, 20, 22][idx] || 22;
        const temp = (tempBase + Math.random() * 6).toFixed(1);
        // 湿度: 40-80%
        const humidity = Math.floor(50 + Math.random() * 30);
        // 风速: 1-8 m/s
        const windSpeed = (2 + Math.random() * 6).toFixed(1);
        // 风向
        const windDirs = ['东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风', '北风'];
        const windDir = windDirs[Math.floor(Math.random() * windDirs.length)];
        // 降雨量: 0-5 mm
        const rainfall = (Math.random() * 3).toFixed(1);
        // 气压: 1000-1020 hPa
        const pressure = Math.floor(1010 + Math.random() * 10);

        document.getElementById('projectTemp').textContent = temp;
        document.getElementById('projectHumidity').textContent = humidity;
        document.getElementById('projectWindSpeed').textContent = windSpeed;
        document.getElementById('projectWindDir').textContent = windDir;
        document.getElementById('projectRainfall').textContent = rainfall;
        document.getElementById('projectPressure').textContent = pressure;
    }

    updateProjectWeather();
    // 每3秒更新一次
    setInterval(updateProjectWeather, 3000);
}

// 更新项目园区名称标签
function updateProjectStationLabel(projectIndex) {
    const stationNames = [
        '顺义智慧农业示范园',
        '通州现代农业科技园',
        '大兴生态种植基地',
        '昌平有机农场',
        '房山绿色蔬菜基地'
    ];
    const label = document.getElementById('projectStationLabel');
    if (label && stationNames[projectIndex]) {
        label.textContent = stationNames[projectIndex];
    }
}

// 生成大棚网格
function generateGreenhouseGrid() {
    displayedCount = 0;
    loadMoreGreenhouses();
}

// 加载更多大棚
function loadMoreGreenhouses() {
    const grid = document.getElementById('greenhouseGrid');
    const totalCount = currentProject ? currentProject.greenhouses : 100;
    
    // 如果已经显示全部，则不再加载
    if (displayedCount >= totalCount) {
        return;
    }

    // 计算本次要显示的数量
    const remaining = totalCount - displayedCount;
    const toLoad = Math.min(DISPLAY_LIMIT, remaining);
    
    let html = '';
    for (let i = displayedCount + 1; i <= displayedCount + toLoad; i++) {
        const number = String(i).padStart(2, '0');
        const isOnline = Math.random() > 0.1; // 90%概率在线
        const statusClass = isOnline ? 'status-online' : 'status-offline';

        html += `
            <div class="greenhouse-card" onclick="openGreenhouse('${number}')">
                <div class="number">大棚 ${number}</div>
                <div class="status ${statusClass}" title="${isOnline ? '在线' : '离线'}"></div>
            </div>
        `;
    }

    // 追加到现有内容
    grid.insertAdjacentHTML('beforeend', html);
    displayedCount += toLoad;

    // 如果还有更多大棚，添加"更多"按钮
    if (displayedCount < totalCount) {
        // 移除旧的"更多"按钮（如果存在）
        const oldBtn = document.getElementById('loadMoreBtn');
        if (oldBtn) {
            oldBtn.remove();
        }

        // 添加新的"更多"按钮
        const remainingCount = totalCount - displayedCount;
        const loadMoreHtml = `
            <button id="loadMoreBtn" class="load-more-btn" onclick="loadMoreGreenhouses()">
                <i class="fas fa-plus-circle"></i> 查看更多（还剩 ${remainingCount} 个）
            </button>
        `;
        grid.insertAdjacentHTML('beforeend', loadMoreHtml);
    }
}

// 打开大棚监控
function openGreenhouse(greenhouseNumber) {
    const projectId = currentProject ? currentProject.id : 1;
    window.location.href = `greenhouse.html?projectId=${projectId}&greenhouse=${greenhouseNumber}`;
}

// 返回首页
function goBack() {
    window.location.href = 'index.html';
}
