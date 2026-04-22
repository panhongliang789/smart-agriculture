# -*- coding: utf-8 -*-
import re

# 读取文件
with open('greenhouse.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 检查是否已经有环境参数面板
if 'envDataPanel' not in content or 'id="envTemp"' not in content:
    print('需要添加HTML结构...')
    
    # 找到control-panel并替换
    old_pattern = r'<div class="control-panel">.*?<button class="back-btn"'
    
    new_html = '''<div class="control-panel">
<h3><i class="fas fa-sliders-h"></i> 设备控制</h3>
<div id="envDataPanel" style="margin-bottom: 15px; padding: 12px; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #28a745;">
<h4 style="color: #28a745; margin-bottom: 10px; font-size: 14px;"><i class="fas fa-chart-line"></i> 环境参数</h4>
<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
<div style="background: white; padding: 10px; border-radius: 6px; text-align: center;">
<div style="font-size: 12px; color: #666;">温度</div>
<div style="font-size: 20px; font-weight: bold; color: #28a745;" id="envTemp">--°C</div>
</div>
<div style="background: white; padding: 10px; border-radius: 6px; text-align: center;">
<div style="font-size: 12px; color: #666;">湿度</div>
<div style="font-size: 20px; font-weight: bold; color: #17a2b8;" id="envHumidity">--%</div>
</div>
<div style="background: white; padding: 10px; border-radius: 6px; text-align: center;">
<div style="font-size: 12px; color: #666;">光照</div>
<div style="font-size: 20px; font-weight: bold; color: #ffc107;" id="envLight">-- Lux</div>
</div>
<div style="background: white; padding: 10px; border-radius: 6px; text-align: center;">
<div style="font-size: 12px; color: #666;">CO₂</div>
<div style="font-size: 20px; font-weight: bold; color: #6c757d;" id="envCO2">-- ppm</div>
</div>
</div>
</div>
<div style="margin-top: 15px;">
<h4 style="color: #495057; margin-bottom: 10px; font-size: 14px;"><i class="fas fa-toggle-on"></i> 本地控制</h4>
<div class="control-grid">
<div class="control-item"><span class="control-label"><i class="fas fa-wind"></i> 放风机</span><label class="switch"><input type="checkbox" id="ventFanSwitch" onchange="toggleDevice('ventFan', this.checked)"><span class="slider"></span></label></div>
<div class="control-item"><span class="control-label"><i class="fas fa-lightbulb"></i> 补光灯</span><label class="switch"><input type="checkbox" id="growLightSwitch" onchange="toggleDevice('growLight', this.checked)"><span class="slider"></span></label></div>
<div class="control-item"><span class="control-label"><i class="fas fa-fan"></i> 循环风机</span><label class="switch"><input type="checkbox" id="fanSwitch" onchange="toggleDevice('fan', this.checked)"><span class="slider"></span></label></div>
<div class="control-item"><span class="control-label"><i class="fas fa-shower"></i> 喷灌系统</span><label class="switch"><input type="checkbox" id="sprinklerSwitch" onchange="toggleDevice('sprinkler', this.checked)"><span class="slider"></span></label></div>
</div>
</div>
<div id="aiStrategyPanel" style="margin-top: 15px; padding: 15px; background: #f0f8ff; border-radius: 8px; border-left: 4px solid #667eea;">
<h4 style="color: #667eea; margin-bottom: 10px; font-size: 14px;"><i class="fas fa-brain"></i> 智能策略AI</h4>
<div style="background: white; padding: 12px; border-radius: 6px; margin-bottom: 10px;">
<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
<span style="font-size: 13px; color: #495057;"><i class="fas fa-robot"></i> AI智能控制</span>
<label class="switch" style="transform: scale(0.85);"><input type="checkbox" id="aiAutoSwitch" onchange="toggleAIMode(this.checked)"><span class="slider"></span></label>
</div>
<div id="aiStatusText" style="font-size: 12px; color: #6c757d; padding: 8px; background: #f8f9fa; border-radius: 4px; line-height: 1.6;">
💡 开启后，AI将根据环境参数自动控制设备
</div>
</div>
<div id="aiRecommendations" style="display: none; background: white; padding: 12px; border-radius: 6px;">
<div style="font-size: 13px; color: #495057; margin-bottom: 8px;"><i class="fas fa-lightbulb" style="color: #ffc107;"></i> AI建议</div>
<div id="aiAdviceList" style="font-size: 12px; color: #6c757d; line-height: 1.8;"></div>
</div>
</div>
<button class="back-btn"'''
    
    content = re.sub(old_pattern, new_html, content, flags=re.DOTALL)
    
    # 确保updateEnvData被调用
    if 'updateEnvData();' not in content:
        content = content.replace('setInterval(updateEnvData, 5000);', 'updateEnvData();\nsetInterval(updateEnvData, 5000);')
    
    # 保存文件
    with open('greenhouse.html', 'w', encoding='utf-8') as f:
        f.write(content)
    
    print('✅ 文件已成功更新！')
else:
    print('✅ HTML结构已存在，无需更新')
