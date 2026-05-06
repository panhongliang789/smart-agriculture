# -*- coding: utf-8 -*-
file_path = r'g:\aliyun002\smart-agriculture\greenhouse.html'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 修改1: 去掉按钮的display:none
content = content.replace(
    'style="display:none;position:absolute;top:50%',
    'style="position:absolute;top:50%'
)

# 修改2: 添加隐藏占位符
content = content.replace(
    """document.getElementById('openNvrLink').style.display = 'block';
            document.getElementById('animationScene').style.display = 'none';""",
    """document.getElementById('openNvrLink').style.display = 'block';
            document.getElementById('cameraPlaceholder').style.display = 'none';
            document.getElementById('animationScene').style.display = 'none';"""
)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('修改完成！')
