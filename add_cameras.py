# -*- coding: utf-8 -*-
import re

# 读取文件
with open('greenhouse.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. 添加摄像头CSS样式
camera_css = '''
.multi-camera-system{position:absolute;top:0;left:0;right:0;height:60px;z-index:20;display:flex;justify-content:space-between;align-items:center;padding:0 20px;background:rgba(0,0,0,0.3)}
.bullet-camera{display:flex;flex-direction:column;align-items:center}
.bullet-body{width:40px;height:20px;background:linear-gradient(180deg,#505050,#303030);border-radius:3px;position:relative;box-shadow:0 2px 6px rgba(0,0,0,0.4)}
.bullet-lens{position:absolute;right:-5px;top:50%;transform:translateY(-50%);width:8px;height:8px;background:radial-gradient(circle at 30% 30%,#606060,#202020);border-radius:50%;border:2px solid #404040}
.bullet-label{font-size:10px;color:white;margin-top:5px;text-shadow:0 1px 2px rgba(0,0,0,0.8)}
.dome-camera{position:relative}
.dome-base{width:50px;height:25px;background:linear-gradient(180deg,#e0e0e0,#c0c0c0);border-radius:25px 25px 0 0;position:relative;box-shadow:0 2px 8px rgba(0,0,0,0.3)}
.dome-cover{position:absolute;top:5px;left:50%;transform:translateX(-50%);width:40px;height:20px;background:radial-gradient(circle at 40% 40%,rgba(100,150,255,0.3),rgba(50,100,200,0.1));border-radius:50%;border:2px solid rgba(150,200,255,0.5)}
.dome-lens{position:absolute;top:8px;left:50%;transform:translateX(-50%);width:12px;height:12px;background:radial-gradient(circle at 30% 30%,#404040,#101010);border-radius:50%;animation:domeRotate 8s linear infinite}
@keyframes domeRotate{from{transform:translateX(-50%) rotate(0deg)}to{transform:translateX(-50%) rotate(360deg)}}
.ptz-control{position:absolute;bottom:50px;left:50%;transform:translateX(-50%);z-index:25;background:rgba(0,0,0,0.7);padding:15px;border-radius:10px;display:flex;gap:20px;align-items:center}
.ptz-directional{width:80px;height:80px;position:relative}
.ptz-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:20px;height:20px;background:radial-gradient(circle at 35% 35%,#667eea,#4a5fc1);border-radius:50%;cursor:pointer;box-shadow:0 2px 8px rgba(102,126,234,0.5)}
.ptz-btn{position:absolute;width:24px;height:24px;background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.4);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:12px;transition:all 0.2s}
.ptz-btn:hover{background:rgba(102,126,234,0.5);border-color:#667eea}
.ptz-up{top:0;left:50%;transform:translateX(-50%)}
.ptz-down{bottom:0;left:50%;transform:translateX(-50%)}
.ptz-left{left:0;top:50%;transform:translateY(-50%)}
.ptz-right{right:0;top:50%;transform:translateY(-50%)}
.ptz-zoom{display:flex;flex-direction:column;gap:10px}
.ptz-zoom-btn{width:40px;height:40px;background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.4);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:18px;transition:all 0.2s}
.ptz-zoom-btn:hover{background:rgba(102,126,234,0.5);border-color:#667eea}
'''

# 在</style>前插入CSS
content = content.replace('</style>', camera_css + '</style>')

# 2. 添加摄像头HTML
camera_html = '''<div class="multi-camera-system">
<div class="bullet-camera"><div class="bullet-body"><div class="bullet-lens"></div></div><div class="bullet-label">枪型摄像机 01</div></div>
<div class="dome-camera"><div class="dome-base"><div class="dome-cover"></div><div class="dome-lens"></div></div></div>
<div class="bullet-camera"><div class="bullet-body"><div class="bullet-lens"></div></div><div class="bullet-label">枪型摄像机 02</div></div>
</div>
<div class="ptz-control">
<div class="ptz-directional">
<div class="ptz-btn ptz-up" onclick="ptzMove('up')">▲</div>
<div class="ptz-btn ptz-down" onclick="ptzMove('down')">▼</div>
<div class="ptz-btn ptz-left" onclick="ptzMove('left')">◀</div>
<div class="ptz-btn ptz-right" onclick="ptzMove('right')">▶</div>
<div class="ptz-center"></div>
</div>
<div class="ptz-zoom">
<div class="ptz-zoom-btn" onclick="ptzZoom('in')">+</div>
<div class="ptz-zoom-btn" onclick="ptzZoom('out')">-</div>
</div>
</div>'''

# 在steel-beam-top之后插入
content = content.replace('<div class="steel-beam-top"></div></div>', 
                          '<div class="steel-beam-top"></div></div>' + camera_html)

# 3. 添加PTZ控制JavaScript函数
ptz_js = '''
function ptzMove(direction) {
    console.log('云台移动:', direction);
}
function ptzZoom(type) {
    console.log('云台变焦:', type);
}
'''

# 在toggleDevice函数之前插入
if 'function toggleDevice' in content:
    content = content.replace('function toggleDevice(deviceName, state) {', 
                              ptz_js + '\nfunction toggleDevice(deviceName, state) {')

# 保存文件
with open('greenhouse.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('✅ 摄像头和云台控制已成功添加！')
print('请刷新浏览器查看效果')
