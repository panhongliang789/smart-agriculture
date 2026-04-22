# -*- coding: utf-8 -*-
with open('greenhouse.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. 删除右边的枪型摄像机02
content = content.replace('<div class="bullet-camera"><div class="bullet-body"><div class="bullet-lens"></div></div><div class="bullet-label">枪型摄像机 02</div></div>', '')

# 2. 删除所有现有的ptz-control
import re
content = re.sub(r'<div class="ptz-control">.*?</div>\s*</div>', '', content, flags=re.DOTALL)
content = re.sub(r'<div style="margin-top: 15px; padding: 15px; background: #1a1a2e; border-radius: 10px;">.*?</div>\s*</div>\s*</div>', '', content, flags=re.DOTALL)

# 3. 在animationScene结束标签之后添加云台控制
ptz_html = '''</div>
<div style="padding: 20px; background: linear-gradient(180deg, #f0f4f8 0%, #e8ecf0 100%); border-top: 2px solid #dee2e6;">
<h4 style="color: #495057; margin-bottom: 15px; font-size: 15px; text-align: center;"><i class="fas fa-video" style="color: #667eea;"></i> 云台控制面板</h4>
<div style="display: flex; justify-content: center; align-items: center; gap: 40px; max-width: 600px; margin: 0 auto;">
<div style="position: relative; width: 120px; height: 120px; background: rgba(255,255,255,0.9); border-radius: 50%; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
<div onclick="console.log('上')" style="position:absolute;top:10px;left:50%;transform:translateX(-50%);width:35px;height:35px;background:linear-gradient(135deg,#667eea,#4a5fc1);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;box-shadow:0 2px 8px rgba(102,126,234,0.4)">▲</div>
<div onclick="console.log('下')" style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);width:35px;height:35px;background:linear-gradient(135deg,#667eea,#4a5fc1);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;box-shadow:0 2px 8px rgba(102,126,234,0.4)">▼</div>
<div onclick="console.log('左')" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);width:35px;height:35px;background:linear-gradient(135deg,#667eea,#4a5fc1);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;box-shadow:0 2px 8px rgba(102,126,234,0.4)">◀</div>
<div onclick="console.log('右')" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);width:35px;height:35px;background:linear-gradient(135deg,#667eea,#4a5fc1);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;box-shadow:0 2px 8px rgba(102,126,234,0.4)">▶</div>
<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:30px;height:30px;background:radial-gradient(circle at 35% 35%,#667eea,#4a5fc1);border-radius:50%;box-shadow:0 0 20px rgba(102,126,234,0.6)"></div>
</div>
<div style="display: flex; flex-direction: column; gap: 15px;">
<div onclick="console.log('放大')" style="width: 55px; height: 55px; background: linear-gradient(135deg, #667eea, #4a5fc1); border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; color: white; font-size: 28px; font-weight: bold; box-shadow: 0 4px 12px rgba(102,126,234,0.4)">+</div>
<div onclick="console.log('缩小')" style="width: 55px; height: 55px; background: linear-gradient(135deg, #667eea, #4a5fc1); border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; color: white; font-size: 28px; font-weight: bold; box-shadow: 0 4px 12px rgba(102,126,234,0.4)">-</div>
</div>
<div style="background: white; padding: 15px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
<div style="color: #495057; font-size: 13px; line-height: 2;">
<div><i class="fas fa-arrows-alt" style="color: #667eea; width: 20px;"></i> <strong>方向控制</strong>：点击箭头调整视角</div>
<div><i class="fas fa-search-plus" style="color: #667eea; width: 20px;"></i> <strong>变焦控制</strong>：+/- 调整镜头焦距</div>
<div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #eee; color: #6c757d; font-size: 12px;"><i class="fas fa-info-circle"></i> 实时预览摄像头画面</div>
</div>
</div>
</div>
</div>
<div class="control-panel">'''

content = content.replace('</div></div></div><div class="control-panel">', ptz_html)

with open('greenhouse.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('✅ 已完成更新！')
print('1. 删除了右边的枪型摄像机02')
print('2. 云台控制已添加到动画场景下方')
