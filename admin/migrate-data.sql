-- 迁移前端实际的项目数据到新数据库
INSERT INTO public.projects (name, location, longitude, latitude, greenhouse_count, status) VALUES
('搜途示范项目', '沈阳市', 123.4315, 41.8057, 20, 'active'),
('辽宁东方食尚生态农场', '抚顺市新抚区千金乡路家村', 123.9508, 41.8758, 20, 'active'),
('辽宁民生有机食品有限公司', '法库县孟家镇老屯村', 123.3448, 42.4335, 20, 'active'),
('沈阳于洪光辉农场', '沈阳市于洪区光辉农场', 123.3710, 41.8543, 20, 'active'),
('中骏项目基地', '沈阳市新民市大民屯镇方巾牛村', 122.8312, 41.9858, 20, 'active');

-- 为每个项目创建气象站
INSERT INTO public.weather_stations (name, project_id, terminal_id, sensors, status)
SELECT 
    name || '气象站',
    id,
    'WS_TERMINAL_' || LPAD(id::text, 3, '0'),
    '["wind_speed","wind_direction","air_temp","air_humidity","co2","light","rainfall"]',
    'online'
FROM public.projects;

-- 为每个项目创建20个大棚
INSERT INTO public.greenhouses (code, name, project_id, area, crop_type, status)
SELECT 
    'GH' || LPAD((p.id - 1) * 20 + g.num::text, 3, '0'),
    '大棚' || LPAD(g.num::text, 2, '0'),
    p.id,
    500.0,
    CASE (g.num % 5)
        WHEN 0 THEN '西红柿'
        WHEN 1 THEN '黄瓜'
        WHEN 2 THEN '辣椒'
        WHEN 3 THEN '茄子'
        ELSE '草莓'
    END,
    'active'
FROM public.projects p
CROSS JOIN generate_series(1, 20) AS g(num);
