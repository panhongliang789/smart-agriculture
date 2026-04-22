# 读取文件
with open('greenhouse.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# 找到正确的结束位置（在第一个</div></div>之后）
end_html_idx = -1
for i, line in enumerate(lines):
    if '<button class="back-btn"' in line and '</div></div><script' in line:
        end_html_idx = i
        break

if end_html_idx != -1:
    # 提取HTML部分（到button行）
    html_part = ''.join(lines[:end_html_idx+1])
    # 清理button行，只保留到</div></div>
    html_part = html_part.rsplit('<script', 1)[0] + '\n'
    
    # 添加正确的JavaScript
    js_part = '''<script src="js/greenhouse.js"></script>
<script>
let aiModeEnabled = false;

function toggleAIMode(enabled) {
    aiModeEnabled = enabled;
    const aiStatusText = document.getElementById('aiStatusText');
    const aiRecommendations = document.getElementById('aiRecommendations');
    if (enabled) {
        aiStatusText.innerHTML = '✅ AI智能控制已开启<br>正在监控环境参数并自动调节设备...';
        aiStatusText.style.color = '#28a745';
        aiRecommendations.style.display = 'block';
        updateAIRecommendations();
        setInterval(updateAIRecommendations, 10000);
    } else {
        aiStatusText.innerHTML = '💡 开启后，AI将根据环境参数自动控制设备';
        aiStatusText.style.color = '#6c757d';
        aiRecommendations.style.display = 'none';
    }
}

function updateAIRecommendations() {
    const temp = parseFloat(document.getElementById('envTemp').innerText) || 25;
    const humidity = parseFloat(document.getElementById('envHumidity').innerText) || 60;
    const light = parseFloat(document.getElementById('envLight').innerText) || 5000;
    const co2 = parseFloat(document.getElementById('envCO2').innerText) || 400;
    const adviceList = document.getElementById('aiAdviceList');
    let recommendations = [];
    if (temp > 30) recommendations.push('🌡️ 温度偏高，建议开启放风机降温');
    else if (temp < 18) recommendations.push('🌡️ 温度偏低，建议关闭放风机保温');
    if (humidity < 50) recommendations.push('💧 湿度偏低，建议开启喷灌系统增湿');
    else if (humidity > 80) recommendations.push('💧 湿度偏高，建议关闭喷灌系统');
    if (light < 3000) recommendations.push('☀️ 光照不足，建议开启补光灯');
    if (co2 < 350) recommendations.push('🌿 CO₂浓度偏低，建议通风换气');
    if (recommendations.length === 0) recommendations.push('✅ 环境参数良好，无需调整');
    adviceList.innerHTML = recommendations.join('<br>');
}

function updateEnvData() {
    const envData = {
        temp: (20 + Math.random() * 15).toFixed(1),
        humidity: (50 + Math.random() * 30).toFixed(0),
        light: Math.floor(2000 + Math.random() * 8000),
        co2: Math.floor(350 + Math.random() * 200)
    };
    document.getElementById('envTemp').innerText = envData.temp + '°C';
    document.getElementById('envHumidity').innerText = envData.humidity + '%';
    document.getElementById('envLight').innerText = envData.light + ' Lux';
    document.getElementById('envCO2').innerText = envData.co2 + ' ppm';
    if (aiModeEnabled) updateAIRecommendations();
}

window.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = parseInt(urlParams.get('projectId')) || 1;
    const greenhouse = urlParams.get('greenhouse') || '01';
    if (projectId === 1 && greenhouse === '01') {
        document.getElementById('cameraPlaceholder').style.display = 'none';
        document.getElementById('animationScene').style.display = 'block';
    }
    updateEnvData();
    setInterval(updateEnvData, 5000);
});

function toggleDevice(deviceName, state) {
    switch(deviceName) {
        case 'ventFan':
            const roofCover = document.getElementById('roofCover');
            if (roofCover) {
                if (state) {
                    roofCover.style.transform = 'translateY(-50px)';
                    roofCover.style.opacity = '0.4';
                } else {
                    roofCover.style.transform = 'translateY(0)';
                    roofCover.style.opacity = '1';
                }
            }
            break;
        case 'growLight':
            const growLights = document.querySelectorAll('.grow-light-unit');
            growLights.forEach(light => {
                if (state) { light.classList.add('active'); } 
                else { light.classList.remove('active'); }
            });
            break;
        case 'fan':
            const fans = document.querySelectorAll('.circulation-fan');
            const plants = document.querySelectorAll('.plant');
            fans.forEach(fan => {
                if (state) { fan.classList.add('active'); } 
                else { fan.classList.remove('active'); }
            });
            plants.forEach(plant => {
                if (state) { plant.classList.add('wind-active'); } 
                else { plant.classList.remove('wind-active'); }
            });
            break;
        case 'sprinkler':
            const sprinklerSystem = document.getElementById('sprinklerSystem');
            const mistAreas = document.querySelectorAll('.mist-area');
            if (sprinklerSystem) {
                if (state) { sprinklerSystem.classList.add('moving'); } 
                else { sprinklerSystem.classList.remove('moving'); }
            }
            mistAreas.forEach(area => {
                if (state) { area.classList.add('active'); } 
                else { area.classList.remove('active'); }
            });
            break;
    }
}
</script>
</body>
</html>
'''
    
    # 写入新文件
    with open('greenhouse.html', 'w', encoding='utf-8') as f:
        f.write(html_part + js_part)
    
    print('✅ 文件已完全修复！')
else:
    print('❌ 未找到正确位置')
