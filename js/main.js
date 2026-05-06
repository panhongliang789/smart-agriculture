// 智慧农业物联网数据平台 - 首页逻辑

let projects = [];
let currentProjectIndex = 0;
let bmapMarkers = [];

document.addEventListener('DOMContentLoaded', async function() {
    projects = await db.getProjects();
    
    initClock();
    initWeatherData();
    updateProjectSelect();
    initStatsPanel();
    initMap();
});

function updateProjectSelect() {
    const select = document.getElementById('projectSelect');
    if (!select) return;
    
    select.innerHTML = '';
    projects.forEach((project, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = project.name;
        select.appendChild(option);
    });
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
    function updateWeather(projectIndex) {
        const tempBase = [22, 21, 23, 20, 22][projectIndex % 5] || 22;
        const temp = (tempBase + Math.random() * 6).toFixed(1);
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

        setVal('temp', temp);
        setVal('humidity', humidity);
        setVal('windSpeed', windSpeed);
        setVal('windDir', windDir);
        setVal('rainfall', rainfall);
        setVal('co2', co2);
        setVal('light', light);

        updateStationLabel(projectIndex);
    }

    updateWeather(currentProjectIndex);
    setInterval(() => updateWeather(currentProjectIndex), 3000);
}

function updateStationLabel(projectIndex) {
    const label = document.getElementById('stationLabel');
    if (label && projects[projectIndex]) {
        label.textContent = projects[projectIndex].name;
    }
}

function switchWeatherStation() {
    const select = document.getElementById('projectSelect');
    currentProjectIndex = parseInt(select.value) || 0;

    const tempBase = [22, 21, 23, 20, 22][currentProjectIndex % 5] || 22;
    const temp = (tempBase + Math.random() * 6).toFixed(1);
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

    setVal('temp', temp);
    setVal('humidity', humidity);
    setVal('windSpeed', windSpeed);
    setVal('windDir', windDir);
    setVal('rainfall', rainfall);
    setVal('co2', co2);
    setVal('light', light);

    updateStationLabel(currentProjectIndex);

    if (bmapMarkers.length > 0) {
        bmapMarkers.forEach((marker, index) => {
            if (index === currentProjectIndex) {
                marker.setAnimation(BMAP_ANIMATION_BOUNCE);
                setTimeout(() => marker.setAnimation(null), 2000);
            }
        });
    }
}

async function initStatsPanel() {
    const totalProjects = projects.length;
    const totalGreenhouses = await db.countGreenhouses();
    const totalDevices = await db.countDevices();
    const onlineDevices = Math.floor(totalDevices * 0.96);
    const offlineDevices = Math.floor(totalDevices - onlineDevices);
    const onlineRate = totalDevices > 0 ? ((onlineDevices / totalDevices) * 100).toFixed(1) : 0;
    
    const cropTypes = await db.countCropTypes();
    const totalYield = await db.getTotalYield();

    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };

    setVal('totalProjects', totalProjects);
    setVal('totalGreenhouses', totalGreenhouses);
    setVal('onlineDevices', onlineDevices.toLocaleString());
    setVal('offlineDevices', offlineDevices.toLocaleString());
    setVal('onlineRate', onlineRate);
    setVal('cropTypes', cropTypes);
    setVal('totalYield', totalYield.toFixed(1));

    const projectListContainer = document.getElementById('projectListContainer');
    if (projectListContainer) {
        projectListContainer.innerHTML = projects.map(project => `
            <div class="project-item" onclick="viewProject('${project.dbId || project.id}')">
                <div class="project-name">${project.name}</div>
                <div class="project-detail">
                    <i class="fas fa-map-marker-alt"></i> ${project.address} | 
                    <i class="fas fa-warehouse"></i> ${project.greenhouses}个大棚
                </div>
            </div>
        `).join('');
    }
}

function initMap() {
    if (typeof BMap === 'undefined') {
        console.error('百度地图API未加载');
        const mapEl = document.getElementById('map');
        if (mapEl) {
            mapEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#999;"><i class="fas fa-exclamation-circle" style="font-size:48px;margin-right:10px;"></i>地图加载失败，请刷新页面重试</div>';
        }
        return;
    }

    const map = new BMap.Map("map", { enableMapClick: false });
    const point = new BMap.Point(116.404, 39.915);
    map.centerAndZoom(point, 11);
    
    map.enableScrollWheelZoom(true);
    map.enableDragging(true);
    map.enableDoubleClickZoom(true);
    map.enableKeyboard(true);
    map.enableInertialDragging(true);
    map.enableContinuousZoom(true);

    map.addControl(new BMap.NavigationControl({
        anchor: BMAP_ANCHOR_TOP_RIGHT,
        type: BMAP_NAVIGATION_CONTROL_ZOOM,
        offset: new BMap.Size(10, 10)
    }));
    
    map.addControl(new BMap.ScaleControl({
        anchor: BMAP_ANCHOR_BOTTOM_LEFT,
        offset: new BMap.Size(10, 10)
    }));

    bmapMarkers = [];

    projects.forEach((project, index) => {
        const markerPoint = new BMap.Point(project.lng, project.lat);
        const marker = new BMap.Marker(markerPoint);
        map.addOverlay(marker);
        bmapMarkers.push(marker);

        const infoWindow = new BMap.InfoWindow(`
            <div style="padding: 10px;">
                <h3 style="margin-bottom: 10px; color: #667eea;">${project.name}</h3>
                <p style="margin: 5px 0;"><strong>地址:</strong> ${project.address}</p>
                <p style="margin: 5px 0;"><strong>大棚数量:</strong> ${project.greenhouses}个</p>
                <button onclick="viewProject('${project.dbId || project.id}')"
                    style="background: #667eea; color: white; border: none; padding: 8px 16px;
                           border-radius: 5px; cursor: pointer; margin-top: 10px;">
                    查看详情
                </button>
            </div>
        `);

        marker.addEventListener("click", function() {
            this.openInfoWindow(infoWindow);
        });
        
        marker.addEventListener("mouseover", function() {
            this.setAnimation(BMAP_ANIMATION_BOUNCE);
        });
        
        marker.addEventListener("mouseout", function() {
            this.setAnimation(null);
        });
    });
    
    if (projects.length > 0) {
        const points = projects.map(p => new BMap.Point(p.lng, p.lat));
        map.setViewport(points);
    }
    
    console.log('百度地图初始化完成，共', projects.length, '个项目');
}

function viewProject(projectId) {
    window.location.href = `project.html?id=${projectId}`;
}