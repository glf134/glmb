import React, { useState } from 'react';
import { 
  Search, 
  X, 
  ShieldAlert, 
  CheckCircle2, 
  Scan, 
  Sparkles, 
  ArrowRight,
  ImageIcon,
  RefreshCw,
  Eye,
  Info
} from 'lucide-react';
import { FaceArchive } from '../types';

interface VectorSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  faces: FaceArchive[];
}

const PRESET_QUERIES = [
  { name: '男高管 (高相似对偶群)', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', targetName: '张建国' },
  { name: '陌生黑名单比对样片', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200', targetName: 'none' },
  { name: '女经理 (高相似对偶群)', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', targetName: 'female' },
];

export default function VectorSearchModal({ isOpen, onClose, faces }: VectorSearchModalProps) {
  const [selectedPhoto, setSelectedPhoto] = useState(PRESET_QUERIES[0].url);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [matchingStatus, setMatchingStatus] = useState<'idle' | 'searching' | 'completed'>('idle');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  if (!isOpen) return null;

  const handleSimulateSearch = () => {
    setIsSearching(true);
    setMatchingStatus('searching');

    setTimeout(() => {
      // Logic for similarity matching based on current faces list:
      const currentUrl = customPhotoUrl.trim() || selectedPhoto;
      
      let computedResults: any[] = [];
      const hasPreMatchedTarget = PRESET_QUERIES.find(q => q.url === currentUrl);

      // Simple probabilistic matching to make the test extremely realistic and fun
      if (faces.length > 0) {
        computedResults = faces.map(face => {
          let score = 0.12 + Math.random() * 0.45; // default low similarity
          
          // Match criteria helper for preset selections
          if (hasPreMatchedTarget) {
            if (hasPreMatchedTarget.targetName === '张建国' && face.name === '张建国') {
              score = 0.942 + Math.random() * 0.04;
            } else if (hasPreMatchedTarget.targetName === 'female' && face.category === 'whitelist') {
              score = 0.915 + Math.random() * 0.06;
            } else if (hasPreMatchedTarget.targetName === 'none') {
              score = 0.05 + Math.random() * 0.25;
            }
          } else {
            // General query random match above 75% for fun
            if (Math.random() > 0.4) {
              score = 0.72 + Math.random() * 0.24;
            }
          }

          return {
            face,
            similarity: score,
          };
        }).sort((a, b) => b.similarity - a.similarity);
      }

      setSearchResults(computedResults);
      setIsSearching(false);
      setMatchingStatus('completed');
    }, 1600);
  };

  const getIntensityColor = (score: number) => {
    if (score >= 0.82) return 'text-emerald-500 bg-emerald-50 border-emerald-100';
    if (score >= 0.60) return 'text-amber-500 bg-amber-50 border-amber-100';
    return 'text-slate-400 bg-slate-50 border-slate-100';
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[100] backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl border border-slate-150 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scan className="text-blue-600 animate-pulse" size={18} />
            <span className="font-bold text-slate-800 text-[14.5px] tracking-wide">1:N 向量大尺度检索比对</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X size={16} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left aspect: query selector */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">选择查询比照图片</h3>

            <div className="grid grid-cols-3 gap-2">
              {PRESET_QUERIES.map((query, index) => {
                const isSelected = selectedPhoto === query.url && !customPhotoUrl;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      setSelectedPhoto(query.url);
                      setCustomPhotoUrl('');
                      setMatchingStatus('idle');
                    }}
                    className={`relative rounded-xl overflow-hidden aspect-square border-2 transition ${
                      isSelected
                        ? 'border-blue-600 shadow-md ring-2 ring-blue-100'
                        : 'border-slate-100 shadow-sm opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={query.url} alt={query.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] py-0.5 text-center truncate px-1">
                      {query.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 mb-1 font-medium">或者粘贴自定义网络人脸 URL：</label>
              <input
                type="url"
                placeholder="照片 https://"
                value={customPhotoUrl}
                onChange={(e) => {
                  setCustomPhotoUrl(e.target.value);
                  setMatchingStatus('idle');
                }}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Simulated Live Frame Image Preview area */}
            <div className="relative aspect-square max-w-[210px] mx-auto rounded-2xl overflow-hidden bg-slate-900 shadow-sm border border-slate-100 flex items-center justify-center">
              <img 
                src={customPhotoUrl.trim() || selectedPhoto} 
                className="w-full h-full object-cover" 
                alt="Matching query photo" 
                referrerPolicy="no-referrer"
              />

              {/* Laser Line Animation on Scanning status */}
              {matchingStatus === 'searching' && (
                <>
                  <div className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_12px_#2563eb] animate-bounce top-0 z-10" />
                  <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
                </>
              )}

              {/* Bounding box marker corners */}
              <div className="absolute top-4 left-4 border-t-2 border-l-2 border-blue-400 w-5 h-5" />
              <div className="absolute top-4 right-4 border-t-2 border-r-2 border-blue-400 w-5 h-5" />
              <div className="absolute bottom-4 left-4 border-b-2 border-l-2 border-blue-400 w-5 h-5" />
              <div className="absolute bottom-4 right-4 border-b-2 border-r-2 border-blue-400 w-5 h-5" />
            </div>

            <button
              onClick={handleSimulateSearch}
              disabled={isSearching}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md active:scale-98"
            >
              {isSearching ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>特征池极速散落计算中...</span>
                </>
              ) : (
                <>
                  <Search size={14} />
                  <span>开始多维度相似度比对模型</span>
                </>
              )}
            </button>
          </div>

          {/* Right aspect: candidate result order list */}
          <div className="border-l border-slate-50 pl-2 space-y-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>相似度检索结果</span>
              {matchingStatus === 'completed' && (
                <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md font-semibold">检索匹配成功</span>
              )}
            </h3>

            {matchingStatus === 'idle' && (
              <div className="h-[320px] flex flex-col items-center justify-center text-center text-slate-400 text-xs border border-dashed border-slate-200/80 rounded-xl p-4">
                <Info size={28} className="text-slate-300 mb-2" />
                <span>请从左侧选择目标比对特征样片并点击开始检索按钮。</span>
              </div>
            )}

            {matchingStatus === 'searching' && (
              <div className="h-[320px] flex flex-col items-center justify-center text-center text-slate-400 text-xs space-y-3">
                <div className="h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-slate-500 font-medium">模型索引深度拓扑搜索...</span>
                <p className="text-[9px] text-slate-400 italic font-mono max-w-[200px]">Querying Cosine Similarity in base-64 512d face archives...</p>
              </div>
            )}

            {matchingStatus === 'completed' && (
              <div className="space-y-3 h-[320px] overflow-y-auto pr-1" id="vector-search-results-scroller">
                {searchResults.length === 0 ? (
                  <div className="text-center text-slate-400 py-12 text-xs">
                    当前档案库中没有任何注册人脸，无法建立相似对比。请先去注册人脸！
                  </div>
                ) : (
                  searchResults.map((result, index) => {
                    const matchedScore = (result.similarity * 100).toFixed(1);
                    const isPassedThreshold = result.similarity >= 0.82; // matching threshold
                    return (
                      <div 
                        key={result.face.id}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                          isPassedThreshold ? 'border-emerald-100 bg-emerald-50/10' : 'border-slate-100 bg-slate-50/20'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {/* Image preview */}
                          <img 
                            src={result.face.avatarUrl} 
                            className="h-9 w-9 rounded-lg object-cover" 
                            alt={result.face.name}
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-slate-800">{result.face.name}</h4>
                            <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded mt-1 inline-block ${
                              result.face.category === 'normal' ? 'bg-blue-50 text-blue-600' : result.face.category === 'blacklist' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
                            }`}>
                              {result.face.category === 'normal' ? '普通授信' : result.face.category === 'blacklist' ? '高危报警' : 'VIP白名单'}
                            </span>
                          </div>
                        </div>

                        {/* Similarity Score bar */}
                        <div className="text-right">
                          <div className={`text-xs font-mono font-bold border rounded-lg px-2 py-0.5 inline-block ${getIntensityColor(result.similarity)}`}>
                            {matchedScore}%
                          </div>
                          <div className="text-[9px] text-slate-400 font-normal mt-1">
                            {isPassedThreshold ? (
                              <span className="text-emerald-600 flex items-center justify-end gap-0.5"><CheckCircle2 size={9} /> 触发拦截/放行</span>
                            ) : (
                              <span className="text-slate-400">低于相似阈值</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 rounded-b-2xl border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-normal">
          <span className="flex items-center gap-1">
            <Sparkles size={11} className="text-blue-500" />
            算法库型号: ArcFace-S (ResNet100) 
          </span>
          <button 
            onClick={onClose}
            className="px-3 py-1 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 rounded-lg font-semibold shadow-xs cursor-pointer text-[11px]"
          >
            关闭对话框
          </button>
        </div>
      </div>
    </div>
  );
}
