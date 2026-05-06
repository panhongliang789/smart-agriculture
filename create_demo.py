content = r'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>虚拟示范大棚 - 智慧农业大数据平台</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Microsoft YaHei', sans-serif; background: #1a1a2e; overflow: hidden; }
        .navbar { background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%); padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.3); }
        .navbar h1 { font-size: 24px; display: flex; align-items: center; gap: 10px; }
        .time { font-size: 14px; color: #aaa; }
        .demo-container { padding: 0; height: calc(100vh - 70px); display: flex; flex-direction: column; gap: 0; }
        .main-layout { display: flex; flex: 1; gap: 0; min-height: 0; }
        
        /* 左侧视频区域 */
        .video-section { flex: 1; background: #000; position: relative; overflow: hidden; border-radius: 0; }
        .video-container { width: 100%; height: 100%; position: relative; }
        .video-placeholder { width: 100%; height: 100%; background: #000; display: flex; align-items: center; justify-content: center; }
        
        /* 动画场景 */
        .demo-scene { width: 100%; height: 100%; background: linear-gradient(180deg, #87CEEB 0%, #B0E0E6 40%, #90EE90 100%); position: relative; overflow: hidden; border-radius: 0; }
        .steel-frame { position: absolute; top: 0; left: 0; right: 0; height: 60px; z-index: 20; }
        .steel-pole { position: absolute; width: 6px; height: 100%; background: linear-gradient(90deg, #9B9B9B, #C0C0C0, #9B9B9B); box-shadow: 2px 0 5px rgba(0,0,0,0.4); }
        .steel-pole:nth-child(1) { left: 8%; } .steel-pole:nth-child(2) { left: 25%; } .steel-pole:nth-child(3) { left: 50%; } .steel-pole:nth-child(4) { left: 75%; } .steel-pole:nth-child(5) { left: 92%; }
        .steel-beam { position: absolute; top: 0; left: 0; right: 0; height: 10px; background: linear-gradient(180deg, #D0D0D0, #A0A0A0); box-shadow: 0 3px 8px rgba(0,0,0,0.4); }
        .camera-system { position: absolute; top: 15px; left: 0; right: 0; height: 80px; z-index: 25; display: flex; justify-content: space-between; align-items: flex-start; padding: 0 12%; }
        .bullet-camera { display: flex; flex-direction: column; align-items: center; }
        .bullet-body { width: 50px; height: 25px; background: linear-gradient(180deg, #4A4A4A, #2A2A2A); border-radius: 4px; position: relative; box-shadow: 0 3px 8px rgba(0,0,0,0.5); }
        .bullet-lens { position: absolute; right: -6px; top: 50%; transform: translateY(-50%); width: 10px; height: 10px; background: radial-gradient(circle at 30% 30%, #606060, #1A1A1A); border-radius: 50%; border: 2px solid #505050; }
        .bullet-label { font-size: 11px; color: white; margin-top: 8px; text-shadow: 0 1px 3px rgba(0,0,0,0.9); font-weight: bold; }
        .dome-camera { display: flex; flex-direction: column; align-items: center; }
        .dome-base { width: 60px; height: 30px; background: linear-gradient(180deg, #E8E8E8, #C8C8C8); border-radius: 30px 30px 0 0; position: relative; box-shadow: 0 3px 10px rgba(0,0,0,0.4); }
        .dome-cover { position: absolute; top: 8px; left: 50%; transform: translateX(-50%); width: 50px; height: 25px; background: radial-gradient(circle at 40% 40%, rgba(100,150,255,0.4), rgba(50,100,200,0.2)); border-radius: 50%; border: 2px solid rgba(150,200,255,0.6); }
        .dome-lens { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); width: 16px; height: 16px; background: radial-gradient(circle at 30% 30%, #303030, #0A0A0A); border-radius: 50%; transition: transform 0.5s ease; }
        .dome-label { font-size: 11px; color: white; margin-top: 8px; text-shadow: 0 1px 3px rgba(0,0,0,0.9); font-weight: bold; }
        .fans-row { position: absolute; top: 100px; left: 0; right: 0; height: 100px; z-index: 15; display: flex; justify-content: space-around; align-items: center; padding: 0 8%; }
        .fan-unit { width: 80px; height: 80px; position: relative; }
        .fan-body { width: 100%; height: 100%; background: radial-gradient(circle at 40% 40%, #E8E8E8, #B8B8B8); border-radius: 50%; border: 4px solid #A0A0A0; box-shadow: 0 5px 15px rgba(0,0,0,0.4); }
        .fan-blade { position: absolute; width: 6px; height: 30px; background: #808080; left: 50%; top: 10px; transform-origin: center bottom; border-radius: 3px; }
        .fan-blade:nth-child(1) { transform: translateX(-50%) rotate(0deg); } .fan-blade:nth-child(2) { transform: translateX(-50%) rotate(60deg); } .fan-blade:nth-child(3) { transform: translateX(-50%) rotate(120deg); } .fan-blade:nth-child(4) { transform: translateX(-50%) rotate(180deg); } .fan-blade:nth-child(5) { transform: translateX(-50%) rotate(240deg); } .fan-blade:nth-child(6) { transform: translateX(-50%) rotate(300deg); }
        .fan-unit.active .fan-rotor { animation: fanSpin 1.5s linear infinite; }
        .fan-rotor { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 70px; height: 70px; }
        @keyframes fanSpin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
        .grow-lights { position: absolute; top: 200px; left: 0; right: 0; height: 150px; z-index: 10; display: flex; justify-content: space-around; padding: 0 6%; }
        .light-unit { width: 100px; position: relative; }
        .light-mount { width: 100%; height: 10px; background: linear-gradient(180deg, #4A4A4A, #2A2A2A); border-radius: 5px; }
        .light-arm { width: 6px; height: 30px; background: #606060; margin: 0 auto; }
        .light-emitter { width: 90px; height: 15px; background: linear-gradient(180deg, #FFD700, #FFA500); border-radius: 8px; margin: 0 auto; box-shadow: 0 0 25px rgba(255,215,0,0.7); }
        .light-unit.active .light-emitter { background: linear-gradient(180deg, #DA70D6, #8A2BE2); }
        .light-beam { position: absolute; top: 55px; left: 50%; transform: translateX(-50%); width: 150px; height: 300px; background: linear-gradient(180deg, rgba(138,43,226,0.6), rgba(138,43,226,0.1), transparent); clip-path: polygon(25% 0%, 75% 0%, 100% 100%, 0% 100%); opacity: 0; transition: opacity 0.5s; }
        .light-unit.active .light-beam { opacity: 1; animation: lightPulse 3s ease-in-out infinite; }
        @keyframes lightPulse { 0%, 100% { opacity: 0.8; } 50% { opacity: 1; } }
        .sprinkler-system { position: absolute; top: 280px; left: 50%; transform: translateX(-50%); z-index: 20; }
        .sprinkler-pipe { width: 350px; height: 10px; background: linear-gradient(180deg, #5A9BD5, #3A6BA5); border-radius: 5px; position: relative; display: flex; justify-content: space-around; align-items: center; box-shadow: 0 3px 10px rgba(0,0,0,0.3); }
        .sprinkler-nozzle { position: relative; width: 20px; height: 20px; background: #5A9BD5; border-radius: 50%; border: 2px solid #4A8BC5; }
        .mist-zone { position: absolute; top: 20px; left: 50%; transform: translateX(-50%); width: 50px; height: 150px; opacity: 0; transition: opacity 0.5s; }
        .mist-zone.active { opacity: 1; }
        .mist-cone { width: 100%; height: 100%; background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.4), rgba(255,255,255,0.1)); clip-path: polygon(50% 0%, 15% 100%, 85% 100%); }
        .planting-area { position: absolute; bottom: 60px; left: 0; right: 0; z-index: 5; display: flex; justify-content: center; }
        .trough { width: 92%; height: 70px; background: linear-gradient(180deg, #A0522D, #6B3410); border-radius: 10px; position: relative; box-shadow: 0 6px 20px rgba(0,0,0,0.4); display: flex; justify-content: space-around; align-items: flex-end; padding: 0 15px 10px; }
        .plant-hole { width: 50px; height: 50px; background: #3A5A5A; border-radius: 50%; position: relative; display: flex; justify-content: center; align-items: flex-end; }
        .seedling { width: 40px; height: 60px; position: relative; }
        .seedling-stem { width: 5px; height: 35px; background: #228B22; margin: 0 auto; border-radius: 2px; }
        .seedling-leaves { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 100%; }
        .leaf { width: 18px; height: 12px; background: #32CD32; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; position: absolute; }
        .leaf.left { left: 0; transform: rotate(-30deg); } .leaf.right { right: 0; transform: rotate(30deg); }
        .ground { position: absolute; bottom: 0; left: 0; right: 0; height: 50px; background: linear-gradient(180deg, #9B7B5A, #6B4B2A); }
        .scene-info { position: absolute; bottom: 70px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.75); color: white; padding: 10px 25px; border-radius: 25px; font-size: 14px; display: flex; gap: 40px; z-index: 30; backdrop-filter: blur(5px); }
        
        /* 右侧控制面板 */
        .control-section { flex: 1; display: flex; flex-direction: column; gap: 10px; min-width: 300px; padding: 10px 10px 10px 0; }
        
        /* 环境参数 */
        .env-params { background: white; border-radius: 8px; padding: 12px; flex: 1; display: flex; flex-direction: column; }
        .env-params h3 { color: #2d8a4e; margin-bottom: 10px; font-size: 14px; display: flex; align-items: center; gap: 6px; }
        .env-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .env-item { background: #F8F9FA; padding: 10px; border-radius: 6px; text-align: center; display: flex; flex-direction: column; justify-content: center; }
        .env-item .label { font-size: 11px; color: #666; margin-bottom: 5px; }
        .env-item .value { font-size: 18px; font-weight: bold; }
        .env-item .value.temp { color: #E74C3C; }
        .env-item .value.humidity { color: #3498DB; }
        .env-item .value.light { color: #F39C12; }
        .env-item .value.co2 { color: #7F8C8D; }
        
        /* 设备控制 */
        .device-control { background: white; border-radius: 8px; padding: 12px; flex: 1; display: flex; flex-direction: column; }
        .device-control h3 { color: #333; margin-bottom: 10px; font-size: 14px; display: flex; align-items: center; gap: 6px; }
        .device-list { display: flex; flex-direction: column; gap: 8px; }
        .device-item { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #F8F9FA; border-radius: 6px; }
        .device-label { font-size: 12px; color: #333; display: flex; align-items: center; gap: 6px; }
        .device-label i { color: #667EEA; font-size: 12px; }
        .switch { position: relative; display: inline-block; width: 40px; height: 20px; }
        .switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #CCC; transition: 0.3s; border-radius: 20px; }
        .slider:before { position: absolute; content: ""; height: 16px; width: 16px; left: 2px; bottom: 2px; background-color: white; transition: 0.3s; border-radius: 50%; }
        input:checked + .slider { background-color: #667EEA; }
        input:checked + .slider:before { transform: translateX(20px); }
        
        /* 云台控制 */
        .ptz-control { background: white; border-radius: 8px; padding: 12px; flex: 1; display: flex; flex-direction: column; }
        .ptz-control h3 { color: #667EEA; margin-bottom: 10px; font-size: 14px; text-align: center; display: flex; align-items: center; justify-content: center; gap: 6px; }
        .ptz-panel { background: #F0F4FF; border-radius: 8px; padding: 20px; display: flex; justify-content: center; align-items: center; flex: 1; }
        .ptz-controls { display: flex; gap: 30px; align-items: center; }
        .ptz-direction { display: grid; grid-template-columns: repeat(3, 40px); grid-template-rows: repeat(3, 40px); gap: 5px; }
        .ptz-btn { width: 40px; height: 40px; border: none; background: #667EEA; color: white; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
        .ptz-btn:hover { background: #4A5FC1; transform: scale(1.1); }
        .ptz-btn:active { transform: scale(0.95); }
        .ptz-btn.empty { background: transparent; pointer-events: none; }
        .ptz-zoom { display: flex; flex-direction: column; gap: 10px; }
        .ptz-zoom .ptz-btn { width: 50px; height: 50px; font-size: 20px; }
        
        /* 底部AI控制 */
        .ai-control { background: white; border-radius: 8px; padding: 10px 15px; margin: 0 10px 10px 0; display: flex; justify-content: space-between; align-items: center; }
        .ai-info { display: flex; flex-direction: column; gap: 3px; }
        .ai-title { font-size: 13px; font-weight: bold; color: #667EEA; display: flex; align-items: center; gap: 6px; }
        .ai-subtitle { font-size: 11px; color: #999; }
        
        .back-btn { background: linear-gradient(135deg, #667EEA, #4A5FC1); color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-size: 13px; transition: all 0.3s; display: flex; align-items: center; gap: 8px; width: fit-content; margin-left: 10px; margin-bottom: 10px; }
        .back-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4); }
    </style>
</head>
<body>
    <nav class="navbar">
        <h1><i class="fas fa-seedling"></i> 智慧农业大数据平台 - 虚拟示范大棚</h1>
        <div class="time" id="currentTime"></div>
    </nav>
    <div class="demo-container">
        <div class="main-layout">
            <!-- 左侧视频区域 -->
            <div class="video-section">
                <div class="video-container">
                    <div class="demo-scene" id="demoScene">
                        <div class="steel-frame"><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-pole"></div><div class="steel-beam"></div></div>
                        <div class="camera-system">
                            <div class="bullet-camera"><div class="bullet-body"><div class="bullet-lens"></div></div><div class="bullet-label">枪型摄像机 01</div></div>
                            <div class="dome-camera" id="domeCamera"><div class="dome-base"><div class="dome-cover"></div><div class="dome-lens" id="domeLens"></div></div><div class="dome-label">球型摄像机</div></div>
                            <div class="bullet-camera"><div class="bullet-body"><div class="bullet-lens"></div></div><div class="bullet-label">枪型摄像机 02</div></div>
                        </div>
                        <div class="fans-row">
                            <div class="fan-unit" id="fan1"><div class="fan-body"></div><div class="fan-rotor"><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div></div></div>
                            <div class="fan-unit" id="fan2"><div class="fan-body"></div><div class="fan-rotor"><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div></div></div>
                            <div class="fan-unit" id="fan3"><div class="fan-body"></div><div class="fan-rotor"><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div><div class="fan-blade"></div></div></div>
                        </div>
                        <div class="grow-lights">
                            <div class="light-unit" id="light1"><div class="light-mount"></div><div class="light-arm"></div><div class="light-emitter"></div><div class="light-beam"></div></div>
                            <div class="light-unit" id="light2"><div class="light-mount"></div><div class="light-arm"></div><div class="light-emitter"></div><div class="light-beam"></div></div>
                            <div class="light-unit" id="light3"><div class="light-mount"></div><div class="light-arm"></div><div class="light-emitter"></div><div class="light-beam"></div></div>
                            <div class="light-unit" id="light4"><div class="light-mount"></div><div class="light-arm"></div><div class="light-emitter"></div><div class="light-beam"></div></div>
                            <div class="light-unit" id="light5"><div class="light-mount"></div><div class="light-arm"></div><div class="light-emitter"></div><div class="light-beam"></div></div>
                        </div>
                        <div class="sprinkler-system" id="sprinklerSystem">
                            <div class="sprinkler-pipe">
                                <div class="sprinkler-nozzle"><div class="mist-zone"><div class="mist-cone"></div></div></div>
                                <div class="sprinkler-nozzle"><div class="mist-zone"><div class="mist-cone"></div></div></div>
                                <div class="sprinkler-nozzle"><div class="mist-zone"><div class="mist-cone"></div></div></div>
                            </div>
                        </div>
                        <div class="planting-area">
                            <div class="trough">
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                                <div class="plant-hole"><div class="seedling"><div class="seedling-stem"></div><div class="seedling-leaves"><div class="leaf left"></div><div class="leaf right"></div></div></div></div>
                            </div>
                        </div>
                        <div class="ground"></div>
                        <div class="scene-info"><span><i class="fas fa-seedling"></i> 水培西红柿种植区</span><span><i class="fas fa-video"></i> 实时监控中</span></div>
                    </div>
                </div>
            </div>
            
            <!-- 右侧控制面板 -->
            <div class="control-section">
                <!-- 环境参数 -->
                <div class="env-params">
                    <h3><i class="fas fa-chart-line"></i> 环境参数</h3>
                    <div class="env-grid">
                        <div class="env-item">
                            <div class="label">温度</div>
                            <div class="value temp" id="tempValue">26.6°C</div>
                        </div>
                        <div class="env-item">
                            <div class="label">湿度</div>
                            <div class="value humidity" id="humidityValue">55%</div>
                        </div>
                        <div class="env-item">
                            <div class="label">光照</div>
                            <div class="value light" id="lightValue">9385 Lux</div>
                        </div>
                        <div class="env-item">
                            <div class="label">CO₂</div>
                            <div class="value co2" id="co2Value">524 ppm</div>
                        </div>
                    </div>
                </div>
                
                <!-- 本地控制 -->
                <div class="device-control">
                    <h3><i class="fas fa-toggle-on"></i> 本地控制</h3>
                    <div class="device-list">
                        <div class="device-item">
                            <span class="device-label"><i class="fas fa-wind"></i> 放风机</span>
                            <label class="switch"><input type="checkbox" onchange="toggleDevice('ventFan', this.checked)"><span class="slider"></span></label>
                        </div>
                        <div class="device-item">
                            <span class="device-label"><i class="fas fa-lightbulb"></i> 补光灯</span>
                            <label class="switch"><input type="checkbox" checked onchange="toggleDevice('growLight', this.checked)"><span class="slider"></span></label>
                        </div>
                        <div class="device-item">
                            <span class="device-label"><i class="fas fa-fan"></i> 循环风机</span>
                            <label class="switch"><input type="checkbox" checked onchange="toggleDevice('fan', this.checked)"><span class="slider"></span></label>
                        </div>
                        <div class="device-item">
                            <span class="device-label"><i class="fas fa-shower"></i> 喷灌系统</span>
                            <label class="switch"><input type="checkbox" checked onchange="toggleDevice('sprinkler', this.checked)"><span class="slider"></span></label>
                        </div>
                    </div>
                </div>
                
                <!-- 球型摄像头云台控制 -->
                <div class="ptz-control">
                    <h3><i class="fas fa-video"></i> 球型摄像头云台控制</h3>
                    <div class="ptz-panel">
                        <div class="ptz-controls">
                            <div class="ptz-direction">
                                <div class="ptz-btn empty"></div>
                                <button class="ptz-btn" onclick="moveDome('up')"><i class="fas fa-chevron-up"></i></button>
                                <div class="ptz-btn empty"></div>
                                <button class="ptz-btn" onclick="moveDome('left')"><i class="fas fa-chevron-left"></i></button>
                                <div class="ptz-btn empty"></div>
                                <button class="ptz-btn" onclick="moveDome('right')"><i class="fas fa-chevron-right"></i></button>
                                <div class="ptz-btn empty"></div>
                                <button class="ptz-btn" onclick="moveDome('down')"><i class="fas fa-chevron-down"></i></button>
                                <div class="ptz-btn empty"></div>
                            </div>
                            <div class="ptz-zoom">
                                <button class="ptz-btn" onclick="zoomIn()"><i class="fas fa-plus"></i></button>
                                <button class="ptz-btn" onclick="zoomOut()"><i class="fas fa-minus"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- 底部AI控制 -->
        <div class="ai-control">
            <div class="ai-info">
                <div class="ai-title"><i class="fas fa-robot"></i> 智能策略AI</div>
                <div class="ai-subtitle"><i class="fas fa-lightbulb"></i> 开启后，AI将自动控制设备</div>
            </div>
            <label class="switch"><input type="checkbox" id="aiToggle"><span class="slider"></span></label>
        </div>
        
        <button class="back-btn" onclick="goBack()"><i class="fas fa-arrow-left"></i> 返回项目列表</button>
    </div>
    <script>
        function initClock() { function updateTime() { const now = new Date(); document.getElementById('currentTime').textContent = now.toLocaleString('zh-CN', { year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit' }); } updateTime(); setInterval(updateTime, 1000); }
        let domeRotationX = 0, domeRotationY = 0;
        function moveDome(dir) { const lens = document.getElementById('domeLens'); if(!lens) return; switch(dir) { case 'up': domeRotationX -= 30; break; case 'down': domeRotationX += 30; break; case 'left': domeRotationY -= 30; break; case 'right': domeRotationY += 30; break; } lens.style.transform = 'translateX(-50%) rotateX('+domeRotationX+'deg) rotateY('+domeRotationY+'deg)'; }
        function zoomIn() { console.log('放大'); }
        function zoomOut() { console.log('缩小'); }
        function toggleDevice(name, state) { if(name === 'growLight') { document.querySelectorAll('.light-unit').forEach(u => u.classList.toggle('active', state)); } else if(name === 'fan') { document.querySelectorAll('.fan-unit').forEach(f => f.classList.toggle('active', state)); } else if(name === 'sprinkler') { document.querySelectorAll('.mist-zone').forEach(z => z.classList.toggle('active', state)); } }
        function goBack() { window.location.href = 'project.html?id=1'; }
        document.addEventListener('DOMContentLoaded', function() { initClock(); setTimeout(() => { document.querySelectorAll('.device-control input[type="checkbox"]').forEach(cb => { cb.checked = true; cb.dispatchEvent(new Event('change')); }); }, 500); });
    </script>
</body>
</html>'''

with open('g:/aliyun002/smart-agriculture/demo-greenhouse.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("File created successfully!")
