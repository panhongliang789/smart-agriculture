# -*- coding: utf-8 -*-
with open('greenhouse.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 添加云台控制面板HTML（在control-panel之前）
ptz_html = '''<div style="margin-top: 15px; padding: 15px; background: #1a1a2e; border-radius: 10px;">
<h4 style="color: #667eea; margin-bottom: 15px; font-size: 14px;"><i class="fas fa-video"></i> 云台控制</h4>
<div style="display: flex; justify-content: center; gap: 30px; align-items: center;">
<div style="width: 100px; height: 100px; position: relative;">
<div onclick="console.log('上')" style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:30px;height:30px;background:rgba(102,126,234,0.3);border:2px solid #667eea;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:14px;">▲</div>
<div onclick="console.log('下')" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:30px;height:30px;background:rgba(102,126,234,0.3);border:2px solid #667eea;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:14px;">▼</div>
<div onclick="console.log('左')" style="position:absolute;left:0;top:50%;transform:translateY(-50%);width:30px;height:30px;background:rgba(102,126,234,0.3);border:2px solid #667eea;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:14px;">◀</div>
<div onclick="console.log('右')" style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:30px;height:30px;background:rgba(102,126,234,0.3);border:2px solid #667eea;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:14px;">▶</div>
<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:25px;height:25px;background:radial-gradient(circle at 35% 35%,#667eea,#4a5fc1);border-radius:50%;box-shadow:0 0 15px rgba(102,126,234,0.6);"></div>
</div>
<div style="display: flex; flex-direction: column; gap: 10px;">
<div onclick="console.log('放大')" style="width: 50px; height: 50px; background: rgba(102,126,234,0.3); border: 2px solid #667eea; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold;">+</div>
<div onclick="console.log('缩小')" style="width: 50px; height: 50px; background: rgba(102,126,234,0.3); border: 2px solid #667eea; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold;">-</div>
</div>
<div style="color: #a0a0a0; font-size: 12px; line-height: 1.8;">
<div><i class="fas fa-arrows-alt"></i> 方向键控制云台转动</div>
<div><i class="fas fa-search-plus"></i> +/- 控制镜头变焦</div>
</div>
</div>
</div>
'''

# 在control-panel之前插入
content = content.replace('<div class="control-panel">', ptz_html + '\n<div class="control-panel">')

with open('greenhouse.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('✅ 云台控制面板已添加到动画场景下方！')
print('请刷新浏览器查看效果')
