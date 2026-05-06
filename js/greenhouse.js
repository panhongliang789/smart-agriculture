// 智慧农业大数据平台 - 大棚监控页逻辑

let currentGreenhouse = '01';
let deviceStates = {
    ventFan: false,
    growLight: false,
    fan: false,
    sprinkler: false
};
let currentControlMode = 'local'; // 'local' 或 'ai'

// 项目数据
const projects = [
    { id: 1, name: "北京顺义智慧农业示范园" },
    { id: 2, name: "通州现代农业科技园" },
    { id: 3, name: "大兴生态种植基地" },
    { id: 4, name: "昌平有机农场" },
    { id: 5, name: "房山绿色蔬菜基地" }
];

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initClock();
    loadGreenhouseInfo();
    startEnvDataUpdate();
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

// 加载大棚信息
function loadGreenhouseInfo() {
    const urlParams = new URLSearchParams(window.location.search);
    // 支持UUID格式的项目ID
    const projectId = urlParams.get('projectId') || urlParams.get('id');
    // 支持greenhouseId和greenhouse两种参数名
    const greenhouse = urlParams.get('greenhouse') || urlParams.get('greenhouseId') || '01';
    
    console.log('加载大棚信息:', { projectId, greenhouse });

    currentGreenhouse = greenhouse;
    
    // 如果是UUID格式，从数据库加载项目信息
    if (projectId && typeof db !== 'undefined' && db.isAvailable()) {
        db.getProjectById(projectId).then(data => {
            if (data) {
                const projectName = data.name || '未知项目';
                document.getElementById('greenhouseTitle').textContent = `${projectName} - 大棚 ${greenhouse}`;
            } else {
                document.getElementById('greenhouseTitle').textContent = `大棚 ${greenhouse}`;
            }
        });
    } else {
        // 使用默认项目数据
        const project = projects.find(p => p.id === parseInt(projectId)) || projects[0];
        document.getElementById('greenhouseTitle').textContent = `${project.name} - 大棚 ${greenhouse}`;
    }

    // 立即更新一次环境数据
    updateEnvData();
}

// 启动环境数据更新
function startEnvDataUpdate() {
    updateEnvData();
    // 每3秒更新一次
    setInterval(updateEnvData, 3000);
}

// 更新环境数据
function updateEnvData() {
    // 使用大棚编号作为种子，确保每个大棚的数据相对稳定
    const seed = parseInt(currentGreenhouse);

    // 空气温度: 20-30°C
    const airTemp = (22 + Math.random() * 8).toFixed(1);
    // 空气湿度: 50-80%
    const airHumidity = Math.floor(55 + Math.random() * 25);
    // 光照强度: 5000-50000 Lux
    const lightIntensity = Math.floor(8000 + Math.random() * 42000);
    // CO2浓度: 300-800 ppm
    const co2Level = Math.floor(350 + Math.random() * 450);
    // 土壤温度: 15-25°C
    const soilTemp = (18 + Math.random() * 7).toFixed(1);
    // 土壤湿度: 40-70%
    const soilMoisture = Math.floor(45 + Math.random() * 25);

    document.getElementById('airTemp').textContent = airTemp;
    document.getElementById('airHumidity').textContent = airHumidity;
    document.getElementById('lightIntensity').textContent = lightIntensity;
    document.getElementById('co2Level').textContent = co2Level;
    document.getElementById('soilTemp').textContent = soilTemp;
    document.getElementById('soilMoisture').textContent = soilMoisture;
}

// 切换摄像头
function switchCamera(cameraName, cameraId) {
    document.getElementById('currentCamera').textContent = cameraName;

    // 更新按钮状态
    const buttons = document.querySelectorAll('.camera-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.closest('.camera-btn').classList.add('active');

    // 模拟摄像头切换效果
    const cameraDisplay = document.querySelector('.camera-display');
    cameraDisplay.style.opacity = '0.5';
    setTimeout(() => {
        cameraDisplay.style.opacity = '1';
    }, 300);
}

// 云台控制
function ptzControl(direction) {
    const actions = {
        'up': '向上转动',
        'down': '向下转动',
        'left': '向左转动',
        'right': '向右转动',
        'reset': '复位',
        'zoom-in': '放大',
        'zoom-out': '缩小'
    };

    console.log(`云台控制: ${actions[direction]}`);

    // 显示提示
    showNotification(`云台${actions[direction]}`);

    // 实际项目中，这里应该调用后端API控制云台
    // sendPTZCommand(direction);
}

// 切换控制模式
function switchControlMode(mode) {
    currentControlMode = mode;

    // 更新标签状态
    const tabs = document.querySelectorAll('.mode-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.closest('.mode-tab').classList.add('active');

    // 显示/隐藏AI策略面板
    const aiPanel = document.getElementById('aiStrategyPanel');
    if (mode === 'ai') {
        aiPanel.style.display = 'block';
        // 禁用手动控制
        disableManualControl(true);
        showNotification('已切换到智能策略(AI)模式');
        // 启动AI策略更新
        startAIStrategyUpdate();
    } else {
        aiPanel.style.display = 'none';
        // 启用手动控制
        disableManualControl(false);
        showNotification('已切换到本地控制模式');
    }
}

// 禁用/启用手动控制
function disableManualControl(disable) {
    const switches = document.querySelectorAll('.control-item input[type="checkbox"]');
    switches.forEach(sw => {
        sw.disabled = disable;
        if (disable) {
            sw.parentElement.style.opacity = '0.5';
            sw.parentElement.style.cursor = 'not-allowed';
        } else {
            sw.parentElement.style.opacity = '1';
            sw.parentElement.style.cursor = 'pointer';
        }
    });
}

// AI策略更新
function startAIStrategyUpdate() {
    function updateAIStrategy() {
        if (currentControlMode !== 'ai') return;

        // 模拟AI策略调整
        const tempStatuses = ['温度适宜，无需调整', '温度偏高，开启通风', '温度偏低，关闭通风'];
        const humidityStatuses = ['湿度适宜', '湿度偏低，启动喷灌', '湿度偏高，加强通风'];
        const lightStatuses = ['光照充足', '光照不足，开启补光灯', '光照过强，关闭部分补光灯'];

        document.getElementById('aiTempStatus').textContent = tempStatuses[Math.floor(Math.random() * tempStatuses.length)];
        document.getElementById('aiHumidityStatus').textContent = humidityStatuses[Math.floor(Math.random() * humidityStatuses.length)];
        document.getElementById('aiLightStatus').textContent = lightStatuses[Math.floor(Math.random() * lightStatuses.length)];

        // 更新下次调整时间
        const nextAdjust = Math.floor(Math.random() * 10) + 1;
        document.getElementById('aiNextAdjust').textContent = `${nextAdjust}分钟后`;
    }

    updateAIStrategy();
    setInterval(updateAIStrategy, 30000); // 每30秒更新一次
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;

    document.body.appendChild(notification);

    // 3秒后自动消失
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 切换设备开关
function toggleDevice(deviceName, state) {
    deviceStates[deviceName] = state;

    const deviceNames = {
        ventFan: '放风机',
        growLight: '补光灯',
        fan: '风机',
        sprinkler: '喷水设备'
    };

    const status = state ? '已开启' : '已关闭';
    console.log(`${deviceNames[deviceName]} ${status}`);

    // 可以在这里添加API调用，将设备状态发送到服务器
    // sendDeviceStatus(deviceName, state);
}

// 返回项目列表
function goBack() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('projectId') || 1;
    window.location.href = `project.html?id=${projectId}`;
}

// 发送设备状态到服务器（示例函数）
function sendDeviceStatus(device, status) {
    // 实际项目中，这里应该调用后端API
    console.log(`发送设备状态: ${device} = ${status}`);

    // 示例：
    // fetch('/api/device/control', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //         greenhouse: currentGreenhouse,
    //         device: device,
    //         status: status
    //     })
    // });
}
