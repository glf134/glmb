import React, { useState } from 'react';
import { ActiveTab, FaceArchive, PhotoSample, AlgorithmConfig } from './types';
import { 
  initialFaces, 
  initialSamples, 
  initialDevices, 
  initialAlgorithmConfig 
} from './data';
import Sidebar from './components/Sidebar';
import FaceDashboard from './components/FaceDashboard';
import FaceList from './components/FaceList';
import DeviceGrid from './components/DeviceGrid';
import VectorSearchModal from './components/VectorSearchModal';
import AlgorithmConfigModal from './components/AlgorithmConfigModal';
import { 
  Plus, 
  Trash2, 
  Search, 
  Database,
  CheckCircle2, 
  AlertTriangle,
  Sparkles,
  Bell,
  Cpu,
  BrainCircuit,
  Zap,
  Sliders,
  Tag,
  Smartphone,
  Check,
  RefreshCw,
  Globe,
  Settings,
  HelpCircle,
  Play,
  Bookmark,
  Activity,
  UserCheck
} from 'lucide-react';

export default function App() {
  // 1. Storage of master datasets
  const [faces, setFaces] = useState<FaceArchive[]>(initialFaces);
  const [samples, setSamples] = useState<PhotoSample[]>(initialSamples);
  const [algorithmConfig, setAlgorithmConfig] = useState<AlgorithmConfig>(initialAlgorithmConfig);
  
  // Theme state for Dark / Light mode switching
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme-mode') === 'dark';
  });

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('theme-mode', next ? 'dark' : 'light');
      return next;
    });
  };
  
  // 2. Navigation state (Start directly on Overview tab like in the screenshot!)
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.Overview);
  
  // isDashboardActive remains for deep compatibility
  const [isDashboardActive, setIsDashboardActive] = useState(true);
  const [isSecondarySidebarOpen, setIsSecondarySidebarOpen] = useState(true);

  // Search filter text for global search input
  const [searchText, setSearchText] = useState('');

  // 3. Modals and drawers states
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);

  // 4. Auxiliary simulation log entries and refresh timers
  const [activities, setActivities] = useState<string[]>([
    '初始化系统人脸库主信令 | 10:02:11',
    '模型多态引擎自检完成并加载 512d 特征矢量节点 | 10:05:32',
  ]);
  const [refreshTime, setRefreshTime] = useState<string>('刚刚');

  // License plate states for vehicular database tab
  const [plates, setPlates] = useState([
    { id: 'LP-01', plateNumber: '京A•88888', owner: '陈建国', type: 'whitelist', createTime: '2026-06-18 10:20:11' },
    { id: 'LP-02', plateNumber: '沪A•F91820', owner: '李梅', type: 'normal', createTime: '2026-06-19 14:32:00' },
    { id: 'LP-03', plateNumber: '粤B•K89A21', owner: '戴伟杰', type: 'blacklist', createTime: '2026-06-20 11:15:43' },
  ]);
  const [newPlateNumber, setNewPlateNumber] = useState('');
  const [newPlateOwner, setNewPlateOwner] = useState('');
  const [newPlateType, setNewPlateType] = useState<'normal' | 'blacklist' | 'whitelist'>('normal');

  // Custom asset registry states for 4th tab
  const [assets, setAssets] = useState([
    { id: 'AST-501', name: '智能RFID工卡特征集', count: 1420, status: 'synced', updateTime: '1小时前' },
    { id: 'AST-502', name: '大厅指纹防撬锁比对密钥', count: 88, status: 'synced', updateTime: '3小时前' },
    { id: 'AST-503', name: '中控临时访客通行校验组', count: 12, status: 'synced', updateTime: '20分钟前' },
  ]);
  const [newAssetName, setNewAssetName] = useState('');
  const [newAssetCount, setNewAssetCount] = useState(10);

  // HTTP sandbox status states
  const [httpMethod, setHttpMethod] = useState<'GET' | 'POST' | 'PUT'>('POST');
  const [httpUrl, setHttpUrl] = useState('https://v1.platform.ai/api/signals');
  const [httpBody, setHttpBody] = useState('{\n  "event": "biometric_scanned",\n  "matched_confidence": 0.965,\n  "node_id": "DEV-101"\n}');
  const [httpLogs, setHttpLogs] = useState<string[]>(['等待触发HTTP请求...']);
  const [isHttpLoading, setIsHttpLoading] = useState(false);

  // MCP tool state
  const [mcpQuery, setMcpQuery] = useState('get_biometric_indexes');
  const [mcpLogs, setMcpLogs] = useState<string[]>(['MCP客户端已装载 IP: 127.0.0.1']);
  const [isMcpTesting, setIsMcpTesting] = useState(false);

  // Label tag states
  const [tagList, setTagList] = useState([
    { id: 'T1', name: '高级系统管理员', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'T2', name: '首重报警访客', color: 'bg-rose-50 text-rose-700 border-rose-250' },
    { id: 'T3', name: '免检专属贵宾', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { id: 'T4', name: '外部合作工卡', color: 'bg-amber-100 text-amber-800 border-amber-300' }
  ]);
  const [newTagName, setNewTagName] = useState('');
  const [newTagStyle, setNewTagStyle] = useState('bg-blue-50 text-blue-700 border-blue-200');

  // Mobile scanning emulation state
  const [isMobileScanning, setIsMobileScanning] = useState(false);
  const [mobileResult, setMobileResult] = useState<string | null>(null);

  // Formatting date/time helper
  const getFormattedNow = () => {
    const d = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };

  const getLogTimestamp = () => {
    const d = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };

  // State Handler: Add new face archive
  const handleAddFace = (
    newFace: Omit<FaceArchive, 'id' | 'createTime' | 'sampleCount'>,
    initialPhotoUri?: string
  ) => {
    const nextId = `FA-202606-${String(faces.length + 1).padStart(2, '0')}`;
    const now = getFormattedNow();

    const created: FaceArchive = {
      ...newFace,
      id: nextId,
      createTime: now,
      sampleCount: initialPhotoUri ? 1 : 0,
      status: initialPhotoUri ? 'indexed' : 'inactive', 
    };

    setFaces(prev => [created, ...prev]);

    // Push log item
    const logTime = getLogTimestamp();
    const categoryCn = newFace.category === 'normal' ? '普通人脸' : newFace.category === 'blacklist' ? '黑名单' : '白名单';
    setActivities(prev => [
      `注册注册人脸档案 [${newFace.name}] (${categoryCn}) | ${logTime}`,
      ...prev
    ]);

    if (initialPhotoUri) {
      const sampleId = `SMP-${Date.now()}`;
      const firstSample: PhotoSample = {
        id: sampleId,
        faceId: nextId,
        faceName: newFace.name,
        imageUrl: initialPhotoUri,
        qualityScore: 89.2, 
        confidence: 0.98,
        createTime: now,
        status: 'passed',
      };
      setSamples(prev => [firstSample, ...prev]);
      setActivities(prev => [
        `入库特征对齐样本 [${newFace.name}] 质检分数: 89.2 | ${logTime}`,
        ...prev
      ]);
    }
  };

  // State Handler: Delete face archive
  const handleDeleteFace = (faceId: string) => {
    const face = faces.find(f => f.id === faceId);
    if (!face) return;

    setFaces(prev => prev.filter(f => f.id !== faceId));
    setSamples(prev => prev.filter(s => s.faceId !== faceId));

    const logTime = getLogTimestamp();
    setActivities(prev => [
      `清空了人脸档案及其照片样本 [${face.name}] | ${logTime}`,
      ...prev
    ]);
  };

  // State Handler: Add photo description sample
  const handleAddSample = (faceId: string, url: string, isAbnormal: boolean) => {
    const parentFace = faces.find(f => f.id === faceId);
    if (!parentFace) return;

    const sampleId = `SMP-${Date.now()}`;
    const now = getFormattedNow();
    const logTime = getLogTimestamp();

    const newSample: PhotoSample = {
      id: sampleId,
      faceId,
      faceName: parentFace.name,
      imageUrl: url,
      qualityScore: isAbnormal ? 35.6 + Math.random() * 8 : 82.1 + Math.random() * 12,
      confidence: isAbnormal ? 0.38 + Math.random() * 0.15 : 0.92 + Math.random() * 0.07,
      createTime: now,
      status: isAbnormal ? 'failed' : 'passed',
    };

    setSamples(prev => [newSample, ...prev]);

    setFaces(prev => prev.map(f => {
      if (f.id === faceId) {
        return {
          ...f,
          status: isAbnormal ? (f.status === 'indexed' ? 'indexed' : 'failed') : 'indexed',
          sampleCount: f.sampleCount + 1,
          avatarUrl: f.avatarUrl || url,
        };
      }
      return f;
    }));

    if (isAbnormal) {
      setActivities(prev => [
        `检测发现异常样本! 档案: [${parentFace.name}], 审核值低于最低相似要求 (35.6分) | ${logTime}`,
        ...prev
      ]);
    } else {
      setActivities(prev => [
        `新增质量合格样本. 档案: [${parentFace.name}], 多次映射模型对齐成功 | ${logTime}`,
        ...prev
      ]);
    }
  };

  // State Handler: Delete single sample photo
  const handleDeleteSample = (sampleId: string) => {
    const target = samples.find(s => s.id === sampleId);
    if (!target) return;

    setSamples(prev => prev.filter(s => s.id !== sampleId));
    setFaces(prev => prev.map(f => {
      if (f.id === target.faceId) {
        const remaining = f.sampleCount - 1;
        return {
          ...f,
          sampleCount: remaining,
          status: remaining === 0 ? 'inactive' : f.status,
        };
      }
      return f;
    }));

    const logTime = getLogTimestamp();
    setActivities(prev => [
      `移除了照片样本档案 [${target.faceName}], 减少局部索引位元 | ${logTime}`,
      ...prev
    ]);
  };

  // State Handler: Trigger manual alignment index vectors
  const handleTriggerIndex = (faceId: string) => {
    const parent = faces.find(f => f.id === faceId);
    if (!parent) return;

    setFaces(prev => prev.map(f => {
      if (f.id === faceId) {
        return { ...f, status: 'pending' };
      }
      return f;
    }));

    setTimeout(() => {
      setFaces(prev => prev.map(f => {
        if (f.id === faceId) {
          return { ...f, status: 'indexed' };
        }
        return f;
      }));

      const logTime = getLogTimestamp();
      setActivities(prev => [
        `向量检索建立完毕. 档案 [${parent.name}] 特征向量已存储于 1:N 对比加速库中 | ${logTime}`,
        ...prev
      ]);
    }, 800);
  };

  // Dashboard manual refresh handler
  const handleDashboardRefresh = () => {
    const rightNow = getFormattedNow().split(' ')[1];
    setRefreshTime(rightNow);
    setActivities(prev => [
      `刷新控制面板信息, 同步全站面部特征图解比例 | ${getLogTimestamp()}`,
      ...prev
    ]);
  };

  // Custom configuration updater
  const handleSaveConfig = (updated: AlgorithmConfig) => {
    setAlgorithmConfig(updated);
    setActivities(prev => [
      `保存了算法设置: 相似度起算警戒阈值设定为 ${(updated.similarityThreshold * 100).toFixed(0)}% | ${getLogTimestamp()}`,
      ...prev
    ]);
  };

  // Sidebar item click router
  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === ActiveTab.Overview) {
      setIsDashboardActive(true);
    } else {
      setIsDashboardActive(false);
    }
  };

  // Helper dictionary mapping active view labels to Chinese
  const getTabLabelCn = (tab: ActiveTab) => {
    switch (tab) {
      case ActiveTab.Overview: return '概览';
      case ActiveTab.ModelCenter: return '模型中心';
      case ActiveTab.DeviceManagement: return '智能体广场';
      case ActiveTab.FaceManagement: return '我的智能体';
      case ActiveTab.LicensePlate: return '知识库';
      case ActiveTab.CustomAssets: return '记忆维护';
      case ActiveTab.HttpTool: return 'HTTP工具';
      case ActiveTab.McpTool: return 'MCP工具';
      case ActiveTab.TagMaintenance: return '标签维护';
      case ActiveTab.MobileDemo: return '移动端示例';
      default: return '未知页面';
    }
  };

  // HTTP test simulator click
  const triggerHttpTest = () => {
    setIsHttpLoading(true);
    const time = getLogTimestamp();
    setHttpLogs(prev => [...prev, `[${time}] 发起 ${httpMethod} 请求 -> ${httpUrl}`]);
    
    setTimeout(() => {
      const respTime = getLogTimestamp();
      setHttpLogs(prev => [
        ...prev, 
        `[${respTime}] 传输标头: Content-Type: application/json`,
        `[${respTime}] 匹配网关: Auth Token parsed successfully.`,
        `[${respTime}] 远程服务器返回: 200 OK. 传输报文响应:`,
        `{\n  "success": true,\n  "signal_dispatched": "OK",\n  "system_offset_ms": 14\n}`
      ]);
      setIsHttpLoading(false);

      setActivities(prev => [
        `触发了外部 HTTP 联动信令回传 [${httpMethod}] | ${getLogTimestamp()}`,
        ...prev
      ]);
    }, 900);
  };

  // MCP simulation click
  const triggerMcpTest = () => {
    setIsMcpTesting(true);
    const t = getLogTimestamp();
    setMcpLogs(prev => [...prev, `[${t}] 调用元模方法: "${mcpQuery}" 附参: { max_distance_score: 0.9 }`]);
    
    setTimeout(() => {
      const rt = getLogTimestamp();
      setMcpLogs(prev => [
        ...prev,
        `[${rt}] MCP-Server 路由匹配: local-brain-mcp`,
        `[${rt}] 解码本地 1:N 权重数据中... 识别到 ${faces.length} 组索引`,
        `[${rt}] 返回结果集 JSON: `,
        JSON.stringify(faces.map(f => ({ name: f.name, embedded: true, quality: f.qualityScore || 85 })), null, 2),
        `[${rt}] 句柄调用结束. 结束符: 0x00F`
      ]);
      setIsMcpTesting(false);
    }, 1000);
  };

  // Mobile trigger scanning biometrics
  const triggerMobileScanner = () => {
    setIsMobileScanning(true);
    setMobileResult(null);
    setTimeout(() => {
      setIsMobileScanning(false);
      if (faces.length > 0) {
        const randFace = faces[Math.floor(Math.random() * faces.length)];
        setMobileResult(`认证成功: ${randFace.name} (管理员组)`);
        setActivities(prev => [
          `移动端模拟器触发鉴权扫描 [${randFace.name}] | ${getLogTimestamp()}`,
          ...prev
        ]);
      } else {
        setMobileResult('认证失败: 库中无对应特征项');
      }
    }, 1800);
  };

  // Dynamic filter lists for active tab searches
  const filteredFaces = faces.filter(face => 
    face.name.toLowerCase().includes(searchText.toLowerCase()) || 
    face.remarks.toLowerCase().includes(searchText.toLowerCase()) ||
    face.id.toLowerCase().includes(searchText.toLowerCase())
  );

  const filteredPlates = plates.filter(p =>
    p.plateNumber.toLowerCase().includes(searchText.toLowerCase()) ||
    p.owner.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className={`flex h-screen w-screen overflow-hidden font-sans antialiased transition-colors duration-305 ${
      darkMode ? 'bg-[#0b0914] text-slate-100' : 'bg-[#F7F8FE] text-slate-800'
    }`} id="application-layout-root">
      
      {/* 2-Tier sidebar columns */}
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={handleSelectTab}
        isSecondaryOpen={isSecondarySidebarOpen}
        toggleSecondary={() => setIsSecondarySidebarOpen(!isSecondarySidebarOpen)}
        onEnterDashboard={() => {
          setActiveTab(ActiveTab.Overview);
        }}
        isDashboardActive={activeTab === ActiveTab.Overview}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Main Content Workspace with Nested Rounded Pane (The Circular Mask requested) */}
      <div className={`flex-1 flex flex-col min-w-0 transition-colors duration-305 pt-1.5 pb-1.5 pr-1.5 pl-0 h-screen overflow-hidden ${
        darkMode ? 'bg-[#0b0914]' : 'bg-[#F7F8FE]'
      }`} id="main-content-canvas">
        
        {/* Rounded mask workspace frame centered exactly like the boxed area of the screenshot */}
        <div className={`flex-1 rounded-[24px] border flex flex-col overflow-hidden h-full transition-all duration-305 ${
          darkMode 
            ? 'bg-[#151322] border-[#222035] shadow-[0_4px_30px_rgba(0,0,0,0.45)]' 
            : 'bg-white border-slate-200/80 shadow-[0_4px_30px_rgba(148,163,184,0.06)]'
        }`}>
          
          {/* Top workspace bar containing route paths, search, client metrics */}
          <div className={`flex items-center justify-between px-6 py-4 border-b shrink-0 transition-colors duration-305 ${
            darkMode ? 'bg-[#151322] border-[#222035]' : 'bg-white border-slate-100'
          }`} id="workspace-top-bar">
            {/* Breadcrumb info routes */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                <span className="hover:text-slate-600 cursor-pointer">Home</span>
                <span>/</span>
                <span className="hover:text-slate-600 cursor-pointer">智能体平台</span>
                <span>/</span>
                <span className="text-blue-500 font-bold">{getTabLabelCn(activeTab)}</span>
              </div>
              <h1 className={`text-xl font-black mt-0.5 tracking-tight ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{getTabLabelCn(activeTab)}</h1>
            </div>

            {/* Top Workspace Functional Items */}
            <div className="flex items-center gap-4">
              {/* Search input (filters collections, databases dynamically) */}
              <div className="relative w-64">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450" />
                <input 
                  type="text" 
                  placeholder="检索当前索引库数据项目..." 
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className={`w-full pl-9 pr-4 py-1.5 rounded-full text-xs transition-all ${
                    darkMode 
                      ? 'bg-[#1c1a2e] border-[#2b2940] text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-205 text-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 focus:bg-white'
                  }`}
                />
                {searchText && (
                  <button 
                    onClick={() => setSearchText('')}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] rounded-full h-4 w-4 flex items-center justify-center cursor-pointer ${
                      darkMode ? 'bg-[#2b2940] hover:bg-[#383556] text-slate-400' : 'bg-slate-100 hover:bg-slate-200 text-slate-550'
                    }`}
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Notification light Bell */}
              <div className={`relative p-2 border rounded-xl cursor-pointer transition-all ${
                darkMode 
                  ? 'text-slate-300 bg-[#1c1a2e] border-[#2b2940] hover:bg-[#25233c]' 
                  : 'text-slate-550 bg-white border-slate-200 hover:bg-slate-50'
              }`}>
                <Bell size={15} />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
              </div>

              {/* Administrator User Display Badge */}
              <div className={`flex items-center gap-2.5 pl-3 border-l ${darkMode ? 'border-[#222035]' : 'border-slate-100'}`}>
                <div className="flex flex-col text-right">
                  <span className={`text-xs font-bold leading-tight ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>管理员</span>
                  <span className={`text-[9px] font-semibold tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Super Admin</span>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                  alt="avatar" 
                  referrerPolicy="no-referrer"
                  className={`h-8.5 w-8.5 rounded-full border transition-all cursor-pointer object-cover ${
                    darkMode ? 'border-[#2b2940] hover:ring-2 hover:ring-blue-900/40' : 'border-slate-200 hover:ring-2 hover:ring-blue-100'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Sub-tab Pills layout directly underneath header */}
          <div className={`px-6 py-2 border-b flex items-center gap-2 shrink-0 transition-colors duration-305 ${
            darkMode ? 'bg-[#151322] border-[#222035]' : 'bg-white border-slate-100'
          }`} id="workspace-tab-pills">
            <button 
              onClick={() => setActiveTab(ActiveTab.Overview)}
              className={`px-3 py-1 text-[11px] font-semibold rounded-lg transition-all ${
                activeTab === ActiveTab.Overview
                  ? 'bg-blue-600 text-white shadow-sm'
                  : darkMode
                    ? 'text-slate-400 hover:text-slate-200 bg-[#1c1a2e] border border-[#2b2940]'
                    : 'text-slate-500 hover:text-slate-700 bg-white border border-slate-200'
              }`}
            >
              首页
            </button>

            {activeTab !== ActiveTab.Overview && (
              <div className={`flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold rounded-lg shadow-2xs border ${
                darkMode 
                  ? 'bg-[#1c1a2e] border-[#2b2940] text-blue-400' 
                  : 'bg-white border-slate-200 text-blue-600'
              }`}>
                <span>{getTabLabelCn(activeTab)}</span>
                <button 
                  onClick={() => setActiveTab(ActiveTab.Overview)}
                  className={`ml-1 rounded font-normal p-0.5 cursor-pointer ${
                    darkMode ? 'text-slate-500 hover:text-slate-350 hover:bg-slate-800' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                  }`}
                  title="关闭当前页 归根至首页"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Scrollable View Canvas Panel hosting sub-pages */}
          <div className={`flex-1 overflow-y-auto transition-colors duration-350 ${darkMode ? 'bg-[#151322]' : 'bg-white'}`} id="tab-canvas-inner">
            
            {/* Overview dashboard viewport */}
            {activeTab === ActiveTab.Overview && (
              <FaceDashboard 
                faces={filteredFaces}
                samples={samples}
                config={algorithmConfig}
                onBack={() => setActiveTab(ActiveTab.FaceManagement)}
                onOpenSearch={() => setIsSearchModalOpen(true)}
                onOpenConfig={() => setIsConfigModalOpen(true)}
                activities={activities}
                onRefresh={handleDashboardRefresh}
                refreshTime={refreshTime}
              />
            )}

            {/* Model Center algorithm controls workbench */}
            {activeTab === ActiveTab.ModelCenter && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="model-center-view">
                <div className="flex items-center justify-between pb-4 border-b border-slate-105">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl border border-blue-102">
                      <Cpu size={22} />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-800">深度神经网络模型控制台</h2>
                      <p className="text-xs text-slate-400">调整底层生物识别人脸对准、相似比检测神经网络及警报机制</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full animate-pulse">
                    v1.5.2 Pro 引擎运行中
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Left Column: Sliders */}
                  <div className="md:col-span-2 space-y-5">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100/90 shadow-2xs">
                      <h3 className="text-xs font-bold text-slate-800 tracking-wide uppercase mb-4 flex items-center gap-1.5">
                        <Sliders size={14} className="text-blue-500" />
                        核心决策阈值设定
                      </h3>

                      <div className="space-y-5">
                        <div>
                          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                            <span>相似度对比起算判定阈值</span>
                            <span className="font-mono text-blue-600 font-extrabold">{(algorithmConfig.similarityThreshold * 100).toFixed(0)}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0.5" 
                            max="0.99" 
                            step="0.01" 
                            value={algorithmConfig.similarityThreshold}
                            onChange={(e) => handleSaveConfig({...algorithmConfig, similarityThreshold: parseFloat(e.target.value)})}
                            className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
                          />
                          <p className="text-[10px] text-slate-400 mt-1">
                            低于此比对拟合差值将被拦截或判为未知人员入闸。
                          </p>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                            <span>最小提取识别脸部画宽</span>
                            <span className="font-mono text-blue-600 font-extrabold">{algorithmConfig.minFaceSize} 像素 (px)</span>
                          </div>
                          <input 
                            type="range" 
                            min="30" 
                            max="150" 
                            step="5" 
                            value={algorithmConfig.minFaceSize}
                            onChange={(e) => handleSaveConfig({...algorithmConfig, minFaceSize: parseInt(e.target.value)})}
                            className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
                          />
                          <p className="text-[10px] text-slate-400 mt-1">
                            限制解析摄像机采集的人脸最小像素。避免远景低质量误报。
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Network settings */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
                      <h3 className="text-xs font-bold text-slate-800 tracking-wide uppercase flex items-center gap-1.5">
                        <BrainCircuit size={14} className="text-blue-500" />
                        元层对齐矩阵引擎模式
                      </h3>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: 'high_precision', title: '高精度矩阵', desc: 'ResNet-512 高深度对齐' },
                          { id: 'balanced', title: '能效平衡', desc: 'MobileNet + 剪枝优化' },
                          { id: 'fast', title: '极速运算', desc: '14ms 低时延流式匹配' }
                        ].map((mode) => (
                          <div 
                            key={mode.id}
                            onClick={() => handleSaveConfig({...algorithmConfig, alignmentModel: mode.id as any})}
                            className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                              algorithmConfig.alignmentModel === mode.id
                                ? 'border-blue-500 bg-blue-50/40 text-blue-600 ring-1 ring-blue-100 font-semibold'
                                : 'border-slate-150 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <span className="text-xs leading-none">{mode.title}</span>
                            <span className="text-[9px] text-slate-400 font-medium tracking-tight mt-2">{mode.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Toggles overview */}
                  <div className="space-y-4 md:col-span-1">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 flex flex-col gap-3.5">
                      <h4 className="text-xs font-bold text-slate-700 tracking-wide uppercase">特征抓取附加算子</h4>

                      <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100">
                        <div>
                          <span className="block text-xs font-bold text-slate-700 leading-none">图像质量过虑算子</span>
                          <span className="text-[9px] text-slate-400">自动拦截爆光/模糊照</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={algorithmConfig.qualityInspection}
                          onChange={(e) => handleSaveConfig({...algorithmConfig, qualityInspection: e.target.checked})}
                          className="w-4 h-4 rounded text-blue-600 accent-blue-600 cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100">
                        <div>
                          <span className="block text-xs font-bold text-slate-700 leading-none">多通道并行提取</span>
                          <span className="text-[9px] text-slate-400">开启GPU矢量计算流水</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={algorithmConfig.vectorExtraction}
                          onChange={(e) => handleSaveConfig({...algorithmConfig, vectorExtraction: e.target.checked})}
                          className="w-4 h-4 rounded text-blue-600 accent-blue-600 cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-100">
                        <div>
                          <span className="block text-xs font-bold text-slate-700 leading-none">黑名单拦截蜂鸣</span>
                          <span className="text-[9px] text-slate-400">实时向哨岗推送红色警告</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={algorithmConfig.blacklistAlert}
                          onChange={(e) => handleSaveConfig({...algorithmConfig, blacklistAlert: e.target.checked})}
                          className="w-4 h-4 rounded text-blue-600 accent-blue-600 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-5 rounded-2xl shadow-md space-y-3 relative overflow-hidden">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-white/5 blur-xl"></div>
                      <h4 className="text-xs font-extrabold tracking-wider uppercase">模型部署状态</h4>
                      <p className="text-3xl font-black">ACTIVE</p>
                      <div className="text-[10px] text-blue-100 space-y-1 pt-1.5 leading-relaxed relative">
                        <div>服务器内核: node-v20-linux-amd64</div>
                        <div>显存占用: 4.12 GB / 16.00 GB</div>
                        <div>对比吞吐量: 580 次识别 / 秒</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Smart agent plaza (Device management) */}
            {activeTab === ActiveTab.DeviceManagement && (
              <DeviceGrid 
                devices={initialDevices} 
                faces={faces}
                onAddSampleToFace={handleAddSample}
              />
            )}

            {/* My agents list (Face archives matrix) */}
            {activeTab === ActiveTab.FaceManagement && (
              <FaceList 
                faces={filteredFaces}
                samples={samples}
                onAddFace={handleAddFace}
                onDeleteFace={handleDeleteFace}
                onAddSample={handleAddSample}
                onDeleteSample={handleDeleteSample}
                onTriggerIndex={handleTriggerIndex}
                onEnterDashboard={() => setActiveTab(ActiveTab.Overview)}
              />
            )}

            {/* Authoritative vehicle License Plate List */}
            {activeTab === ActiveTab.LicensePlate && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="license-plates-frame">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      车牌特征授权库
                      <span className="text-xs font-normal text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-0.5">
                        共 {plates.length} 辆车
                      </span>
                    </h1>
                    <p className="text-xs text-slate-400 mt-0.5">接入匝道摄像识别流，进行精准的车身车牌及特征值验证</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Form to register vehicule */}
                  <div className="lg:col-span-1 bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs h-fit">
                    <h3 className="text-xs font-bold text-slate-850 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                      <Plus size={14} className="text-blue-500" />
                      登记新授权车辆
                    </h3>
                    
                    <form 
                      onSubmit={e => {
                        e.preventDefault();
                        if (!newPlateNumber.trim() || !newPlateOwner.trim()) return;
                        setPlates(prev => [
                          {
                            id: `LP-${Date.now()}`,
                            plateNumber: newPlateNumber.trim().toUpperCase(),
                            owner: newPlateOwner.trim(),
                            type: newPlateType,
                            createTime: getFormattedNow(),
                          },
                          ...prev
                        ]);
                        setNewPlateNumber('');
                        setNewPlateOwner('');

                        setActivities(prev => [
                          `车行道闸库登记完毕 [${newPlateNumber.toUpperCase()}] 所属人: ${newPlateOwner} | ${getLogTimestamp()}`,
                          ...prev
                        ]);
                      }} 
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5">车牌号码 *</label>
                        <input 
                          type="text" 
                          required
                          placeholder="如: 京A•88888" 
                          value={newPlateNumber}
                          onChange={e => setNewPlateNumber(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50/30 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white focus:border-blue-450 transition-all" 
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5">主要驾驶员 *</label>
                        <input 
                          type="text" 
                          required
                          placeholder="例如: 张华中" 
                          value={newPlateOwner}
                          onChange={e => setNewPlateOwner(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50/30 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white focus:border-blue-450 transition-all" 
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5 font-sans">通行授权等级</label>
                        <select 
                          value={newPlateType}
                          onChange={e => setNewPlateType(e.target.value as any)}
                          className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50/50 focus:outline-none text-slate-600 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                          <option value="normal">普通临时通行权限 (日常核查)</option>
                          <option value="blacklist">黑名单可疑车辆 (禁止并即时报警)</option>
                          <option value="whitelist">白名单保障车辆 (自主感应开网闸)</option>
                        </select>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer transition-all"
                      >
                        录入授权车辆
                      </button>
                    </form>
                  </div>

                  {/* Right Column: Licence table list */}
                  <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs">
                    <h3 className="text-xs font-bold text-slate-800 tracking-wide uppercase mb-4">授权车牌白名单目录</h3>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-600">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-medium pb-2 text-[10.5px]">
                            <th className="py-2.5">车牌号码</th>
                            <th>主登记人员</th>
                            <th>授权标识</th>
                            <th>登录备案时间</th>
                            <th className="text-right">操作</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {filteredPlates.map(plate => (
                            <tr key={plate.id} className="hover:bg-slate-50/40 transition-all font-semibold text-[11px]">
                              <td className="py-3 flex items-center gap-2">
                                <span className="font-mono bg-blue-100/40 text-blue-800 border border-blue-100 rounded px-2 py-0.5 text-[10px] tracking-widest font-extrabold">
                                  {plate.plateNumber}
                                </span>
                              </td>
                              <td className="text-slate-700">{plate.owner}</td>
                              <td>
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
                                  plate.type === 'normal' 
                                    ? 'bg-blue-50 text-blue-600' 
                                    : plate.type === 'blacklist' 
                                    ? 'bg-rose-50 text-rose-600 border border-rose-100' 
                                    : 'bg-emerald-50 text-emerald-600 border border-emerald-150'
                                }`}>
                                  {plate.type === 'normal' ? '普通放行' : plate.type === 'blacklist' ? '黑名单拦截' : '特许无阻'}
                                </span>
                              </td>
                              <td className="text-slate-400 text-[10px] font-mono">{plate.createTime}</td>
                              <td className="text-right">
                                <button 
                                  onClick={() => {
                                    setPlates(prev => prev.filter(p => p.id !== plate.id));
                                    setActivities(prev => [
                                      `消除了车牌白条认证限制 [${plate.plateNumber}] | ${getLogTimestamp()}`,
                                      ...prev
                                    ]);
                                  }}
                                  className="text-slate-400 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-lg transition"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Custom Asset Library (Memory Maintenance) */}
            {activeTab === ActiveTab.CustomAssets && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="custom-assets-frame">
                <div>
                  <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    自定义数字特质特征库
                    <span className="text-xs font-normal text-blue-600 bg-blue-50 border border-blue-105 rounded-full px-2.5 py-0.5">
                      {assets.length} 分片在线
                    </span>
                  </h1>
                  <p className="text-xs text-slate-450 mt-0.5">登记其他业务关联的生物特征、芯片卡片或数字信任指纹特征</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Form to add features db */}
                  <div className="lg:col-span-1 bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs h-fit">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                      <Sparkles size={14} className="text-blue-500" />
                      创建新特征分片
                    </h3>
                    
                    <form 
                      onSubmit={e => {
                        e.preventDefault();
                        if (!newAssetName.trim()) return;
                        setAssets(prev => [
                          ...prev,
                          {
                            id: `AST-${Date.now()}`,
                            name: newAssetName.trim(),
                            count: newAssetCount,
                            status: 'synced',
                            updateTime: '刚刚',
                          }
                        ]);
                        setNewAssetName('');
                        setNewAssetCount(10);

                        setActivities(prev => [
                          `新增自定义资产特征分片 [${newAssetName}] | ${getLogTimestamp()}`,
                          ...prev
                        ]);
                      }} 
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5">分类集群名称 *</label>
                        <input 
                          type="text" 
                          required
                          placeholder="例如: 员工虹膜、声纹校验分片、指静脉库" 
                          value={newAssetName}
                          onChange={e => setNewAssetName(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50/30 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white focus:border-blue-450 transition-all" 
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5">初始指引条数</label>
                        <input 
                          type="number" 
                          min="1"
                          placeholder="10" 
                          value={newAssetCount}
                          onChange={e => setNewAssetCount(parseInt(e.target.value) || 1)}
                          className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50/30 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white focus:border-blue-450 transition-all" 
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer transition-all"
                      >
                        初始化数据库分片
                      </button>
                    </form>
                  </div>

                  {/* Grid layout */}
                  <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {assets.map(asset => (
                      <div 
                        key={asset.id} 
                        className="bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs flex flex-col justify-between hover:shadow-xs transition-all group"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-lg font-mono font-bold">{asset.id}</span>
                            <span className="text-[9px] text-emerald-600 bg-emerald-50 border border-emerald-100/50 px-1.5 py-0.2 rounded-md font-bold">
                              特征完备已对齐
                            </span>
                          </div>
                          <h4 className="font-extrabold text-slate-800 text-xs mb-1.5">{asset.name}</h4>
                          <p className="text-[10px] text-slate-400">目前注册数: <strong className="text-slate-700 font-bold">{asset.count} 维点位组</strong></p>
                        </div>

                        <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-50 text-[10px] text-slate-400">
                          <span>自同步期: {asset.updateTime}</span>
                          <button 
                            onClick={() => {
                              setAssets(prev => prev.filter(v => v.id !== asset.id));
                              setActivities(prev => [
                                `安全删除了自定义分片数据表 [${asset.name}] | ${getLogTimestamp()}`,
                                ...prev
                              ]);
                            }}
                            className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer p-1 rounded-lg hover:bg-rose-50"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* HTTP Integration Sandbox (HttpTool) */}
            {activeTab === ActiveTab.HttpTool && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="http-tool-view">
                <div>
                  <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    HTTP 信号抓手中心
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">实时模拟外部业务接口、面部相似流数据推算触发 Webhook 回调</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column Controls */}
                  <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-4">
                    <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase">信令匹配测试器</h3>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5">请求动作模式</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['POST', 'GET', 'PUT'].map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setHttpMethod(method as any)}
                            className={`py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                              httpMethod === method 
                                ? 'bg-blue-50 text-blue-600 border-blue-400 ring-1 ring-blue-50'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5">推送目标网关 (URL)</label>
                      <input 
                        type="text"
                        value={httpUrl}
                        onChange={(e) => setHttpUrl(e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-205 rounded-xl text-xs bg-slate-50/20 focus:outline-none focus:ring-1 focus:ring-blue-100 font-mono text-slate-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5">请求主体 (BODY JSON)</label>
                      <textarea
                        value={httpBody}
                        onChange={(e) => setHttpBody(e.target.value)}
                        rows={5}
                        className="w-full px-3 py-2 border border-slate-205 rounded-xl text-[10.5px] font-mono bg-slate-900 text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-150 leading-normal"
                      />
                    </div>

                    <button
                      type="button"
                      disabled={isHttpLoading}
                      onClick={triggerHttpTest}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isHttpLoading ? (
                        <>
                          <RefreshCw size={13} className="animate-spin" />
                          <span>正在握手发送数据...</span>
                        </>
                      ) : (
                        <>
                          <Play size={13} fill="white" />
                          <span>发送抓拍联动请求</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Right Column Terminal Console Log */}
                  <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-5 shadow-2xs border border-slate-900 flex flex-col justify-between h-[450px]">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2.5 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                        <span className="text-[10px] text-slate-500 font-mono pl-3">REST CLI LOGS</span>
                      </div>
                      <button 
                        onClick={() => setHttpLogs(['清空控制台日志。'])}
                        className="text-[10px] text-slate-550 hover:text-slate-350 bg-slate-900 px-2 py-0.5 rounded cursor-pointer"
                      >
                        Clear logs
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto font-mono text-[10.5px] text-slate-200 py-3.5 space-y-1.5 pr-2 focus:outline-none">
                      {httpLogs.map((log, i) => (
                        <div key={i} className="whitespace-pre-wrap leading-relaxed">
                          {log.startsWith('[') ? (
                            <span className="text-slate-500 font-bold">{log.slice(0, 10)}</span>
                          ) : null}
                          <span className={log.includes('200 OK') ? 'text-emerald-400 font-semibold' : log.includes('GET') || log.includes('POST') ? 'text-cyan-400' : 'text-slate-250'}>
                            {log.startsWith('[') ? log.slice(10) : log}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-slate-900 rounded-lg p-2.5 border border-slate-850/60 text-[9.5px] text-slate-450 leading-relaxed shrink-0">
                      <p className="font-bold text-slate-300">💡 提示:</p>
                      <p>这里模拟摄像头比对结果发起的回调通知。在配置了主微服务地址后，该接口将自动向核心API代理上报1:N匹配比率。</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MCP Tool configuration */}
            {activeTab === ActiveTab.McpTool && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="mcp-tool-view">
                <div className="flex items-center justify-between pb-4 border-b border-slate-105">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl border border-blue-102">
                      <Sliders size={22} />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-800">MCP (Model Context Protocol) 插件通信</h2>
                      <p className="text-xs text-slate-400">进行多系统智能体之间的人脸特征知识库和授权上下文互通</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 font-semibold leading-none">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>服务对齐中 (Ping: 4ms)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left block list of tools */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-3">
                      <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase">活跃工具接口声明</h3>
                      
                      <div className="space-y-2.5">
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <code className="block text-xs font-mono font-bold text-blue-600">get_biometric_indexes</code>
                          <span className="text-[10px] text-slate-450">检索加载的所有注册人脸，返还高权重矢量点</span>
                        </div>
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <code className="block text-xs font-mono font-bold text-blue-600">trigger_alert_siren</code>
                          <span className="text-[10px] text-slate-450">向安全大屏强推警戒信号，拦截高危黑名单</span>
                        </div>
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <code className="block text-xs font-mono font-bold text-blue-600">search_vec_embedding</code>
                          <span className="text-[10px] text-slate-450">传入临时512维对偶值，计算数据库内距离</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
                      <h4 className="text-xs font-bold text-slate-700 uppercase mb-3">测试执行方法</h4>
                      <div className="space-y-4">
                        <select
                          value={mcpQuery}
                          onChange={(e) => setMcpQuery(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50/20 focus:outline-none focus:bg-white cursor-pointer transition-all leading-normal"
                        >
                          <option value="get_biometric_indexes">执行: get_biometric_indexes</option>
                          <option value="trigger_alert_siren">执行: trigger_alert_siren</option>
                          <option value="search_vec_embedding">执行: search_vec_embedding</option>
                        </select>

                        <button
                          type="button"
                          disabled={isMcpTesting}
                          onClick={triggerMcpTest}
                          className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          {isMcpTesting ? (
                            <>
                              <RefreshCw size={12} className="animate-spin" />
                              <span>引擎解码运行中...</span>
                            </>
                          ) : (
                            <span>Run Process Tool</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Terminal stdout MCP logs */}
                  <div className="md:col-span-7 bg-slate-950 rounded-2xl p-5 border border-slate-900 flex flex-col justify-between h-[390px]">
                    <div className="flex items-center justify-between border-b border-slate-900 pb-2.5 shrink-0">
                      <span className="text-[10px] text-blue-400 font-mono">STDOUT CONSOLE</span>
                      <button 
                        onClick={() => setMcpLogs(['主MCP池已清空。已重连核心。'])}
                        className="text-[10px] text-slate-550 hover:text-slate-350"
                      >
                        Reset console
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto font-mono text-[10.5px] text-slate-200 py-3 block space-y-1 pr-2">
                      {mcpLogs.map((log, i) => (
                        <div key={i} className="whitespace-pre text-slate-200 leading-relaxed font-sans">
                          {log}
                        </div>
                      ))}
                    </div>

                    <div className="text-[9px] text-slate-500 font-normal shrink-0 pt-2 border-t border-slate-900 leading-normal">
                      <span>Server status: IDLE | Embedded Agent Router mapped to local node services.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tag segment manager (TagMaintenance) */}
            {activeTab === ActiveTab.TagMaintenance && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="tag-maintenance-view">
                <div>
                  <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    系统内置标签目录列表
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">自定各种车辆、人脸或设备识别组对应的样式标签色彩区分</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Create tag Form */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs h-fit col-span-1">
                    <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase mb-4">录入新的自定分类标签</h3>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newTagName.trim()) return;
                        setTagList(prev => [
                          ...prev,
                          {
                            id: `T-${Date.now()}`,
                            name: newTagName.trim(),
                            color: newTagStyle,
                          }
                        ]);
                        setNewTagName('');

                        setActivities(prev => [
                          `新增了系统的标签标绘类别 [${newTagName}] | ${getLogTimestamp()}`,
                          ...prev
                        ]);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5">标签标签文字 *</label>
                        <input 
                          type="text" 
                          required
                          placeholder="例如: 外部保洁、黑名单货车" 
                          value={newTagName}
                          onChange={(e) => setNewTagName(e.target.value)}
                          className="w-full px-3 py-1.5 border border-slate-205 rounded-xl text-xs bg-slate-50/20 focus:outline-none focus:ring-1 focus:ring-blue-150"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 mb-1.5">标签主题背景样式</label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {[
                            { value: 'bg-blue-50 text-blue-700 border-blue-200', text: '经典天空蓝' },
                            { value: 'bg-rose-50 text-rose-700 border-rose-250', text: '警示西瓜红' },
                            { value: 'bg-emerald-50 text-emerald-700 border-emerald-205', text: '通行草皮绿' },
                            { value: 'bg-amber-100 text-amber-800 border-amber-300', text: '重要芒果金' }
                          ].map((style) => (
                            <div
                              key={style.value}
                              onClick={() => setNewTagStyle(style.value)}
                              className={`p-2 rounded-xl text-center border cursor-pointer text-[10px] font-medium transition-all ${
                                newTagStyle === style.value
                                  ? 'border-slate-800 bg-slate-100 ring-2 ring-slate-100'
                                  : 'border-slate-100 bg-slate-50/50'
                              }`}
                            >
                              <span className={`px-1.5 py-0.5 rounded ${style.value}`}>{style.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow cursor-pointer"
                      >
                        新增标签至目录
                      </button>
                    </form>
                  </div>

                  {/* List of active tags */}
                  <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-2xs space-y-4">
                    <h3 className="text-xs font-bold text-slate-850 tracking-wide uppercase">活跃标签实例库 ({tagList.length})</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tagList.map((tag) => (
                        <div 
                          key={tag.id}
                          className="p-3 border border-slate-100 rounded-xl bg-slate-50/40 flex items-center justify-between hover:border-slate-20s transition-all group"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-slate-400 font-bold">{tag.id}</span>
                            <span className={`px-2.5 py-0.5 rounded text-xs font-semibold border ${tag.color}`}>{tag.name}</span>
                          </div>

                          <button
                            onClick={() => {
                              setTagList(prev => prev.filter(t => t.id !== tag.id));
                              setActivities(prev => [
                                `注销了系统内置标签方案 [${tag.name}] | ${getLogTimestamp()}`,
                                ...prev
                              ]);
                            }}
                            className="p-1 text-slate-400 hover:text-rose-500 rounded hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Smart mobile terminal emulator (MobileDemo) */}
            {activeTab === ActiveTab.MobileDemo && (
              <div className="p-6 max-w-4xl mx-auto space-y-6" id="mobile-demo-view">
                <div className="text-center max-w-lg mx-auto">
                  <h1 className="text-lg font-black text-slate-800">
                    移动端扫脸鉴权模拟终端
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    模拟移动前端抓拍机、访客手机在离线状态自扫描生物特征，与后台1:N向量系统握手对齐的过程
                  </p>
                </div>

                <div className="flex justify-center py-4">
                  {/* iOS Device mockup frame frame */}
                  <div className="w-[310px] h-[580px] bg-slate-900 rounded-[44px] shadow-2xl border-[11px] border-slate-950 p-2.5 relative flex flex-col overflow-hidden ring-4 ring-slate-800/10">
                    
                    {/* Topnotch camera slot mock */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-b-2xl z-50 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-blue-900 rounded-full mr-2"></div>
                      <div className="w-12 h-1 bg-slate-900 rounded-full"></div>
                    </div>

                    {/* Simulating phone status bar info */}
                    <div className="flex items-center justify-between text-slate-400 text-[10px] px-5 pt-1.5 shrink-0 select-none">
                      <span className="font-bold text-white">09:41</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-semibold text-emerald-400">5G LTE</span>
                        <div className="w-5 h-2 bg-slate-700 rounded-md border border-slate-650/40 p-0.2 relative flex items-center">
                          <div className="w-3.5 h-1.2 bg-white rounded-xs"></div>
                        </div>
                      </div>
                    </div>

                    {/* Virtual app panel inside the smartphone mockup */}
                    <div className="flex-1 bg-slate-950 rounded-[30px] p-4 flex flex-col justify-between mt-2 overflow-hidden text-center">
                      
                      {/* Biometrics Camera simulated viewfinder */}
                      <div className="flex-1 relative rounded-2xl bg-slate-900 overflow-hidden border border-slate-850 flex items-center justify-center my-4 select-none">
                        <img 
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=220" 
                          alt="Face Finder Camera stream" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-85"
                        />
                        
                        {/* Real-time matrix animation scanner bar */}
                        {isMobileScanning && (
                          <div className="absolute inset-0 flex flex-col justify-between p-2">
                            {/* Scanning dot grid animation overlay */}
                            <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-400 shadow-md shadow-emerald-400/80 animate-bounce"></div>
                            
                            {/* Neon glowing matrix frame reticle */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-2 border-emerald-400 border-dashed rounded-full animate-spin"></div>
                          </div>
                        )}

                        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] text-slate-300 border border-slate-800">
                          {isMobileScanning ? '正在定位面部特征节点...' : 'Camera: Ready'}
                        </div>
                      </div>

                      {/* Output results */}
                      <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl h-24 flex flex-col justify-center gap-1.5 select-none shrink-0">
                        {isMobileScanning ? (
                          <span className="text-xs text-slate-400 animate-pulse">
                            正在通过边缘算法进行 1024d 权重比对...
                          </span>
                        ) : mobileResult ? (
                          <div className="text-center">
                            <span className={`text-xs font-bold block ${mobileResult.includes('成功') ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {mobileResult}
                            </span>
                            <span className="text-[10px] text-slate-500 mt-1 block">授权比率相似分位: 89.4分</span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            等待唤醒。请点击下方“开始扫脸比对”测试前端验证流程。
                          </span>
                        )}
                      </div>

                      {/* Primary Emulator Button */}
                      <button
                        type="button"
                        disabled={isMobileScanning}
                        onClick={triggerMobileScanner}
                        className={`w-full py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all shrink-0 uppercase tracking-widest mt-3 flex items-center justify-center gap-1.5 ${
                          isMobileScanning 
                            ? 'bg-slate-800 text-slate-500 border border-slate-700'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/10'
                        }`}
                      >
                        {isMobileScanning ? (
                          <>
                            <RefreshCw size={12} className="animate-spin" />
                            <span>特征扫描中</span>
                          </>
                        ) : (
                          <>
                            <Smartphone size={12} fill="white" />
                            <span>开始扫脸比对</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* 5. OVERLAYS Modal: 1:N Vector Search Dialog */}
      <VectorSearchModal 
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        faces={faces}
      />

      {/* 6. OVERLAYS Modal: Algorithm & Settings config slider */}
      <AlgorithmConfigModal 
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        config={algorithmConfig}
        onSaveConfig={handleSaveConfig}
      />
    </div>
  );
}
