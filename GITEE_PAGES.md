# Gitee Pages 部署指南

## 快速开始

### 1. 推送代码到 Gitee

```bash
cd smart-agriculture
git push origin main
```

### 2. 启用 Gitee Pages

1. 访问你的 Gitee 仓库: https://gitee.com/3831701101/smart-agriculture
2. 点击顶部导航栏的 **"服务"** 菜单
3. 选择 **"Gitee Pages"**
4. 配置页面设置:
   - **分支**: 选择 `main`
   - **目录**: 留空(使用根目录)
   - **强制使用 HTTPS**: 勾选(推荐)
5. 点击 **"启动"** 按钮

### 3. 等待部署

- 首次部署可能需要 1-3 分钟
- 部署完成后,你会看到访问地址,格式类似:
  ```
  https://3831701101.gitee.io/smart-agriculture
  ```

### 4. 更新部署

每次推送代码到 `main` 分支后:
1. 回到 Gitee Pages 页面
2. 点击 **"更新"** 按钮
3. 等待重新部署完成

## 注意事项

- Gitee Pages 是免费的静态网站托管服务
- 仅支持静态文件(HTML, CSS, JavaScript)
- 不支持服务端代码(PHP, Python等)
- 每月有一定的流量限制(对个人用户通常足够)

## 访问你的网站

部署成功后,可以通过以下地址访问:
- 首页: `https://3831701101.gitee.io/smart-agriculture/index.html`
- 项目详情: `https://3831701101.gitee.io/smart-agriculture/project.html?id=1`
- 大棚监控: `https://3831701101.gitee.io/smart-agriculture/greenhouse.html?projectId=1&greenhouseId=01`

## 常见问题

### Q: 为什么页面显示空白?
A: 检查浏览器控制台是否有错误,确保所有资源路径正确。

### Q: 如何自定义域名?
A: Gitee Pages 专业版支持自定义域名,需要在 Gitee 后台配置。

### Q: 数据从哪里来?
A: 项目使用 Supabase 作为后端数据库,确保 `config/config.js` 中的配置正确。
