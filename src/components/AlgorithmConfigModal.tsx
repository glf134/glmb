import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Sliders, 
  HelpCircle, 
  Cpu, 
  CheckCircle, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  ShieldAlert
} from 'lucide-react';
import { AlgorithmConfig } from '../types';

interface AlgorithmConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AlgorithmConfig;
  onSaveConfig: (updated: AlgorithmConfig) => void;
}

export default function AlgorithmConfigModal({ 
  isOpen, 
  onClose, 
  config, 
  onSaveConfig 
}: AlgorithmConfigModalProps) {
  // Local editable form states
  const [similarity, setSimilarity] = useState(config.similarityThreshold);
  const [faceSize, setFaceSize] = useState(config.minFaceSize);
  const [qualityInspect, setQualityInspect] = useState(config.qualityInspection);
  const [vectorExtract, setVectorExtract] = useState(config.vectorExtraction);
  const [blacklistAlert, setBlacklistAlert] = useState(config.blacklistAlert);
  const [whitelistAlert, setWhitelistAlert] = useState(config.whitelistAlert);
  const [modelType, setModelType] = useState(config.alignmentModel);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      similarityThreshold: similarity,
      minFaceSize: faceSize,
      qualityInspection: qualityInspect,
      vectorExtraction: vectorExtract,
      blacklistAlert,
      whitelistAlert,
      alignmentModel: modelType,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[100] backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-slate-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-800">
            <Sliders size={16} className="text-blue-500" />
            <h3 className="font-bold text-[14.5px]">人脸算法与特征库配置</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X size={16} />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSave} className="p-6 space-y-4">
          
          {/* Sliders Area */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-600 font-semibold mb-1">
                <span className="flex items-center gap-1">
                  比对相似度报警阈值 
                  <HelpCircle size={12} className="text-slate-300 hover:text-slate-500 cursor-help" title="用于1:N和1:1比对，达到此分值即可在系统内判定为同一人或报警推送。" />
                </span>
                <span className="text-blue-600 text-sm font-mono font-bold">{(similarity * 100).toFixed(0)}% ({(similarity).toFixed(2)})</span>
              </div>
              <input
                type="range"
                min="0.50"
                max="0.99"
                step="0.01"
                value={similarity}
                onChange={(e) => setSimilarity(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400 font-normal mt-1 leading-normal">
                推荐数值：0.82。调高提升防误识率，调低可减少背光侧脸导致的漏报。
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-600 font-semibold mb-1">
                <span>过滤最小人脸尺寸 (px)</span>
                <span className="text-slate-700 font-mono font-bold">{faceSize}px</span>
              </div>
              <input
                type="range"
                min="30"
                max="240"
                step="10"
                value={faceSize}
                onChange={(e) => setFaceSize(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400 font-normal mt-1 leading-normal">
                画面中面部尺寸低于该像素宽度的目标将被主动过滤，避免远端背景杂音。
              </p>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Neural model options select */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 font-semibold">人脸对齐与特征对偶神经网络模型</label>
            <select
              value={modelType}
              onChange={(e) => setModelType(e.target.value as any)}
              className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs bg-slate-50/55 focus:outline-none focus:ring-1 focus:ring-blue-100 cursor-pointer text-slate-700"
            >
              <option value="high_precision">高精度神经网络 (ArcFace-S / ResNet100 深度索引)</option>
              <option value="balanced">均衡能效模式 (MobileFaceNet / 轻量边缘对齐板)</option>
              <option value="fast">极致漏报流计算模型 (MTCNN 人流追踪引擎)</option>
            </select>
          </div>

          <hr className="border-slate-150" />

          {/* Toggle Options */}
          <div className="space-y-3.5 pt-1">
            {/* Toggle Quality check */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-700">面部自动质量检测审核</h4>
                <p className="text-[9.5px] text-slate-400">录入新照片样本前自动评估背光、遮挡和角度属性。</p>
              </div>
              <button
                type="button"
                onClick={() => setQualityInspect(!qualityInspect)}
                className="text-slate-400 hover:text-slate-600"
              >
                {qualityInspect ? (
                  <ToggleRight size={38} className="text-blue-600 cursor-pointer" />
                ) : (
                  <ToggleLeft size={38} className="text-slate-300 cursor-pointer" />
                )}
              </button>
            </div>

            {/* Toggle Vector extraction */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-700">边缘端自动化向量提取 (512d)</h4>
                <p className="text-[9.5px] text-slate-400">注册新档案时，后台一分钟内自动对齐并索引特征向量入库。</p>
              </div>
              <button
                type="button"
                onClick={() => setVectorExtract(!vectorExtract)}
                className="text-slate-400 hover:text-slate-600"
              >
                {vectorExtract ? (
                  <ToggleRight size={38} className="text-blue-600 cursor-pointer" />
                ) : (
                  <ToggleLeft size={38} className="text-slate-300 cursor-pointer" />
                )}
              </button>
            </div>

            {/* Blacklist alerts */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-700">重点名单即时拦截警报 (黑名单)</h4>
                <p className="text-[9.5px] text-slate-400">当发现黑名单库人员进入时，抓拍机实时发出蜂鸣并弹窗警告。</p>
              </div>
              <button
                type="button"
                onClick={() => setBlacklistAlert(!blacklistAlert)}
                className="text-slate-400 hover:text-slate-600"
              >
                {blacklistAlert ? (
                  <ToggleRight size={38} className="text-blue-600 cursor-pointer" />
                ) : (
                  <ToggleLeft size={38} className="text-slate-300 cursor-pointer" />
                )}
              </button>
            </div>
          </div>

          {/* Action Footer Buttons */}
          <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 hover:bg-slate-50 text-slate-500 border border-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1 cursor-pointer"
            >
              <CheckCircle size={13} />
              保存新算法参数
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
