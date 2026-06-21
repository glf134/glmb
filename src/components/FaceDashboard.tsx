import React, { useState } from 'react';
import { 
  Search, 
  Settings as SettingsIcon, 
  RotateCw, 
  ArrowLeft,
  Activity,
  ShieldCheck,
  AlertOctagon,
  Clock,
  TrendingUp,
  FileHeart,
  FileCheck2
} from 'lucide-react';
import { FaceArchive, PhotoSample, AlgorithmConfig } from '../types';

interface FaceDashboardProps {
  faces: FaceArchive[];
  samples: PhotoSample[];
  config: AlgorithmConfig;
  onBack: () => void;
  onOpenSearch: () => void;
  onOpenConfig: () => void;
  activities: string[];
  onRefresh: () => void;
  refreshTime: string;
}

export default function FaceDashboard({
  faces,
  samples,
  config,
  onBack,
  onOpenSearch,
  onOpenConfig,
  activities,
  onRefresh,
  refreshTime,
}: FaceDashboardProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Trigger refresh animation
  const handleRefreshClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      onRefresh();
    }, 600);
  };

  // 1. Calculations for upper 4 cards
  const faceCount = faces.length;
  const passedSamples = samples.filter(s => s.status === 'passed').length;
  const inactiveFacesCount = faces.filter(f => f.status === 'inactive').length;
  
  // Indexed calculation
  const indexedFacesCount = faces.filter(f => f.status === 'indexed').length;
  const indexedPercentage = faceCount > 0 ? Math.round((indexedFacesCount / faceCount) * 100) : 0;

  // Abnormal photos (passed has status === 'passed', abnormal has status === 'failed')
  const abnormalSamples = samples.filter(s => s.status === 'failed').length;

  // 2. Archive Categories breakdown (普通人脸, 黑名单, 白名单)
  const normalFaces = faces.filter(f => f.category === 'normal').length;
  const blacklistFaces = faces.filter(f => f.category === 'blacklist').length;
  const whitelistFaces = faces.filter(f => f.category === 'whitelist').length;

  // 3. Sample Categories breakdown
  const normalSamples = samples.filter(s => {
    const parent = faces.find(f => f.id === s.faceId);
    return parent?.category === 'normal';
  }).length;
  
  const blacklistSamples = samples.filter(s => {
    const parent = faces.find(f => f.id === s.faceId);
    return parent?.category === 'blacklist';
  }).length;
  
  const whitelistSamples = samples.filter(s => {
    const parent = faces.find(f => f.id === s.faceId);
    return parent?.category === 'whitelist';
  }).length;

  const totalSamplesCount = samples.length;

  // 4. Vector processing counts
  const pendingIndexing = faces.filter(f => f.status === 'pending').length;
  const failedIndexing = faces.filter(f => f.status === 'failed').length;
  const inactiveIndexing = faces.filter(f => f.status === 'inactive').length;

  // 5. Detection and Quality Calculations
  const averageQuality = passedSamples > 0 
    ? (samples.filter(s => s.status === 'passed').reduce((sum, current) => sum + current.qualityScore, 0) / passedSamples).toFixed(1)
    : '--';

  let qualityRange = '-- ~ --';
  if (passedSamples > 0) {
    const activeSamples = samples.filter(s => s.status === 'passed');
    const scores = activeSamples.map(s => s.qualityScore);
    const min = Math.min(...scores).toFixed(0);
    const max = Math.max(...scores).toFixed(0);
    qualityRange = `${min} ~ ${max}`;
  }

  const averageConfidence = passedSamples > 0
    ? `${(samples.filter(s => s.status === 'passed').reduce((sum, current) => sum + current.confidence, 0) / passedSamples * 100).toFixed(1)}%`
    : '--';

  // 6. Sample Density: samples per face
  const sampleDensity = faceCount > 0 ? (totalSamplesCount / faceCount).toFixed(2) : '0.00';

  // Donut chart drawing math (SVG)
  // Radius: 36, Circumference: 226.2
  const drawDonutSegment = (value: number, total: number, strokeColor: string) => {
    if (total === 0 || value === 0) return null;
    const percentage = value / total;
    const strokeDash = 226.2 * percentage;
    const strokeOffset = 226.2 - strokeDash;
    return (
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="transparent"
        stroke={strokeColor}
        strokeWidth="11"
        strokeDasharray={`${strokeDash} ${strokeOffset}`}
        strokeDashoffset="56.5" // Start from 12 o'clock
        className="transition-all duration-700 ease-out"
        strokeLinecap="round"
      />
    );
  };

  return (
    <div className="flex-1 overflow-y-auto bg-white p-6" id="dashboard-container">
      {/* Top Breadcrumbs */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-normal mt-1" id="breadcrumbs">
          <span>人脸库设置</span>
          <span className="text-slate-300">/</span>
          <span>资产管理</span>
          <span className="text-slate-300">/</span>
          <span>人脸管理</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-500 font-medium">人脸库设置</span>
        </div>
      </div>

      {/* Title & Operations Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[26px] font-bold text-slate-900 tracking-tight" id="dashboard-title">
            人脸库设置
          </h1>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400" id="header-subtitle">
            <button
              onClick={onBack}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition font-medium cursor-pointer"
            >
              <ArrowLeft size={13} className="inline-block" /> 返回人脸管理
            </button>
            <span className="text-slate-200">|</span>
            <span>最后刷新：{refreshTime}</span>
          </div>
        </div>

        {/* Header Right Action Buttons */}
        <div className="flex items-center gap-2" id="header-actions">
          {/* Vector Search Button */}
          <button
            id="btn-vector-search"
            onClick={onOpenSearch}
            className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-[13px] font-medium transition cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.05)] active:scale-98"
          >
            <Search size={15} className="text-slate-400" />
            <span>向量检索</span>
          </button>

          {/* Algorithm Config Button */}
          <button
            id="btn-algorithm-config"
            onClick={onOpenConfig}
            className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-[13px] font-medium transition cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.05)] active:scale-98"
          >
            <SettingsIcon size={15} className="text-slate-400" />
            <span>算法与向量配置</span>
          </button>

          {/* Refresh Action Trigger */}
          <button
            id="btn-refresh"
            onClick={handleRefreshClick}
            disabled={isRefreshing}
            className="p-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-400 hover:text-slate-600 rounded-xl transition cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.05)] active:scale-95 disabled:opacity-50"
          >
            <RotateCw size={15} className={`transition-all ${isRefreshing ? 'animate-spin text-blue-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Grid Tier 1 - Four Cards (1:1 styling details) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5" id="metric-cards-grid">
        {/* Card 1: 人脸档案 */}
        <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.02)] border-t-[3.5px] border-blue-500 border-x border-b border-slate-100 p-5 flex flex-col justify-between h-[138px] transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
          <div>
            <span className="text-[12px] font-normal text-slate-400">人脸档案</span>
            <div className="text-[34px] font-bold text-slate-800 leading-none mt-2.5 tracking-tight">
              {faceCount}
            </div>
          </div>
          <div className="text-[11px] text-slate-400 font-normal">
            当前有效档案
          </div>
        </div>

        {/* Card 2: 照片样本 */}
        <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.02)] border-t-[3.5px] border-emerald-500 border-x border-b border-slate-100 p-5 flex flex-col justify-between h-[138px] transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
          <div>
            <span className="text-[12px] font-normal text-slate-400">照片样本</span>
            <div className="text-[34px] font-bold text-slate-800 leading-none mt-2.5 tracking-tight">
              {passedSamples}
            </div>
          </div>
          <div className="text-[11px] text-slate-400 font-normal">
            已通过检测质检
          </div>
        </div>

        {/* Card 3: 向量入库 */}
        <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.02)] border-t-[3.5px] border-violet-500 border-x border-b border-slate-100 p-5 flex flex-col justify-between h-[138px] transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
          <div>
            <span className="text-[12px] font-normal text-slate-400">向量入库</span>
            <div className="text-[34px] font-bold text-slate-800 leading-none mt-2.5 tracking-tight">
              {indexedFacesCount}
            </div>
          </div>
          <div className="text-[11px] text-slate-400 font-normal flex items-center gap-1">
            <span>{indexedPercentage}%</span>
          </div>
        </div>

        {/* Card 4: 异常照片 */}
        <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.02)] border-t-[3.5px] border-rose-500 border-x border-b border-slate-100 p-5 flex flex-col justify-between h-[138px] transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
          <div>
            <span className="text-[12px] font-normal text-slate-400">异常照片</span>
            <div className="text-[34px] font-bold text-slate-800 leading-none mt-2.5 tracking-tight">
              {abnormalSamples}
            </div>
          </div>
          <div className="text-[11px] text-slate-400 font-normal">
            需要重试或排查
          </div>
        </div>
      </div>

      {/* Grid Tier 2 - Ratio Donuts Side-by-Side (档案类别占比 & 样本类别占比) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5" id="ratio-charts-grid">
        {/* Chart Card 1: 档案类别占比 */}
        <div className="bg-white rounded-2xl border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] p-6 min-h-[220px]">
          <h2 className="text-[13.5px] font-bold text-slate-800 mb-5 tracking-wide">档案类别占比</h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 py-2">
            {/* SVG Pie Chart Container on Left */}
            <div className="relative w-[116px] h-[116px] shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background base circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  fill="transparent"
                  stroke="#f1f5f9"
                  strokeWidth="11"
                />
                
                {/* Dynamically layered custom slices */}
                {faceCount > 0 ? (
                  <>
                    {/* Blue: Normal face */}
                    {drawDonutSegment(normalFaces, faceCount, '#3b82f6')}
                    {/* Red: Blacklist */}
                    {drawDonutSegment(blacklistFaces, faceCount, '#ef4444')}
                    {/* Green: Whitelist */}
                    {drawDonutSegment(whitelistFaces, faceCount, '#10b981')}
                  </>
                ) : null}
              </svg>

              {/* Center Labels */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-300 font-semibold mb-0.5 leading-none">?</span>
                <span className="text-[20px] font-bold text-slate-800 leading-none">
                  {faceCount}
                </span>
              </div>
            </div>

            {/* Custom Styled Legends on Right */}
            <div className="flex-1 w-full space-y-4">
              {/* Type: Normal Face */}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3b82f6]" />
                  <span className="font-medium text-slate-500">普通人脸</span>
                </div>
                <div className="font-semibold text-slate-700">
                  {normalFaces}
                </div>
              </div>

              {/* Type: Blacklist */}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                  <span className="font-medium text-slate-500">黑名单</span>
                </div>
                <div className="font-semibold text-slate-700">
                  {blacklistFaces} 张
                </div>
              </div>

              {/* Type: Whitelist */}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                  <span className="font-medium text-slate-500">白名单</span>
                </div>
                <div className="font-semibold text-slate-700">
                  {whitelistFaces} 张
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Card 2: 样本类别占比 */}
        <div className="bg-white rounded-2xl border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] p-6 min-h-[220px]">
          <h2 className="text-[13.5px] font-bold text-slate-800 mb-5 tracking-wide">样本类别占比</h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 py-2">
            {/* SVG Pie Chart Container on Left */}
            <div className="relative w-[116px] h-[116px] shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background base circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  fill="transparent"
                  stroke="#f1f5f9"
                  strokeWidth="11"
                />

                {/* Dynamically layered custom slices if there are samples */}
                {totalSamplesCount > 0 ? (
                  <>
                    {/* Blue: Normal face */}
                    {drawDonutSegment(normalSamples, totalSamplesCount, '#3b82f6')}
                    {/* Red: Blacklist */}
                    {drawDonutSegment(blacklistSamples, totalSamplesCount, '#ef4444')}
                    {/* Green: Whitelist */}
                    {drawDonutSegment(whitelistSamples, totalSamplesCount, '#10b981')}
                  </>
                ) : null}
              </svg>

              {/* Center Labels */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-300 font-semibold mb-0.5 leading-none">?</span>
                <span className="text-[18px] font-bold text-slate-800 leading-none">
                  {totalSamplesCount} 张
                </span>
              </div>
            </div>

            {/* Custom Styled Legends on Right */}
            <div className="flex-1 w-full space-y-4">
              {/* Type: Normal Face */}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3b82f6]" />
                  <span className="font-medium text-slate-500">普通人脸</span>
                </div>
                <div className="font-semibold text-slate-700">
                  {normalSamples}
                </div>
              </div>

              {/* Type: Blacklist */}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                  <span className="font-medium text-slate-500">黑名单</span>
                </div>
                <div className="font-semibold text-slate-700">
                  {blacklistSamples} 张
                </div>
              </div>

              {/* Type: Whitelist */}
              <div className="flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                  <span className="font-medium text-slate-500">白名单</span>
                </div>
                <div className="font-semibold text-slate-700">
                  {whitelistSamples} 张
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Tier 3 - Horizontal Vector Processing Distribution & Quality Diagnostics side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5" id="vector-analytics-grid">
        {/* Left: 向量处理分布 - span 2 */}
        <div className="bg-white rounded-2xl border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] p-6 lg:col-span-2 min-h-[190px] flex flex-col justify-between">
          <div>
            <h2 className="text-[13.5px] font-bold text-slate-800 mb-5 tracking-wide">向量处理分布</h2>
            
            {/* Visual stacked horizontal bar layout matching 1:1 design */}
            <div className="my-5">
              {faceCount === 0 ? (
                // Placeholder State
                <div className="w-full h-8 bg-slate-50 border border-slate-100/50 rounded-xl flex items-center justify-center text-slate-300 text-xs font-normal" id="no-vector-data">
                  暂无数据分布
                </div>
              ) : (
                // Dynamic Stacked Range Bar
                <div className="w-full h-7 rounded-xl overflow-hidden flex bg-slate-100">
                  {/* Indexed - Green */}
                  {indexedFacesCount > 0 && (
                    <div 
                      style={{ width: `${(indexedFacesCount / faceCount) * 100}%` }}
                      className="bg-emerald-500 h-full flex items-center justify-center text-[10px] text-white font-bold transition-all"
                      title={`已入库: ${indexedFacesCount}`}
                    />
                  )}
                  {/* Pending - Orange */}
                  {pendingIndexing > 0 && (
                    <div 
                      style={{ width: `${(pendingIndexing / faceCount) * 100}%` }}
                      className="bg-amber-500 h-full flex items-center justify-center text-[10px] text-white font-bold transition-all bg-amber-500"
                      title={`待索引: ${pendingIndexing}`}
                    />
                  )}
                  {/* Failed - Red */}
                  {failedIndexing > 0 && (
                    <div 
                      style={{ width: `${(failedIndexing / faceCount) * 100}%` }}
                      className="bg-rose-500 h-full flex items-center justify-center text-[10px] text-white font-bold transition-all"
                      title={`索引失败: ${failedIndexing}`}
                    />
                  )}
                  {/* Inactive - Grey */}
                  {inactiveIndexing > 0 && (
                    <div 
                      style={{ width: `${(inactiveIndexing / faceCount) * 100}%` }}
                      className="bg-slate-400 h-full flex items-center justify-center text-[10px] text-white font-bold transition-all"
                      title={`未启用: ${inactiveIndexing}`}
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Legend Items aligned horizontally below */}
          <div className="grid grid-cols-4 gap-2 text-center text-xs mt-2">
            <div className="flex items-center gap-2 justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 block shrink-0" />
              <span className="text-slate-400 font-normal">已入库 <span className="font-semibold text-slate-700 ml-0.5">{indexedFacesCount}</span></span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500 block shrink-0" />
              <span className="text-slate-400 font-normal">待索引 <span className="font-semibold text-slate-700 ml-0.5">{pendingIndexing}</span></span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500 block shrink-0" />
              <span className="text-slate-400 font-normal">索引失败 <span className="font-semibold text-slate-700 ml-0.5">{failedIndexing}</span></span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400 block shrink-0" />
              <span className="text-slate-400 font-normal">未启用 <span className="font-semibold text-slate-700 ml-0.5">{inactiveIndexing}</span></span>
            </div>
          </div>
        </div>

        {/* Right: 检测与质量 - span 1 */}
        <div className="bg-white rounded-2xl border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] p-6 min-h-[190px]">
          <h2 className="text-[13.5px] font-bold text-slate-800 mb-5 tracking-wide">检测与质量</h2>
          
          <div className="space-y-4">
            {/* Metric row: Mean Quality Score */}
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
              <span className="text-slate-500 font-medium">平均质量分</span>
              <span className="font-semibold text-slate-800 text-[13px]">
                {averageQuality}
              </span>
            </div>

            {/* Metric row: Quality Interval range */}
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
              <span className="text-slate-500 font-medium">质量区间</span>
              <span className="font-semibold text-slate-800 text-[13px]">
                {qualityRange}
              </span>
            </div>

            {/* Metric row: Mean Confidence score */}
            <div className="flex items-center justify-between text-xs py-1.5">
              <span className="text-slate-500 font-medium">平均检测置信度</span>
              <span className="font-semibold text-slate-800 text-[13px]">
                {averageConfidence}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Tier 4 - Left Sample Density & Right Recent Activity List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5" id="bottom-charts-grid">
        {/* Left: 样本密度 - span 1 */}
        <div className="bg-white rounded-2xl border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] p-6 lg:col-span-1 min-h-[140px] flex flex-col justify-between">
          <h2 className="text-[13.5px] font-bold text-slate-800 tracking-wide">样本密度</h2>
          
          <div className="mt-4">
            <div className="text-[34px] font-extrabold text-slate-800 tracking-tight leading-none mb-1">
              {sampleDensity}
            </div>
            <span className="text-[10px] text-slate-400 font-normal">平均每个档案的照片样本数</span>
          </div>
        </div>

        {/* Right: 最近活动 - span 2 */}
        <div className="bg-white rounded-2xl border border-slate-100/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] p-6 lg:col-span-2 min-h-[140px]">
          <h2 className="text-[13.5px] font-bold text-slate-800 mb-4 tracking-wide">最近活动</h2>
          
          <div className="space-y-2.5 max-h-[90px] overflow-y-auto pr-2" id="activity-log-scroll">
            {activities.length === 0 ? (
              <div className="flex items-center justify-between text-xs text-slate-500 py-1.5 border-b border-slate-50">
                <span className="font-medium text-slate-400">最新样本入库</span>
                <span className="font-semibold text-slate-400">--</span>
              </div>
            ) : (
              activities.map((act, index) => {
                const parts = act.split('|');
                const action = parts[0] || '系统操作';
                const timestamp = parts[1] || '刚刚';
                const isAlert = act.toLowerCase().includes('abnormal') || act.includes('异常') || act.includes('失败');
                return (
                  <div key={index} className="flex items-center justify-between text-xs py-2 border-b border-slate-100/70 last:border-0 hover:bg-slate-50/50 rounded-lg px-2 -mx-2 transition-all">
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${isAlert ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`} />
                      <span className="text-slate-600 font-medium">{action}</span>
                    </div>
                    <div className="text-slate-400 text-[11px] font-mono flex items-center gap-1.5">
                      <Clock size={11} /> {timestamp}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
