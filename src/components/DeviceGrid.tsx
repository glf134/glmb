import React, { useState, useEffect } from 'react';
import { 
  Server, 
  Cpu, 
  Video, 
  Activity, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  VideoOff, 
  Camera, 
  Eye, 
  Compass, 
  MapPin, 
  Sparkles,
  Search,
  ScanFace
} from 'lucide-react';
import { SystemDevice, FaceArchive } from '../types';

interface DeviceGridProps {
  devices: SystemDevice[];
  faces: FaceArchive[];
  onAddSampleToFace: (faceId: string, url: string, isAbnormal: boolean) => void;
}

export default function DeviceGrid({ devices, faces, onAddSampleToFace }: DeviceGridProps) {
  const [selectedDevice, setSelectedDevice] = useState<SystemDevice | null>(devices[0]);
  const [deviceList, setDeviceList] = useState<SystemDevice[]>(devices);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isFaceDetected, setIsFaceDetected] = useState(true);
  const [lastCapturedImage, setLastCapturedImage] = useState<string | null>(null);
  const [matchingResult, setMatchingResult] = useState<string | null>(null);

  // Bounding box animation simulator variables
  const [boxCoords, setBoxCoords] = useState({ x: 38, y: 32, w: 24, h: 28 });

  // Dynamically wiggle the bounding box coordinates to simulate real-time AI face tracking!
  useEffect(() => {
    if (!selectedDevice || selectedDevice.status === 'offline') return;

    const interval = setInterval(() => {
      setBoxCoords(prev => {
        const deltaX = (Math.random() - 0.5) * 1.5;
        const deltaY = (Math.random() - 0.5) * 1.5;
        const deltaW = (Math.random() - 0.5) * 0.8;
        return {
          x: Math.max(20, Math.min(65, prev.x + deltaX)),
          y: Math.max(20, Math.min(65, prev.y + deltaY)),
          w: Math.max(18, Math.min(32, prev.w + deltaW)),
          h: Math.max(22, Math.min(38, prev.w + deltaW * 1.2)),
        };
      });
    }, 400);

    return () => clearInterval(interval);
  }, [selectedDevice]);

  // Simulate picking matching faces on face detection
  useEffect(() => {
    if (!selectedDevice || selectedDevice.status === 'offline') {
      setMatchingResult(null);
      return;
    }
    const interval = setInterval(() => {
      if (faces.length > 0) {
        const randomFace = faces[Math.floor(Math.random() * faces.length)];
        setMatchingResult(`${randomFace.name} (相似度: ${(0.82 + Math.random() * 0.17 * 100).toFixed(1)}%)`);
      } else {
        setMatchingResult('未知人员 (未注册档案)');
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [selectedDevice, faces]);

  // Handle Snapshot simulation
  const handleSnapshot = () => {
    if (!selectedDevice || selectedDevice.status === 'offline') return;
    setIsCapturing(true);
    
    // Simulate beautiful shutter click sound/feel
    setTimeout(() => {
      setIsCapturing(false);
      const snapshotUrls = [
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
      ];
      const randomImg = snapshotUrls[Math.floor(Math.random() * snapshotUrls.length)];
      setLastCapturedImage(randomImg);
    }, 400);
  };

  // Toggle active node status
  const handleToggleDevice = (id: string) => {
    setDeviceList(prev => prev.map(dev => {
      if (dev.id === id) {
        const nextStatus = dev.status === 'online' ? 'offline' : 'online';
        if (selectedDevice?.id === id) {
          setSelectedDevice({ ...dev, status: nextStatus });
        }
        return { ...dev, status: nextStatus };
      }
      return dev;
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto bg-white p-6" id="devices-view-frame">
      {/* Header text */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          设备节点管理
          <span className="text-xs font-normal text-slate-400 bg-slate-100 rounded-full px-2.5 py-0.5" id="devices-count-badge">
            共 {deviceList.length} 个节点
          </span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          连接安防智能面部抓拍机，获取高解析度视频流；进行边缘端人脸定位质检分析。
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6" id="devices-split-grid">
        {/* Left Column: Device Nodes inventory list */}
        <div className="xl:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">实时抓拍终端节点</h2>
            
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {deviceList.map(dev => {
                const isSelected = selectedDevice?.id === dev.id;
                return (
                  <div
                    key={dev.id}
                    onClick={() => {
                      setSelectedDevice(dev);
                      setLastCapturedImage(null);
                    }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected 
                        ? 'bg-blue-600/5 text-blue-600 border-blue-500 shadow-sm' 
                        : 'bg-slate-50/30 text-slate-700 border-slate-150 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Node Icon */}
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                        {dev.type.includes('车牌') ? <Compass size={16} /> : <Video size={16} />}
                      </div>

                      <div>
                        <h3 className="font-semibold text-xs leading-none truncate max-w-[160px]">{dev.name}</h3>
                        <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400 font-normal">
                          <code className="font-mono text-slate-500">{dev.ipAddress}</code>
                          <span>•</span>
                          <span className="truncate max-w-[100px] flex items-center gap-0.5"><MapPin size={9} /> {dev.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Active Status Badge Toggle */}
                    <div className="flex flex-col items-end gap-1.5 shrink-0" onClick={e => e.stopPropagation()}>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 ${
                        dev.status === 'online' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${dev.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                        {dev.status === 'online' ? '在线' : '离线'}
                      </span>
                      
                      <button
                        onClick={() => handleToggleDevice(dev.id)}
                        className="text-[9px] font-semibold text-slate-400 hover:text-blue-500 underline py-0.5"
                      >
                        {dev.status === 'online' ? '断开' : '重新连接'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Active Live Stream Monitor Container (interactive!) */}
        <div className="xl:col-span-2">
          {selectedDevice ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-50">
                <div>
                  <h2 className="text-[14px] font-bold text-slate-800 flex items-center gap-1.5">
                    <Video size={16} className="text-blue-600" />
                    监视器：{selectedDevice.name}
                  </h2>
                  <p className="text-[10px] text-slate-400 mt-0.5">设备等级: {selectedDevice.type} | 地位: {selectedDevice.location}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${selectedDevice.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                  <span className="text-xs font-semibold text-slate-500">
                    {selectedDevice.status === 'online' ? '传输中' : '无信号'}
                  </span>
                </div>
              </div>

              {/* Video frame Screen Canvas Container */}
              {selectedDevice.status === 'online' ? (
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center select-none group border border-slate-800">
                  {/* Decorative Scanline or grids */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />
                  
                  {/* Real static mock imagery representing the CCTV stream */}
                  <img 
                    src={selectedDevice.type.includes('车牌') 
                      ? "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=700" 
                      : "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=700"
                    }
                    className="w-full h-full object-cover opacity-85"
                    alt="CCTV Video stream feed"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dynamic Face tracking bounding box overlay! */}
                  {!selectedDevice.type.includes('车牌') && isFaceDetected && (
                    <div 
                      style={{ 
                        left: `${boxCoords.x}%`, 
                        top: `${boxCoords.y}%`, 
                        width: `${boxCoords.w}%`, 
                        height: `${boxCoords.h}%` 
                      }}
                      className="absolute border-2 border-emerald-400 rounded-md shadow-[0_0_8px_#34d399] transition-all duration-300 ease-out flex flex-col justify-between p-1.5"
                    >
                      {/* Bounding box corners indicator corners */}
                      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-emerald-400"></span>
                      <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-emerald-400"></span>
                      <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-emerald-400"></span>
                      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-emerald-400"></span>

                      {/* Display matched name metadata tag */}
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-emerald-500/95 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1 shadow-sm leading-none whitespace-nowrap">
                        <ScanFace size={9} />
                        <span>{matchingResult || '面部检索中...'}</span>
                      </div>
                    </div>
                  )}

                  {/* Camcorder recording labels */}
                  <div className="absolute top-3 left-4 flex items-center gap-1.5 text-[10px] bg-black/60 px-2 py-0.5 rounded text-white font-mono z-10">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse shrink-0" />
                    <span>REC 1080P</span>
                  </div>

                  <div className="absolute bottom-3 right-4 text-[10px] text-white/80 bg-black/50 px-2 py-0.5 rounded font-mono z-10">
                    2026-06-21 09:23:45 UTC
                  </div>
                </div>
              ) : (
                /* Offline Monitor screen */
                <div className="relative aspect-video rounded-xl bg-slate-900 border border-slate-750 flex flex-col items-center justify-center text-center p-8 text-slate-500 select-none">
                  <VideoOff size={42} className="text-slate-600 mb-2.5" />
                  <h3 className="text-xs font-semibold text-slate-400">已断开与抓拍枪机的连接</h3>
                  <p className="text-[10px] text-slate-500 max-w-xs mt-1">
                    由于底层 RTSP 信令超时未响应，通道已断流，可重连尝试。
                  </p>
                </div>
              )}

              {/* Monitor Controls row */}
              {selectedDevice.status === 'online' && (
                <div className="flex items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    {/* Bounding box toggler */}
                    <button
                      onClick={() => setIsFaceDetected(!isFaceDetected)}
                      className={`px-3 py-1.5 border rounded-xl text-xs font-semibold cursor-pointer transition ${
                        isFaceDetected 
                          ? 'bg-blue-50 text-blue-600 border-blue-200' 
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {isFaceDetected ? '隐藏 AI 跟踪辅助线' : '显示 AI 跟踪辅助线'}
                    </button>
                    
                    {/* Action description info bubble */}
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Sparkles size={11} className="text-blue-500" />
                      面部深度比对模型：InsightFace-V2 512d已激活
                    </span>
                  </div>

                  {/* Snap Shot capture button */}
                  <button
                    disabled={isCapturing}
                    onClick={handleSnapshot}
                    className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white px-4 py-1.5 rounded-xl text-xs font-semibold transition shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    <Camera size={13} />
                    <span>{isCapturing ? '快门对焦中...' : '抓拍首帧图像'}</span>
                  </button>
                </div>
              )}

              {/* Snapshot result popup drawer */}
              {lastCapturedImage && (
                <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 animate-fade-in">
                  <div className="h-16 w-16 bg-slate-200 rounded-lg overflow-hidden shrink-0">
                    <img src={lastCapturedImage} alt="Snapshot preview" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="text-xs font-bold text-slate-800">首帧抓拍成功！</h4>
                    <p className="text-[10px] text-slate-400 mt-1">已暂存到剪切板。您可以直接选择下方注册人员将本照片作为增加的样本，优化识别率：</p>
                  </div>

                  {/* Let user add the snapshot directly as a sample to any face archive in the dropdown */}
                  <div className="shrink-0 flex items-center gap-2">
                    <select
                      id="snapshot-target-face"
                      defaultValue=""
                      onChange={(e) => {
                        const fid = e.target.value;
                        if (fid) {
                          onAddSampleToFace(fid, lastCapturedImage, false);
                          setLastCapturedImage(null);
                        }
                      }}
                      className="border border-slate-200 bg-white rounded-lg p-1.5 text-xs focus:ring-1 focus:ring-blue-100 hover:bg-slate-50 cursor-pointer text-slate-600"
                    >
                      <option value="" disabled>-- 录入到注册人脸 --</option>
                      {faces.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                    
                    <button 
                      onClick={() => setLastCapturedImage(null)}
                      className="text-[10px] text-slate-400 hover:text-slate-600 bg-slate-200 px-2.5 py-1.5 rounded-lg font-medium cursor-pointer"
                    >
                      丢弃
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full border border-dashed border-slate-200 text-center text-slate-400 text-xs py-16 rounded-2xl bg-white flex flex-col items-center justify-center">
              请在左侧选择一个安防终端摄像机以调阅实时监控视频流
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
