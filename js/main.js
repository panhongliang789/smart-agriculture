// 智慧农业大数据平台 - 首页逻辑

// 项目数据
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

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initClock();
    initWeatherData();
    initStatsPanel();
    initMap();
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

let currentProjectIndex = 0;

// 气象数据模拟
function initWeatherData() {
    function updateWeather(projectIndex) {
        // 使用项目索引作为种子，确保每个项目的气象数据相对稳定
        const seed = projectIndex * 1000;

        // 温度: 18-28°C (不同项目有细微差异)
        const tempBase = [22, 21, 23, 20, 22][projectIndex] || 22;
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

        document.getElementById('temp').textContent = temp;
        document.getElementById('humidity').textContent = humidity;
        document.getElementById('windSpeed').textContent = windSpeed;
        document.getElementById('windDir').textContent = windDir;
        document.getElementById('rainfall').textContent = rainfall;
        document.getElementById('pressure').textContent = pressure;

        // 更新园区名称标签
        updateStationLabel(projectIndex);
    }

    updateWeather(currentProjectIndex);
    // 每3秒更新一次
    setInterval(() => updateWeather(currentProjectIndex), 3000);
}

// 更新园区名称标签
function updateStationLabel(projectIndex) {
    const stationNames = [
        '顺义智慧农业示范园',
        '通州现代农业科技园',
        '大兴生态种植基地',
        '昌平有机农场',
        '房山绿色蔬菜基地'
    ];
    const label = document.getElementById('stationLabel');
    if (label && stationNames[projectIndex]) {
        label.textContent = stationNames[projectIndex];
    }
}

// 切换气象站
function switchWeatherStation() {
    const select = document.getElementById('projectSelect');
    currentProjectIndex = parseInt(select.value) || 0;

    // 立即更新气象数据
    const tempBase = [22, 21, 23, 20, 22][currentProjectIndex] || 22;
    const temp = (tempBase + Math.random() * 6).toFixed(1);
    const humidity = Math.floor(50 + Math.random() * 30);
    const windSpeed = (2 + Math.random() * 6).toFixed(1);
    const windDirs = ['东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风', '北风'];
    const windDir = windDirs[Math.floor(Math.random() * windDirs.length)];
    const rainfall = (Math.random() * 3).toFixed(1);
    const pressure = Math.floor(1010 + Math.random() * 10);

    document.getElementById('temp').textContent = temp;
    document.getElementById('humidity').textContent = humidity;
    document.getElementById('windSpeed').textContent = windSpeed;
    document.getElementById('windDir').textContent = windDir;
    document.getElementById('rainfall').textContent = rainfall;
    document.getElementById('pressure').textContent = pressure;

    // 更新园区名称标签
    updateStationLabel(currentProjectIndex);

    // 高亮地图上的对应项目
    if (typeof BMap !== 'undefined' && window.bmapMarkers) {
        window.bmapMarkers.forEach((marker, index) => {
            if (index === currentProjectIndex) {
                marker.setAnimation(BMAP_ANIMATION_BOUNCE);
                setTimeout(() => marker.setAnimation(null), 2000);
            }
        });
    }
}

// 统计看板初始化
function initStatsPanel() {
    // 计算总数
    const totalProjects = projects.length;
    const totalGreenhouses = projects.reduce((sum, p) => sum + p.greenhouses, 0);

    // 模拟设备数据
    const totalDevices = totalGreenhouses * 3.6; // 假设每个大棚平均3.6个设备
    const onlineDevices = Math.floor(totalDevices * 0.96);
    const offlineDevices = Math.floor(totalDevices - onlineDevices);
    const onlineRate = ((onlineDevices / totalDevices) * 100).toFixed(1);

    document.getElementById('totalProjects').textContent = totalProjects;
    document.getElementById('totalGreenhouses').textContent = totalGreenhouses;
    document.getElementById('onlineDevices').textContent = onlineDevices.toLocaleString();
    document.getElementById('offlineDevices').textContent = offlineDevices.toLocaleString();
    document.getElementById('onlineRate').textContent = onlineRate;

    // 生成项目列表
    const projectListContainer = document.getElementById('projectListContainer');
    projectListContainer.innerHTML = projects.map(project => `
        <div class="project-item" onclick="viewProject(${project.id})">
            <div class="project-name">${project.name}</div>
            <div class="project-detail">
                <i class="fas fa-map-marker-alt"></i> ${project.address} | 
                <i class="fas fa-warehouse"></i> ${project.greenhouses}个大棚
            </div>
        </div>
    `).join('');
}

// 百度地图初始化
function initMap() {
    // 检查百度地图API是否加载
    if (typeof BMap === 'undefined') {
        console.warn('百度地图API未加载，使用模拟地图');
        createMockMap();
        return;
    }

    // 创建地图实例
    const map = new BMap.Map("map", {
        enableMapClick: false  // 禁用底图点击
    });
    
    // 设置中心点为北京
    const point = new BMap.Point(116.404, 39.915);
    map.centerAndZoom(point, 11);
    
    // 启用滚轮缩放
    map.enableScrollWheelZoom(true);
    
    // 启用拖拽
    map.enableDragging(true);
    
    // 启用双击放大
    map.enableDoubleClickZoom(true);
    
    // 启用键盘操作
    map.enableKeyboard(true);
    
    // 启用惯性拖拽
    map.enableInertialDragging(true);
    
    // 启用连续缩放
    map.enableContinuousZoom(true);

    // 添加缩放控件
    const zoomControl = new BMap.NavigationControl({
        anchor: BMAP_ANCHOR_TOP_RIGHT,
        type: BMAP_NAVIGATION_CONTROL_ZOOM,
        offset: new BMap.Size(10, 10)
    });
    map.addControl(zoomControl);
    
    // 添加比例尺控件
    const scaleControl = new BMap.ScaleControl({
        anchor: BMAP_ANCHOR_BOTTOM_LEFT,
        offset: new BMap.Size(10, 10)
    });
    map.addControl(scaleControl);
    
    // 添加缩略图控件
    const overviewControl = new BMap.OverviewMapControl({
        anchor: BMAP_ANCHOR_BOTTOM_RIGHT,
        isOpen: false
    });
    map.addControl(overviewControl);

    // 添加标记点
    projects.forEach(project => {
        const markerPoint = new BMap.Point(project.lng, project.lat);
        const marker = new BMap.Marker(markerPoint);
        map.addOverlay(marker);

        // 创建信息窗口
        const infoWindow = new BMap.InfoWindow(`
            <div style="padding: 10px;">
                <h3 style="margin-bottom: 10px; color: #667eea;">${project.name}</h3>
                <p style="margin: 5px 0;"><strong>地址:</strong> ${project.address}</p>
                <p style="margin: 5px 0;"><strong>大棚数量:</strong> ${project.greenhouses}个</p>
                <button onclick="viewProject(${project.id})"
                    style="background: #667eea; color: white; border: none; padding: 8px 16px;
                           border-radius: 5px; cursor: pointer; margin-top: 10px;">
                    查看详情
                </button>
            </div>
        `);

        // 点击标记显示信息窗口
        marker.addEventListener("click", function() {
            this.openInfoWindow(infoWindow);
        });
        
        // 鼠标悬停显示项目名称
        marker.addEventListener("mouseover", function() {
            this.setAnimation(BMAP_ANIMATION_BOUNCE);
        });
        
        marker.addEventListener("mouseout", function() {
            this.setAnimation(null);
        });
    });
    
    // 自动调整视野以显示所有标记
    const points = projects.map(p => new BMap.Point(p.lng, p.lat));
    map.setViewport(points);
}

// 创建模拟地图（当API未加载时）
let currentZoom = 1;

function createMockMap() {
    const mapContainer = document.getElementById('map');
    mapContainer.innerHTML = `
        <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #e0e7ff 0%, #d1d9ff 100%);
                    display: flex; align-items: center; justify-content: center; flex-direction: column;
                    position: relative;">
            <i class="fas fa-map-marked-alt" id="mapIcon" style="font-size: 80px; color: #667eea; margin-bottom: 20px;
                    transition: all 0.3s ease;"></i>
            <h2 style="color: #333; margin-bottom: 20px;">智慧农业项目分布图</h2>
            <div id="projectListMap" style="display: grid; gap: 15px; width: 80%; max-width: 600px;
                    transition: all 0.3s ease;">
                ${projects.map(project => `
                    <div style="background: white; padding: 15px; border-radius: 8px;
                                box-shadow: 0 2px 8px rgba(0,0,0,0.1); cursor: pointer;"
                         onclick="viewProject(${project.id})">
                        <h3 style="color: #667eea; margin-bottom: 8px;">${project.name}</h3>
                        <p style="color: #666; font-size: 14px; margin: 3px 0;">
                            <i class="fas fa-map-marker-alt"></i> ${project.address}
                        </p>
                        <p style="color: #666; font-size: 14px; margin: 3px 0;">
                            <i class="fas fa-warehouse"></i> 大棚数量: ${project.greenhouses}个
                        </p>
                    </div>
                `).join('')}
            </div>
            <p style="color: #999; margin-top: 20px; font-size: 12px;">
                提示: 配置百度地图AK密钥后可显示真实地图
            </p>
            
            <!-- 缩放控制按钮 -->
            <div style="position: absolute; right: 20px; top: 50%; transform: translateY(-50%);
                        display: flex; flex-direction: column; gap: 10px;">
                <button onclick="zoomIn()" 
                        style="width: 40px; height: 40px; border: none; border-radius: 5px;
                               background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                               color: white; font-size: 20px; cursor: pointer;
                               box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                               transition: all 0.3s;"
                        onmouseover="this.style.transform='scale(1.1)'"
                        onmouseout="this.style.transform='scale(1)'">
                    <i class="fas fa-plus"></i>
                </button>
                <button onclick="zoomOut()" 
                        style="width: 40px; height: 40px; border: none; border-radius: 5px;
                               background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                               color: white; font-size: 20px; cursor: pointer;
                               box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                               transition: all 0.3s;"
                        onmouseover="this.style.transform='scale(1.1)'"
                        onmouseout="this.style.transform='scale(1)'">
                    <i class="fas fa-minus"></i>
                </button>
                <button onclick="resetZoom()" 
                        style="width: 40px; height: 40px; border: none; border-radius: 5px;
                               background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                               color: white; font-size: 16px; cursor: pointer;
                               box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                               transition: all 0.3s;"
                        onmouseover="this.style.transform='scale(1.1)'"
                        onmouseout="this.style.transform='scale(1)'"
                        title="重置缩放">
                    <i class="fas fa-sync-alt"></i>
                </button>
            </div>
            
            <!-- 缩放级别显示 -->
            <div id="zoomLevel" style="position: absolute; bottom: 20px; right: 20px;
                                       background: rgba(255,255,255,0.9);
                                       padding: 8px 15px; border-radius: 5px;
                                       font-size: 14px; color: #333;
                                       box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                缩放: 100%
            </div>
        </div>
    `;
}

// 放大
function zoomIn() {
    if (currentZoom < 3) {
        currentZoom += 0.2;
        updateZoom();
    }
}

// 缩小
function zoomOut() {
    if (currentZoom > 0.5) {
        currentZoom -= 0.2;
        updateZoom();
    }
}

// 重置缩放
function resetZoom() {
    currentZoom = 1;
    updateZoom();
}

// 更新缩放
function updateZoom() {
    const mapIcon = document.getElementById('mapIcon');
    const projectList = document.getElementById('projectListMap');
    const zoomLevel = document.getElementById('zoomLevel');
    
    if (mapIcon && projectList && zoomLevel) {
        const scale = currentZoom;
        mapIcon.style.transform = `scale(${scale})`;
        projectList.style.transform = `scale(${scale})`;
        
        const percentage = Math.round(currentZoom * 100);
        zoomLevel.textContent = `缩放: ${percentage}%`;
    }
}

// 鼠标滚轮缩放支持
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const mapContainer = document.getElementById('map');
        if (mapContainer) {
            mapContainer.addEventListener('wheel', function(e) {
                e.preventDefault();
                if (e.deltaY < 0) {
                    zoomIn();
                } else {
                    zoomOut();
                }
            });
        }
    }, 100);
});

// 查看项目详情
function viewProject(projectId) {
    window.location.href = `project.html?id=${projectId}`;
}
