import React from 'react';
import { 
  LayoutDashboard,
  Cpu, 
  Compass, 
  User, 
  Database, 
  BrainCircuit, 
  Zap, 
  Sliders, 
  Tag, 
  Smartphone, 
  ChevronLeft,
  ChevronRight,
  Settings,
  Bell,
  Home,
  Moon,
  Sun,
  LogOut,
  Shield
} from 'lucide-react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isSecondaryOpen: boolean;
  toggleSecondary: () => void;
  onEnterDashboard: () => void;
  isDashboardActive: boolean;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  isSecondaryOpen,
  toggleSecondary,
  onEnterDashboard,
  isDashboardActive,
  darkMode,
  toggleDarkMode,
}: SidebarProps) {

  // Main menu categories according to the Chinese labeling in the screenshot
  const menuGroups = [
    {
      label: null,
      items: [
        { id: ActiveTab.Overview, label: '概览', icon: LayoutDashboard },
        { id: ActiveTab.ModelCenter, label: '模型中心', icon: Cpu },
      ]
    },
    {
      label: '智能体中心',
      items: [
        { id: ActiveTab.DeviceManagement, label: '智能体广场', icon: Compass },
        { id: ActiveTab.FaceManagement, label: '我的智能体', icon: User },
      ]
    },
    {
      label: '知识管理',
      items: [
        { id: ActiveTab.LicensePlate, label: '知识库', icon: Database },
      ]
    },
    {
      label: '长效记忆',
      items: [
        { id: ActiveTab.CustomAssets, label: '记忆维护', icon: BrainCircuit },
      ]
    },
    {
      label: '插件中心',
      items: [
        { id: ActiveTab.HttpTool, label: 'HTTP工具', icon: Zap },
        { id: ActiveTab.McpTool, label: 'MCP工具', icon: Sliders },
      ]
    },
    {
      label: '基础数据',
      items: [
        { id: ActiveTab.TagMaintenance, label: '标签维护', icon: Tag },
        { id: ActiveTab.MobileDemo, label: '移动端示例', icon: Smartphone },
      ]
    }
  ];

  // Map absolute backward compatibility click triggers
  const handleItemClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
  };

  return (
    <div className={`flex h-screen select-none shrink-0 transition-colors duration-305 ${darkMode ? 'bg-[#12101f]' : 'bg-[#F7F8FE]'}`} id="main-sidebar-container">
      {/* 1st Tier - Narrow Outer Ribbon Strip */}
      <div 
        className={`w-[72px] flex flex-col items-center py-5 justify-between shrink-0 transition-all duration-305 ${
          darkMode 
            ? `bg-[#12101f] ${isSecondaryOpen ? 'border-r border-[#222035]' : 'border-r-0'}` 
            : `bg-[#F7F8FE] ${isSecondaryOpen ? 'border-r border-[#E8EBFA]' : 'border-r-0'}`
        }`} 
        id="outer-ribbon"
      >
        {/* Top App Logo Shield */}
        <div className="flex flex-col items-center gap-6 w-full">
          <div 
            className="w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-500 rounded-[20px] flex items-center justify-center font-bold text-white shadow-[0_8px_16px_rgba(37,99,235,0.2)] hover:shadow-[0_12px_20px_rgba(37,99,235,0.3)] hover:scale-105 transition-all duration-300 cursor-pointer"
            id="logo-button"
            onClick={onEnterDashboard}
            title="智能体平台"
          >
            <Shield size={22} className="text-white" />
          </div>

          {/* Quick-actions column */}
          <div className="flex flex-col gap-4 w-full items-center px-1 mt-4">
            {/* Home Icon Button (Overview) */}
            <button 
              className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer relative ${
                activeTab === ActiveTab.Overview
                  ? 'bg-[#2b56f5] text-white shadow-[0_10px_22px_rgba(43,86,245,0.32)] border border-transparent'
                  : darkMode
                    ? 'bg-[#1c1a2e] text-[#8fa0dd] border border-[#2b2940] shadow-xs hover:text-white hover:border-[#383556]'
                    : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:-translate-y-0.5 hover:text-blue-600'
              }`}
              onClick={() => handleItemClick(ActiveTab.Overview)}
              title="概览首页"
            >
              <Home size={20} />
            </button>

            {/* BrainCircuit Icon Button (My Agents) */}
            <button 
              className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer relative ${
                activeTab === ActiveTab.FaceManagement || activeTab === ActiveTab.DeviceManagement
                  ? 'bg-[#2b56f5] text-white shadow-[0_10px_22px_rgba(43,86,245,0.32)] border border-transparent'
                  : darkMode
                    ? 'bg-[#1c1a2e] text-[#8fa0dd] border border-[#2b2940] shadow-xs hover:text-white hover:border-[#383556]'
                    : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:-translate-y-0.5 hover:text-blue-600'
              }`}
              onClick={() => handleItemClick(ActiveTab.FaceManagement)}
              title="我的智能体"
            >
              <BrainCircuit size={20} />
            </button>

            {/* Cpu Icon Button (Model Center) */}
            <button 
              className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer relative ${
                activeTab === ActiveTab.ModelCenter
                  ? 'bg-[#2b56f5] text-white shadow-[0_10px_22px_rgba(43,86,245,0.32)] border border-transparent'
                  : darkMode
                    ? 'bg-[#1c1a2e] text-[#8fa0dd] border border-[#2b2940] shadow-xs hover:text-white hover:border-[#383556]'
                    : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:-translate-y-0.5 hover:text-blue-600'
              }`}
              onClick={() => handleItemClick(ActiveTab.ModelCenter)}
              title="模型中心"
            >
              <Cpu size={20} />
            </button>

            {/* Database Icon Button (Knowledge Base) */}
            <button 
              className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer relative ${
                activeTab === ActiveTab.LicensePlate
                  ? 'bg-[#2b56f5] text-white shadow-[0_10px_22px_rgba(43,86,245,0.32)] border border-transparent'
                  : darkMode
                    ? 'bg-[#1c1a2e] text-[#8fa0dd] border border-[#2b2940] shadow-xs hover:text-white hover:border-[#383556]'
                    : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:-translate-y-0.5 hover:text-blue-600'
              }`}
              onClick={() => handleItemClick(ActiveTab.LicensePlate)}
              title="知识库"
            >
              <Database size={20} />
            </button>
          </div>
        </div>

        {/* Bottom utility icons */}
        <div className="flex flex-col gap-4 items-center w-full px-1">
          {/* Toggle button to expand/collapse secondary sidebar */}
          <button 
            onClick={toggleSecondary}
            className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer ${
              darkMode
                ? 'bg-[#1c1a2e] text-[#8fa0dd] border border-[#2b2940] hover:text-white hover:border-[#383556]'
                : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:text-blue-600 hover:-translate-y-0.5'
            }`}
            title={isSecondaryOpen ? "收起侧边栏" : "展开侧边栏"}
          >
            {isSecondaryOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>

          {/* Theme Switcher Button */}
          <button 
            onClick={toggleDarkMode}
            className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer ${
              darkMode
                ? 'bg-[#1c1a2e] text-amber-400 border border-[#2b2940] hover:text-amber-300 hover:scale-105 shadow-[0_0_12px_rgba(245,158,11,0.15)] hover:border-[#383556]'
                : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:text-blue-600 hover:-translate-y-0.5'
            }`}
            title={darkMode ? "切换至浅色模式" : "切换至深色模式"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Clean logout action */}
          <button 
            className={`w-12 h-12 flex items-center justify-center rounded-[20px] transition-all duration-300 cursor-pointer ${
              darkMode
                ? 'bg-[#1c1a2e] text-[#8fa0dd] border border-[#2b2940] hover:text-rose-455 hover:border-[#383556]'
                : 'bg-white text-[#8fa0dd] border border-[#eef1ff] shadow-[0_8px_16px_rgba(148,163,184,0.06),0_2px_4px_rgba(148,163,184,0.02)] hover:shadow-[0_12px_24px_rgba(148,163,184,0.12)] hover:text-rose-500 hover:-translate-y-0.5'
            }`}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* 2nd Tier - Secondary Wide Sidebar Panel with a silky width slide transition */}
      <div 
        className={`flex flex-col py-5 relative transition-all duration-300 ease-in-out overflow-hidden shrink-0 ${
          isSecondaryOpen ? 'w-[230px] opacity-100' : 'w-0 opacity-0 pointer-events-none'
        } ${darkMode ? 'bg-[#12101f]' : 'bg-[#F7F8FE]'}`}
        id="secondary-sidebar"
      >
        <div className="w-[230px] flex flex-col h-full shrink-0">
          {/* Sidebar Top Section */}
          <div className="px-5 mb-5 flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className={`text-base font-bold tracking-tight ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>智能体平台</h2>
              <span className={`text-[10px] font-bold tracking-[0.12em] mt-0.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>MANAGEMENT TOOL</span>
            </div>
            
            <button 
              onClick={toggleSecondary}
              className={`p-1.5 rounded-lg cursor-pointer transition-all border shadow-xs ${
                darkMode 
                  ? 'text-slate-400 hover:text-slate-200 hover:bg-[#1c1a2e] border-[#2b2940]' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-white border-transparent hover:border-slate-200/50'
              }`}
              title="收起侧边栏"
            >
              <ChevronLeft size={16} />
            </button>
          </div>

          {/* Navigation with Categories */}
          <div className="flex-1 overflow-y-auto px-3.5 space-y-4 pt-1" id="secondary-nav-container">
            {menuGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="space-y-1">
                {group.label && (
                  <h3 className={`px-3 text-[10px] font-bold tracking-wider mb-2 mt-3 uppercase ${
                    darkMode ? 'text-blue-400' : 'text-[#8fa0dd]'
                  }`}>
                    {group.label}
                  </h3>
                )}
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all duration-200 cursor-pointer font-medium border ${
                        isActive
                          ? darkMode
                            ? 'bg-[#2b56f5] text-white font-bold shadow-[0_4px_12px_rgba(43,86,245,0.2)] border-blue-500'
                            : 'bg-white text-blue-600 font-bold shadow-[0_4px_12px_rgba(37,99,235,0.04)] border-slate-200/60'
                          : darkMode
                            ? 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                            : 'text-slate-600 hover:bg-white/70 hover:text-slate-950 border-transparent hover:border-slate-200/30 hover:shadow-[0_2px_8px_rgba(0,0,0,0.01)]'
                      }`}
                    >
                      <Icon size={14} className={`${isActive ? (darkMode ? 'text-white' : 'text-[#2b56f5]') : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
