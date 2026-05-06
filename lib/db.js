class DatabaseService {
    constructor() {
        this.client = null;
        this.init();
    }
    
    init() {
        if (typeof supabase !== 'undefined') {
            this.client = supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.key);
            console.log('数据库服务初始化成功');
        } else {
            console.warn('Supabase SDK 未加载，将使用本地数据');
        }
    }
    
    isAvailable() {
        return this.client !== null;
    }
    
    async getProjects() {
        if (!this.isAvailable()) {
            console.warn('数据库不可用，返回默认项目');
            return CONFIG.defaultProjects;
        }
        
        try {
            const { data, error } = await this.client
                .from('projects')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) {
                console.error('获取项目失败:', error);
                return CONFIG.defaultProjects;
            }
            
            if (!data || data.length === 0) {
                console.log('数据库没有项目，返回默认项目');
                return CONFIG.defaultProjects;
            }
            
            return data.map((project, index) => ({
                id: index + 1,
                dbId: project.id,
                name: project.name,
                lng: project.longitude || 116.404 + Math.random() * 0.5,
                lat: project.latitude || 39.915 + Math.random() * 0.5,
                address: project.location || '未知位置',
                greenhouses: project.greenhouse_count || 0
            }));
        } catch (err) {
            console.error('获取项目异常:', err);
            return CONFIG.defaultProjects;
        }
    }
    
    async countProjects() {
        if (!this.isAvailable()) {
            return CONFIG.defaultProjects.length;
        }
        
        const { count, error } = await this.client
            .from('projects')
            .select('*', { count: 'exact', head: true });
        
        if (error) {
            console.error('统计项目失败:', error);
            return CONFIG.defaultProjects.length;
        }
        
        return count || 0;
    }
    
    async countGreenhouses() {
        if (!this.isAvailable()) {
            return 360;
        }
        
        try {
            const { count, error } = await this.client
                .from('greenhouses')
                .select('*', { count: 'exact', head: true });
            
            if (error) {
                console.error('统计大棚失败:', error);
                // 如果表不存在，尝试从项目中累加大棚数量
                const { data: projectsData } = await this.client
                    .from('projects')
                    .select('greenhouse_count');
                
                if (projectsData && projectsData.length > 0) {
                    const total = projectsData.reduce((sum, p) => sum + (p.greenhouse_count || 0), 0);
                    return total;
                }
                return 360;
            }
            
            return count || 0;
        } catch (err) {
            console.error('统计大棚异常:', err);
            return 360;
        }
    }
    
    async countDevices() {
        if (!this.isAvailable()) {
            return 1300;
        }
        
        try {
            const { count, error } = await this.client
                .from('devices')
                .select('*', { count: 'exact', head: true });
            
            if (error) {
                console.error('统计设备失败:', error);
                return 1300;
            }
            
            return count || 0;
        } catch (err) {
            console.error('统计设备异常:', err);
            return 1300;
        }
    }

    async countCropTypes() {
        if (!this.isAvailable()) {
            return 15;
        }
        
        try {
            const { data, error } = await this.client
                .rpc('count_distinct_crop_types');
            
            if (error) {
                console.error('统计作物种类失败:', error);
                // 如果没有 crops 表，返回项目数量作为替代
                const { count } = await this.client
                    .from('projects')
                    .select('*', { count: 'exact', head: true });
                return count || 15;
            }
            
            return data || 15;
        } catch (err) {
            console.error('统计作物种类异常:', err);
            return 15;
        }
    }

    async getTotalYield() {
        if (!this.isAvailable()) {
            return 285.5;
        }
        
        try {
            const { data, error } = await this.client
                .from('crops')
                .select('yield');
            
            if (error) {
                console.error('获取产量失败:', error);
                // 如果没有 crops 表，根据项目数量估算
                const { count } = await this.client
                    .from('projects')
                    .select('*', { count: 'exact', head: true });
                return (count || 5) * 57.1;
            }
            
            const total = data.reduce((sum, crop) => sum + (crop.yield || 0), 0);
            return total || 285.5;
        } catch (err) {
            console.error('获取产量异常:', err);
            return 285.5;
        }
    }

    async getProjectById(projectId) {
        if (!this.isAvailable()) {
            return CONFIG.defaultProjects.find(p => p.id === parseInt(projectId));
        }
        
        try {
            console.log(`查询项目 ID: ${projectId}`);
            
            const { data, error } = await this.client
                .from('projects')
                .select('*')
                .eq('id', projectId)
                .single();
            
            if (error) {
                console.error('获取项目详情失败:', error);
                // 如果数据库查询失败，尝试从默认项目中查找
                return CONFIG.defaultProjects.find(p => p.id === parseInt(projectId)) || null;
            }
            
            console.log('获取到项目数据:', data);
            return data;
        } catch (err) {
            console.error('获取项目详情异常:', err);
            return null;
        }
    }

    async getGreenhousesByProject(projectId) {
        if (!this.isAvailable()) {
            console.warn('数据库不可用，返回虚拟大棚');
            const count = 20;
            return Array.from({ length: count }, (_, i) => ({
                id: i + 1,
                name: `大棚${String(i + 1).padStart(2, '0')}`,
                status: Math.random() > 0.1 ? 'online' : 'offline'
            }));
        }
        
        try {
            console.log(`查询项目 ${projectId} 的大棚...`);
            
            const { data, error } = await this.client
                .from('greenhouses')
                .select('*')
                .eq('project_id', projectId)
                .order('created_at', { ascending: false });
            
            if (error) {
                console.error('获取大棚列表失败:', error);
                return [];
            }
            
            console.log(`查询到 ${data ? data.length : 0} 个大棚:`, data);
            
            return data || [];
        } catch (err) {
            console.error('获取大棚列表异常:', err);
            return [];
        }
    }

    async getDevicesByGreenhouse(greenhouseId) {
        if (!this.isAvailable()) {
            return [
                { id: 1, name: '枪型摄像机01', type: 'camera_bullet', status: 'online' },
                { id: 2, name: '枪型摄像机02', type: 'camera_bullet', status: 'online' },
                { id: 3, name: '球型摄像机', type: 'camera_ptz', status: 'online' },
                { id: 4, name: '放风机', type: 'ventilation', status: 'offline' },
                { id: 5, name: '循环风机01', type: 'circulation_fan', status: 'online' },
                { id: 6, name: '循环风机02', type: 'circulation_fan', status: 'online' },
                { id: 7, name: '循环风机03', type: 'circulation_fan', status: 'online' },
                { id: 8, name: '补光灯', type: 'grow_light', status: 'online' },
                { id: 9, name: '喷灌系统', type: 'irrigation', status: 'online' },
                { id: 10, name: '土壤温湿度传感器', type: 'soil_sensor', status: 'online' },
                { id: 11, name: '光照传感器', type: 'light_sensor', status: 'online' },
                { id: 12, name: '二氧化碳传感器', type: 'co2_sensor', status: 'online' },
                { id: 13, name: '物联网终端', type: 'iot_gateway', status: 'online' }
            ];
        }
        
        try {
            const { data, error } = await this.client
                .from('devices')
                .select('*')
                .eq('greenhouse_id', greenhouseId)
                .order('name');
            
            if (error) {
                console.error('获取设备列表失败:', error);
                return [];
            }
            
            return data || [];
        } catch (err) {
            console.error('获取设备列表异常:', err);
            return [];
        }
    }

    async getWeatherData(projectId) {
        if (!this.isAvailable()) {
            return {
                temperature: (20 + Math.random() * 10).toFixed(1),
                humidity: Math.floor(50 + Math.random() * 30),
                wind_speed: (2 + Math.random() * 6).toFixed(1),
                wind_direction: ['东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风', '北风'][Math.floor(Math.random() * 8)],
                rainfall: (Math.random() * 3).toFixed(1),
                co2: Math.floor(400 + Math.random() * 200),
                light: Math.floor(10000 + Math.random() * 50000),
                pressure: Math.floor(1010 + Math.random() * 10)
            };
        }
        
        try {
            const { data, error } = await this.client
                .from('weather_stations')
                .select('*')
                .eq('project_id', projectId)
                .order('created_at', { ascending: false })
                .limit(1)
                .single();
            
            if (error) {
                console.error('获取气象数据失败:', error);
                return null;
            }
            
            return data;
        } catch (err) {
            console.error('获取气象数据异常:', err);
            return null;
        }
    }

    async getGreenhouseEnvData(greenhouseId) {
        if (!this.isAvailable()) {
            return {
                temperature: (22 + Math.random() * 8).toFixed(1),
                humidity: Math.floor(60 + Math.random() * 25),
                co2: Math.floor(400 + Math.random() * 300),
                light: Math.floor(15000 + Math.random() * 40000),
                soil_temperature: (18 + Math.random() * 8).toFixed(1),
                soil_humidity: Math.floor(50 + Math.random() * 30)
            };
        }
        
        try {
            const { data, error } = await this.client
                .from('greenhouse_env')
                .select('*')
                .eq('greenhouse_id', greenhouseId)
                .order('created_at', { ascending: false })
                .limit(1)
                .single();
            
            if (error) {
                console.error('获取大棚环境数据失败:', error);
                return null;
            }
            
            return data;
        } catch (err) {
            console.error('获取大棚环境数据异常:', err);
            return null;
        }
    }

    async controlDevice(deviceId, action) {
        if (!this.isAvailable()) {
            console.log(`设备控制: ${deviceId}, 动作: ${action}`);
            return { success: true };
        }
        
        try {
            const { data, error } = await this.client
                .from('device_controls')
                .insert([
                    { device_id: deviceId, action: action, created_at: new Date().toISOString() }
                ]);
            
            if (error) {
                console.error('设备控制失败:', error);
                return { success: false, error };
            }
            
            return { success: true, data };
        } catch (err) {
            console.error('设备控制异常:', err);
            return { success: false, error: err };
        }
    }
}

const db = new DatabaseService();