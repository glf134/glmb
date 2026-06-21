import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  FileCheck, 
  Activity, 
  ShieldAlert, 
  Image as ImageIcon, 
  UserPlus, 
  Settings2, 
  Eye, 
  Cpu, 
  RefreshCw,
  Camera,
  X,
  Sparkles
} from 'lucide-react';
import { FaceArchive, PhotoSample } from '../types';

interface FaceListProps {
  faces: FaceArchive[];
  samples: PhotoSample[];
  onAddFace: (newFace: Omit<FaceArchive, 'id' | 'createTime' | 'sampleCount'>, initialPhotoUri?: string) => void;
  onDeleteFace: (faceId: string) => void;
  onAddSample: (faceId: string, url: string, isAbnormal: boolean) => void;
  onDeleteSample: (sampleId: string) => void;
  onTriggerIndex: (faceId: string) => void;
  onEnterDashboard: () => void;
}

const PRESET_AVATARS = [
  { name: '男高管', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { name: '女经理', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { name: '技术极客', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
  { name: '年轻女学者', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200' },
  { name: '侧脸低对比(推荐测试异常)', url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200' },
  { name: '极暗光线(推荐测试异常)', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200' },
];

export default function FaceList({
  faces,
  samples,
  onAddFace,
  onDeleteFace,
  onAddSample,
  onDeleteSample,
  onTriggerIndex,
  onEnterDashboard,
}: FaceListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'normal' | 'blacklist' | 'whitelist'>('all');
  
  // Registration Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newFaceName, setNewFaceName] = useState('');
  const [newFaceCategory, setNewFaceCategory] = useState<'normal' | 'blacklist' | 'whitelist'>('normal');
  const [newFaceRemarks, setNewFaceRemarks] = useState('');
  const [selectedAvatarUrl, setSelectedAvatarUrl] = useState(PRESET_AVATARS[0].url);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [includeInitialSample, setIncludeInitialSample] = useState(true);

  // Expanded Face view for managing photos
  const [expandedFaceId, setExpandedFaceId] = useState<string | null>(null);
  const [isPhotoFormOpen, setIsPhotoFormOpen] = useState(false);
  const [selectedSampleFaceId, setSelectedSampleFaceId] = useState<string | null>(null);
  const [newSampleUrl, setNewSampleUrl] = useState(PRESET_AVATARS[1].url);
  const [newSampleIsAbnormal, setNewSampleIsAbnormal] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [validationStage, setValidationStage] = useState('');

  // Handle addition of a single Face Archive
  const handleCreateFace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaceName.trim()) return;

    const finalAvatar = customAvatarUrl.trim() || selectedAvatarUrl;
    onAddFace({
      name: newFaceName,
      category: newFaceCategory,
      remarks: newFaceRemarks || '管理员手动录入',
      avatarUrl: finalAvatar,
      status: includeInitialSample ? 'pending' : 'inactive',
    }, includeInitialSample ? finalAvatar : undefined);

    // Reset Form
    setNewFaceName('');
    setNewFaceCategory('normal');
    setNewFaceRemarks('');
    setSelectedAvatarUrl(PRESET_AVATARS[0].url);
    setCustomAvatarUrl('');
    setIncludeInitialSample(true);
    setIsFormOpen(false);
  };

  // Simulated face evaluation scanner
  const handleCreateSampleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSampleFaceId) return;

    setIsEvaluating(true);
    setValidationStage('正在加载样本图片...');
    
    // Simulate multi-stage AI analysis pipeline
    setTimeout(() => {
      setValidationStage('定位面部特征锥点中 (Aligning Landmarks)...');
      setTimeout(() => {
        setValidationStage('测定光照度与倾斜角 (Evaluating Face Quality Metric)...');
        setTimeout(() => {
          setValidationStage('提取 512d 深度面部特征向量 (Generating Vectors)...');
          setTimeout(() => {
            onAddSample(selectedSampleFaceId, newSampleUrl, newSampleIsAbnormal);
            setIsEvaluating(false);
            setIsPhotoFormOpen(false);
            setSelectedSampleFaceId(null);
          }, 600);
        }, 500);
      }, 500);
    }, 400);
  };

  // Filter Faces array
  const filteredFaces = faces.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || f.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'all' || f.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-white p-6" id="face-list-container">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            人脸档案管理 
            <span className="text-xs font-normal text-slate-400 bg-slate-100 rounded-full px-2.5 py-0.5" id="face-count-badge">
              共 {faces.length} 个档案
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">注册授权人员的档案数据库，管理黑白名单库及录入合格的对比照片。</p>
        </div>

        {/* Action Header bar */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onEnterDashboard}
            className="flex items-center gap-1.5 bg-white border border-slate-200 text-[#3b82f6] px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shadow-sm hover:bg-blue-50/20 hover:border-blue-200 transition"
          >
            <Settings2 size={14} />
            <span>进入人脸库设置 ( dashboard )</span>
          </button>

          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-1.5 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shadow-sm hover:bg-blue-700 transition"
          >
            <UserPlus size={14} />
            <span>注册新增人脸</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-[0_1px_2px_rgba(0,0,0,0.01)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索人员姓名或档案 ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 hover:bg-slate-50 transition"
          />
        </div>

        {/* Tab Filters */}
        <div className="flex bg-slate-100 p-0.5 rounded-xl text-[11px]" id="filter-tabs">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${categoryFilter === 'all' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
          >
            全部类型
          </button>
          <button
            onClick={() => setCategoryFilter('normal')}
            className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${categoryFilter === 'normal' ? 'bg-white text-[#3b82f6] shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
          >
            普通人脸
          </button>
          <button
            onClick={() => setCategoryFilter('blacklist')}
            className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${categoryFilter === 'blacklist' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
          >
            黑名单
          </button>
          <button
            onClick={() => setCategoryFilter('whitelist')}
            className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${categoryFilter === 'whitelist' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
          >
            白名单
          </button>
        </div>
      </div>

      {/* Grid or Table Card Listing for Face Archives */}
      <div className="space-y-4">
        {filteredFaces.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-slate-200 py-12 text-center text-slate-400 text-xs">
            没有找到符合筛选条件的档案记录
          </div>
        ) : (
          filteredFaces.map(face => {
            const facePhotos = samples.filter(s => s.faceId === face.id);
            return (
              <div 
                key={face.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-md transition-all duration-300"
                id={`face-card-${face.id}`}
              >
                {/* Collapsed Top Header row */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* Person Avatar Profile Circle */}
                    <div className="relative shrink-0">
                      <img 
                        src={face.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'} 
                        alt={face.name} 
                        className="h-12 w-12 rounded-xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {/* Active Status Ring badge */}
                      <span className={`absolute -bottom-1 -right-1 h-3.5 w-3.5 border-2 border-white rounded-full ${
                        face.category === 'normal' ? 'bg-[#3b82f6]' : face.category === 'blacklist' ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'
                      }`} />
                    </div>

                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <h3 className="font-bold text-slate-800 text-[14px]">{face.name}</h3>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                          face.category === 'normal' 
                            ? 'bg-blue-50 text-blue-600' 
                            : face.category === 'blacklist' 
                            ? 'bg-rose-50 text-rose-600' 
                            : 'bg-emerald-50 text-emerald-600'
                        }`}>
                          {face.category === 'normal' ? '普通人脸' : face.category === 'blacklist' ? '黑名单' : '白名单'}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 mt-1.5 font-normal">
                        <span>ID: <code className="font-mono font-semibold text-slate-500">{face.id}</code></span>
                        <span className="text-slate-200">|</span>
                        <span>注册时间: {face.createTime}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right hand columns: stats and action buttons */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    {/* Samples count and indexing badge */}
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-400 font-normal">照片样本</div>
                      <div className="font-bold text-slate-800 mt-0.5 flex items-center justify-end gap-1">
                        <span>{facePhotos.length}</span>
                        <span className="text-[10px] text-slate-400 font-normal">张</span>
                      </div>
                    </div>

                    {/* Vectorizing Status Tag */}
                    <div className="text-left sm:text-center">
                      <div className="text-xs text-slate-400 font-normal">向量索引状态</div>
                      <div className="mt-1">
                        {face.status === 'indexed' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                            已入库
                          </span>
                        ) : face.status === 'pending' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100 animate-pulse">
                            待索引
                          </span>
                        ) : face.status === 'failed' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-100">
                            索引失败
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-200/60">
                            未启用
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quick Button Panel */}
                    <div className="flex items-center gap-1.5 border-l border-slate-100 pl-4">
                      {/* Show/Hide details folders */}
                      <button
                        onClick={() => {
                          setExpandedFaceId(expandedFaceId === face.id ? null : face.id);
                        }}
                        className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition cursor-pointer"
                        title="查看/上传详细照片样本文件"
                      >
                        <Eye size={15} />
                      </button>

                      {/* Launch indexing button manually */}
                      {face.status !== 'indexed' && (
                        <button
                          onClick={() => onTriggerIndex(face.id)}
                          className="p-2 text-amber-500 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition cursor-pointer"
                          title="开始特种提取与对比向量建立"
                        >
                          <RefreshCw size={15} />
                        </button>
                      )}

                      {/* Delete Face Archive */}
                      <button
                        onClick={() => onDeleteFace(face.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                        title="清除本档案记录 (将连同所有关联样本清除)"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded photo manager sub-frame */}
                {expandedFaceId === face.id && (
                  <div className="border-t border-slate-50 bg-slate-50/10 p-5 rounded-b-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <ImageIcon size={13} className="text-slate-400" />
                        照片样本库
                      </h4>
                      <button
                        onClick={() => {
                          setSelectedSampleFaceId(face.id);
                          setNewSampleUrl(PRESET_AVATARS[Math.floor(Math.random() * PRESET_AVATARS.length)].url);
                          setNewSampleIsAbnormal(false);
                          setIsPhotoFormOpen(true);
                        }}
                        className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        <Plus size={12} /> 添加样本照片
                      </button>
                    </div>

                    {/* Photos list */}
                    {facePhotos.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-400 border border-dashed border-slate-100 rounded-xl bg-slate-50/30">
                        当前人脸档案没有任何照片样本，可能导致比对精度降低，请立即录入合格对比照
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {facePhotos.map(photo => (
                          <div 
                            key={photo.id}
                            className="bg-white rounded-xl border border-slate-100 p-2.5 shadow-sm group hover:border-slate-200 transition-all flex flex-col justify-between"
                          >
                            <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-50">
                              <img 
                                src={photo.imageUrl} 
                                alt="Face clip" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />

                              {/* Abnormal ribbon tag */}
                              {photo.status === 'failed' && (
                                <span className="absolute top-1 left-1 bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-md font-semibold flex items-center gap-0.5">
                                  <ShieldAlert size={9} /> 异常样本
                                </span>
                              )}
                              
                              {/* Overlay controls on hover */}
                              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                <button
                                  onClick={() => onDeleteSample(photo.id)}
                                  className="p-1.5 bg-rose-600 rounded-lg text-white hover:bg-rose-700 hover:scale-105 transition"
                                  title="移除样本照片"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>

                            {/* Info */}
                            <div className="mt-2.5 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-slate-500">
                                <span>质检分:</span>
                                <span className={`font-semibold ${photo.status === 'passed' ? 'text-emerald-600' : 'text-rose-500'}`}>
                                  {photo.qualityScore.toFixed(1)}分
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-[10px] text-slate-500">
                                <span>置信度:</span>
                                <span className="font-semibold text-slate-700">{(photo.confidence * 100).toFixed(1)}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* MODAL 1: Registration Dialog */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[100] backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-bold text-slate-800 text-[15px] flex items-center gap-2">
                <UserPlus size={16} className="text-blue-600" />
                注册授权新档案
              </h2>
              <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateFace} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">档案拥有者姓名 *</label>
                <input
                  type="text"
                  required
                  placeholder="请输入真实的档案人名称 (如: 王小华)"
                  value={newFaceName}
                  onChange={(e) => setNewFaceName(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">权限分类类别</label>
                <select
                  value={newFaceCategory}
                  onChange={(e) => setNewFaceCategory(e.target.value as any)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                >
                  <option value="normal">普通人脸 (普通授权或日常职员账户)</option>
                  <option value="blacklist">黑名单 (高危阻隔或未报备外部客户)</option>
                  <option value="whitelist">白名单 (VIP特设人员或外部到访高管)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 font-medium">默认模板或头像</label>
                <div className="grid grid-cols-3 gap-2.5 mb-2">
                  {PRESET_AVATARS.map((avatar, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setSelectedAvatarUrl(avatar.url);
                        setCustomAvatarUrl('');
                      }}
                      className={`relative rounded-xl overflow-hidden aspect-square border-2 transition ${
                        selectedAvatarUrl === avatar.url && !customAvatarUrl
                          ? 'border-blue-600 shadow-md ring-2 ring-blue-100'
                          : 'border-slate-100 shadow-sm opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={avatar.url} alt={avatar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] py-0.5 text-center truncate">
                        {avatar.name}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-2.5">
                  <label className="block text-[10px] text-slate-400 mb-1">或者复制海报/网页的高质量人脸 URL 粘贴到下面：</label>
                  <input
                    type="url"
                    placeholder="如: https://images.unsplash.com/photo-..."
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">备注信息</label>
                <textarea
                  placeholder="输入此档案建档原因、工牌、访问级别等说明。"
                  value={newFaceRemarks}
                  onChange={(e) => setNewFaceRemarks(e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              {/* Dynamic check trigger */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="include-initial"
                  checked={includeInitialSample}
                  onChange={(e) => setIncludeInitialSample(e.target.checked)}
                  className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-100"
                />
                <label htmlFor="include-initial" className="text-xs text-slate-500 cursor-pointer select-none">
                  自动将上述头像做为 <strong className="text-[#3b82f6]">第 1 张已校验对比样本</strong> 直接录入，省去质检
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 hover:bg-slate-50 text-slate-500 border border-slate-200 rounded-xl text-xs font-medium cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-sm flex items-center gap-1"
                >
                  <Sparkles size={13} />
                  确认注册建档
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Add Photo Sample with Simulated Scanning Pipeline */}
      {isPhotoFormOpen && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[100] backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-slate-150 p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-800 text-[14px] flex items-center gap-1.5">
                <Camera size={16} className="text-blue-500" />
                新增审核样本文件 (质检检验)
              </h3>
              <button 
                onClick={() => {
                  if (!isEvaluating) {
                    setIsPhotoFormOpen(false);
                    setSelectedSampleFaceId(null);
                  }
                }} 
                className="text-slate-400 hover:text-slate-600 p-1"
                disabled={isEvaluating}
              >
                <X size={16} />
              </button>
            </div>

            {isEvaluating ? (
              /* Simulated evaluate scanner animation overlay */
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                <div className="relative w-44 h-44 border-4 border-dashed border-blue-200 rounded-2xl overflow-hidden p-1 bg-slate-100">
                  <img src={newSampleUrl} alt="Preview" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                  
                  {/* Glowing Laser overlay Scanner Bar */}
                  <div className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_12px_#3b82f6] animate-bounce top-0" style={{ animationDuration: '2s' }} />
                  
                  {/* Target grid overlay corner lines */}
                  <div className="absolute top-3 left-3 border-t-2 border-l-2 border-blue-500 w-4 h-4" />
                  <div className="absolute top-3 right-3 border-t-2 border-r-2 border-blue-500 w-4 h-4" />
                  <div className="absolute bottom-3 left-3 border-b-2 border-l-2 border-blue-500 w-4 h-4" />
                  <div className="absolute bottom-3 right-3 border-b-2 border-r-2 border-blue-500 w-4 h-4" />
                </div>

                <div className="space-y-1.5 px-4">
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700">
                    <RefreshCw size={13} className="animate-spin text-blue-500" />
                    <span>模型比对计算中</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono italic max-w-xs">{validationStage}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateSampleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2">选择对比照片</label>
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {PRESET_AVATARS.map((avatar, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setNewSampleUrl(avatar.url)}
                        className={`relative rounded-xl overflow-hidden aspect-square border-2 transition ${
                          newSampleUrl === avatar.url
                            ? 'border-blue-600 shadow-md ring-2 ring-blue-100'
                            : 'border-slate-100 shadow-sm opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={avatar.url} alt={avatar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] py-0.5 text-center truncate">
                          {avatar.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">图片 URL (也可直接黏贴)</label>
                    <input
                      type="url"
                      placeholder="照片 https://"
                      value={newSampleUrl}
                      onChange={(e) => setNewSampleUrl(e.target.value)}
                      className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>
                </div>

                {/* Simulated abnormal photo option */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-150">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="is-abnormal-opt"
                      checked={newSampleIsAbnormal}
                      onChange={(e) => setNewSampleIsAbnormal(e.target.checked)}
                      className="h-4 w-4 text-rose-500 border-slate-300 rounded focus:ring-rose-100 mt-0.5"
                    />
                    <div>
                      <label htmlFor="is-abnormal-opt" className="text-xs font-semibold text-slate-700 cursor-pointer select-none flex items-center gap-1 hover:text-rose-600 transition">
                        <ShieldAlert size={12} className="inline text-rose-500" />
                        模拟异常低质量照片样本
                      </label>
                      <p className="text-[10px] text-slate-400 mt-1">
                        勾选后将生成模糊度超标、侧脸角度过大的伪属性，无法通过面部检测。这适用于测试控制台的 <strong>“异常照片”</strong> 以及仪表盘的红色计数！
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPhotoFormOpen(false);
                      setSelectedSampleFaceId(null);
                    }}
                    className="px-4 py-1.5 hover:bg-slate-50 text-slate-500 border border-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer shadow-sm flex items-center gap-1"
                  >
                    <span>提交检测质检</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
