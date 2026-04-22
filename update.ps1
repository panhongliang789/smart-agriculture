$content = @'
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>大棚监控 - 智慧农业大数据平台</title>
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<style>
.greenhouse-animation-scene{width:100%;height:100%;position:relative;background:linear-gradient(180deg,#e8f0f8 0%,#ffffff 30%,#f8f8f8 30%);overflow:hidden;border-radius:10px}
.steel-structure{position:absolute;top:0;left:0;right:0;bottom:0;z-index:1}
.steel-pole{position:absolute;width:8px;height:100%;background:linear-gradient(90deg,#aaa,#ccc,#aaa)}
.steel-pole:nth-child(1){left:10%}.steel-pole:nth-child(2){left:30%}.steel-pole:nth-child(3){left:50%}.steel-pole:nth-child(4){left:70%}.steel-pole:nth-child(5){left:90%}
.steel-beam-top{position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(180deg,#aaa,#ccc,#aaa)}
.grow-light-system{position:absolute;top:35px;left:0;right:0;height:80px;z-index:10;display:flex;justify-content:space-around;padding:0 8%}
.grow-light-unit{position:relative;display:flex;flex-direction:column;align-items:center;opacity:0.4;transition:all 0.4s ease}
.grow-light-unit.active{opacity:1}
.light-mount{width:4px;height:25px;background:linear-gradient(90deg,#888,#bbb,#888);border-radius:2px}
.light-pipe{width:70px;height:6px;background:linear-gradient(180deg,#333,#1a1a1a,#333);border-radius:3px;position:relative}
.light-pipe::before{content:'';position:absolute;top:0;left:50%;transform:translateX(-50%);width:10px;height:5px;background:linear-gradient(180deg,#4488ff,#2266dd);border-radius:2px}
.light-emitter{width:55px;height:14px;background:linear-gradient(180deg,#e0e0e0,#c0c0c0);border-radius:0 0 28px 28px;margin-top:-2px;box-shadow:0 3px 8px rgba(0,0,0,0.2)}
.grow-light-unit.active .light-emitter{background:linear-gradient(180deg,rgba(180,60,220,1),rgba(160,50,200,0.9));box-shadow:0 4px 25px rgba(160,50,200,0.8),0 0 40px rgba(140,40,180,0.5)}
.light-glow{position:absolute;top:35px;left:50%;transform:translateX(-50%);width:75px;height:250px;background:linear-gradient(180deg,rgba(160,50,200,0.3) 0%,rgba(140,40,180,0.15) 30%,rgba(120,30,160,0.05) 60%,transparent 100%);clip-path:polygon(25% 0%,75% 0%,100% 100%,0% 100%);opacity:0;transition:opacity 0.4s ease}
.grow-light-unit.active .light-glow{opacity:1}
.sprinkler-system{position:absolute;top:120px;left:50%;transform:translateX(-50%);z-index:15;transition:left 3s ease-in-out}
.sprinkler-system.moving{animation:sprinklerMove 6s ease-in-out infinite}
@keyframes sprinklerMove{0%,100%{left:15%}50%{left:75%}}
.sprinkler-pipe-main{width:180px;height:8px;background:linear-gradient(180deg,#2a2a2a,#1a1a1a,#2a2a2a);border-radius:4px;position:relative;box-shadow:0 2px 6px rgba(0,0,0,0.3)}
.sprinkler-nozzle{position:absolute;top:8px;left:50%;transform:translateX(-50%);width:12px;height:10px;background:linear-gradient(180deg,#d4a574,#c49363);border-radius:2px 2px 4px 4px}
.sprinkler-nozzle::before{content:'';position:absolute;top:-4px;left:50%;transform:translateX(-50%);width:8px;height:5px;background:linear-gradient(180deg,#2266dd,#1155cc);border-radius:2px}
.mist-area{position:absolute;top:18px;left:50%;transform:translateX(-50%);width:60px;height:80px;opacity:0;transition:opacity 0.3s ease}
.mist-area.active{opacity:1}
.mist-cone{position:absolute;top:0;left:50%;transform:translateX(-50%);width:50px;height:70px;background:linear-gradient(180deg,rgba(255,255,255,0.7) 0%,rgba(200,230,250,0.4) 50%,transparent 100%);clip-path:polygon(30% 0%,70% 0%,100% 100%,0% 100%)}
.mist-dot{position:absolute;width:3px;height:3px;background:radial-gradient(circle,rgba(255,255,255,0.9),rgba(200,230,250,0.6));border-radius:50%;animation:mistFloat 1.6s ease-out infinite}
.mist-dot:nth-child(2){left:10%;animation-delay:0s}.mist-dot:nth-child(3){left:30%;animation-delay:0.12s}.mist-dot:nth-child(4){left:50%;animation-delay:0.24s}.mist-dot:nth-child(5){left:70%;animation-delay:0.36s}.mist-dot:nth-child(6){left:90%;animation-delay:0.48s}.mist-dot:nth-child(7){left:20%;animation-delay:0.6s}.mist-dot:nth-child(8){left:40%;animation-delay:0.72s}.mist-dot:nth-child(9){left:60%;animation-delay:0.84s}.mist-dot:nth-child(10){left:80%;animation-delay:0.96s}
@keyframes mistFloat{0%{transform:translateY(0) scale(1);opacity:0.9}50%{opacity:0.5}100%{transform:translateY(80px) scale(2);opacity:0}}
.circulation-fans{position:absolute;top:80px;right:0;width:280px;z-index:15;display:flex;flex-direction:column;gap:30px;padding:0 20px}
.circulation-fan{position:relative}
.fan-body{width:70px;height:70px;background:radial-gradient(circle at 35% 35%,#e8e8e8,#b8b8b8,#989898);border-radius:50%;border:4px solid #888;position:relative;box-shadow:0 4px 12px rgba(0,0,0,0.3)}
.fan-body::before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:18px;height:18px;background:radial-gradient(circle at 35% 35%,#ccc,#888);border-radius:50%;border:2px solid #777;z-index:10}
.fan-spin{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:50px;height:50px}
.fan-leaf{position:absolute;width:16px;height:24px;background:linear-gradient(135deg,#d0d0d0,#a0a0a0,#c0c0c0);border-radius:3px 50% 50% 3px;top:50%;left:50%;transform-origin:left center}
.fan-leaf:nth-child(1){transform:translateY(-50%) rotate(0deg) translateX(5px)}.fan-leaf:nth-child(2){transform:translateY(-50%) rotate(60deg) translateX(5px)}.fan-leaf:nth-child(3){transform:translateY(-50%) rotate(120deg) translateX(5px)}.fan-leaf:nth-child(4){transform:translateY(-50%) rotate(180deg) translateX(5px)}.fan-leaf:nth-child(5){transform:translateY(-50%) rotate(240deg) translateX(5px)}.fan-leaf:nth-child(6){transform:translateY(-50%) rotate(300deg) translateX(5px)}
.circulation-fan.active .fan-spin{animation:spinFan 0.4s linear infinite}
@keyframes spinFan{from{transform:translate(-50%,-50%) rotate(0deg)}to{transform:translate(-50%,-50%) rotate(360deg)}}
.hydroponic-system{position:absolute;top:280px;left:0;right:0;bottom:40px;z-index:5}
.plant-trough{display:flex;justify-content:center;padding:0 5%;margin-bottom:15px}
.trough{width:90%;height:20px;background:linear-gradient(180deg,#ffffff,#f5f5f5,#e5e5e5);border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,0.1),inset 0 1px 0 rgba(255,255,255,0.8);border:1px solid #d5d5d5;position:relative;display:flex;justify-content:space-around;align-items:center}
.hole{width:14px;height:14px;background:radial-gradient(circle at 35% 35%,#2a2a2a,#0a0a0a);border-radius:50%;position:relative}
.plant{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);width:26px;height:30px}
.plant-stem{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:2px;height:10px;background:linear-gradient(180deg,#8be8a5,#3dd87a);border-radius:1px}
.plant-leaves{position:absolute;top:0;left:0;right:0;height:20px}
.leaf{position:absolute;width:12px;height:10px;background:linear-gradient(135deg,#8be8a5,#3dd87a);border-radius:50% 50% 50% 0;box-shadow:0 1px 2px rgba(0,0,0,0.15)}
.leaf:nth-child(1){left:2px;top:2px;transform:rotate(-50deg)}.leaf:nth-child(2){right:2px;top:3px;transform:rotate(45deg) scaleX(-1)}
.plant{animation:swayPlant 4s ease-in-out infinite}
.plant.wind-active{animation:strongWind 0.7s ease-in-out infinite}
@keyframes swayPlant{0%,100%{transform:translateX(-50%) rotate(-2deg)}50%{transform:translateX(-50%) rotate(2deg)}}
@keyframes strongWind{0%,100%{transform:translateX(-50%) rotate(-8deg)}50%{transform:translateX(-50%) rotate(8deg)}}
.surveillance-camera{position:absolute;top:25px;right:30px;z-index:25}
.camera-body{width:30px;height:16px;background:linear-gradient(180deg,#505050,#303030);border-radius:3px;position:relative;box-shadow:0 2px 6px rgba(0,0,0,0.4)}
.camera-lens{position:absolute;right:-6px;top:50%;transform:translateY(-50%);width:9px;height:9px;background:radial-gradient(circle at 30% 30%,#606060,#202020);border-radius:50%;border:2px solid #404040}
.camera-light{position:absolute;top:-3px;right:3px;width:4px;height:4px;background:#ff0000;border-radius:50%;animation:blink 2s ease-in-out infinite;box-shadow:0 0 8px #ff0000}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
.ground-cover{position:absolute;bottom:0;left:0;right:0;height:30px;background:linear-gradient(180deg,#1a1a1a,#0d0d0d);z-index:1}
.info-label{position:absolute;bottom:8px;left:8px;right:8px;display:flex;justify-content:space-between;background:rgba(0,0,0,0.7);padding:7px 12px;border-radius:18px;font-size:11px;color:white;z-index:30}
</style>
</head>
<body>
<nav class="navbar"><h1><i class="fas fa-seedling"></i> 智慧农业大数据平台</h1><div class="time" id="currentTime"></div></nav>
<div class="monitor-container">
<div class="camera-section">
<h3><i class="fas fa-video"></i> <span id="greenhouseTitle">大棚监控</span></h3>
<div class="camera-display" id="cameraDisplay">
<div class="camera-placeholder" id="cameraPlaceholder"><i class="fas fa-video-slash"></i><p>实时监控画面</p><p style="font-size:14px;margin-top:10px;opacity:0.7"><span id="currentCamera">枪型摄像机 01</span></p></div>
<div class="greenhouse-animation-scene" id="animationScene" style="display:none">
<div class="steel-structure"><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-beam-top"></div></div>
<div class="surveillance-camera"><div class="camera-body"></div><div class="camera-lens"></div><div class="camera-light"></div></div>
<div class="grow-light-system">
<div class="grow-light-unit" id="light1"><div class="light-mount"></div><div class="light-pipe"></div><div class="light-emitter"></div><div class="light-glow"></div></div>
<div class="grow-light-unit" id="light2"><div class="light-mount"></div><div class="light-pipe"></div><div class="light-emitter"></div><div class="light-glow"></div></div>
<div class="grow-light-unit" id="light3"><div class="light-mount"></div><div class="light-pipe"></div><div class="light-emitter"></div><div class="light-glow"></div></div>
<div class="grow-light-unit" id="light4"><div class="light-mount"></div><div class="light-pipe"></div><div class="light-emitter"></div><div class="light-glow"></div></div>
<div class="grow-light-unit" id="light5"><div class="light-mount"></div><div class="light-pipe"></div><div class="light-emitter"></div><div class="light-glow"></div></div>
</div>
<div class="sprinkler-system" id="sprinklerSystem">
<div class="sprinkler-pipe-main">
<div class="sprinkler-nozzle">
<div class="mist-area" id="mist1">
<div class="mist-cone"></div>
<div class="mist-dot"></div><div class="mist-dot"></div><div class="mist-dot"></div><div class="mist-dot"></div><div class="mist-dot"></div>
<div class="mist-dot"></div><div class="mist-dot"></div><div class="mist-dot"></div><div class="mist-dot"></div><div class="mist-dot"></div>
</div>
</div>
</div>
</div>
<div class="circulation-fans">
<div class="circulation-fan" id="fan1"><div class="fan-body"></div><div class="fan-spin"><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div></div></div>
<div class="circulation-fan" id="fan2"><div class="fan-body"></div><div class="fan-spin"><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div></div></div>
<div class="circulation-fan" id="fan3"><div class="fan-body"></div><div class="fan-spin"><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div><div class="fan-leaf"></div></div></div>
</div>
<div class="hydroponic-system">
<div class="plant-trough"><div class="trough"><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div></div></div>
<div class="plant-trough"><div class="trough"><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div></div></div>
<div class="plant-trough"><div class="trough"><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div></div></div>
<div class="plant-trough"><div class="trough"><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div><div class="hole"><div class="plant"><div class="plant-stem"></div><div class="plant-leaves"><div class="leaf"></div><div class="leaf"></div></div></div></div></div></div>
</div>
<div class="ground-cover"></div>
<div class="info-label"><span>🌱 水培西红柿种植区</span><span>📹 实时监控中</span></div>
</div>
</div>
</div>
<div class="control-panel">
<h3><i class="fas fa-sliders-h"></i> 设备控制</h3>
<div class="control-grid">
<div class="control-item"><span class="control-label"><i class="fas fa-wind"></i> 放风机</span><label class="switch"><input type="checkbox" id="ventFanSwitch" onchange="toggleDevice('ventFan', this.checked)"><span class="slider"></span></label></div>
<div class="control-item"><span class="control-label"><i class="fas fa-lightbulb"></i> 补光灯</span><label class="switch"><input type="checkbox" id="growLightSwitch" onchange="toggleDevice('growLight', this.checked)"><span class="slider"></span></label></div>
<div class="control-item"><span class="control-label"><i class="fas fa-fan"></i> 循环风机</span><label class="switch"><input type="checkbox" id="fanSwitch" onchange="toggleDevice('fan', this.checked)"><span class="slider"></span></label></div>
<div class="control-item"><span class="control-label"><i class="fas fa-shower"></i> 喷灌系统</span><label class="switch"><input type="checkbox" id="sprinklerSwitch" onchange="toggleDevice('sprinkler', this.checked)"><span class="slider"></span></label></div>
</div>
<button class="back-btn" onclick="goBack()" style="width: 100%;"><i class="fas fa-arrow-left"></i> 返回项目列表</button>
</div>
</div>
<script src="js/greenhouse.js"></script>
<script>
window.addEventListener('DOMContentLoaded', function() {
const urlParams = new URLSearchParams(window.location.search);
const projectId = parseInt(urlParams.get('projectId')) || 1;
const greenhouse = urlParams.get('greenhouse') || '01';
if (projectId === 1 && greenhouse === '01') {
document.getElementById('cameraPlaceholder').style.display = 'none';
document.getElementById('animationScene').style.display = 'block';
}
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
if (state) {
light.classList.add('active');
} else {
light.classList.remove('active');
}
});
break;
case 'fan':
const fans = document.querySelectorAll('.circulation-fan');
const plants = document.querySelectorAll('.plant');
fans.forEach(fan => {
if (state) {
fan.classList.add('active');
} else {
fan.classList.remove('active');
}
});
plants.forEach(plant => {
if (state) {
plant.classList.add('wind-active');
} else {
plant.classList.remove('wind-active');
}
});
break;
case 'sprinkler':
const sprinklerSystem = document.getElementById('sprinklerSystem');
const mistAreas = document.querySelectorAll('.mist-area');
if (sprinklerSystem) {
if (state) {
sprinklerSystem.classList.add('moving');
} else {
sprinklerSystem.classList.remove('moving');
}
}
mistAreas.forEach(area => {
if (state) {
area.classList.add('active');
} else {
area.classList.remove('active');
}
});
break;
}
}
</script>
</body>
</html>
'@
$content | Out-File "greenhouse.html" -Encoding UTF8
Write-Host "文件已更新！" -ForegroundColor Green
