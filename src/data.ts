import { FaceArchive, SystemDevice, AlgorithmConfig, PhotoSample } from './types';

export const initialFaces: FaceArchive[] = [
  {
    id: 'FA-20260428-01',
    name: '张建国',
    category: 'normal',
    remarks: '系统初始管理员档案',
    createTime: '2026-04-28 14:22:15',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    qualityScore: 88,
    status: 'inactive', // 未启用 / 待上传样本
    sampleCount: 0,
  }
];

export const initialSamples: PhotoSample[] = [];

export const initialDevices: SystemDevice[] = [
  {
    id: 'DEV-101',
    name: '主楼东侧人脸识别抓拍机',
    type: '智能高速抓拍机',
    ipAddress: '192.168.1.101',
    status: 'online',
    location: '主办公楼东大门',
  },
  {
    id: 'DEV-102',
    name: '西通道出入口车牌抓拍一体机',
    type: '臻识车牌识别仪',
    ipAddress: '192.168.1.102',
    status: 'online',
    location: '西侧车辆主通道',
  },
  {
    id: 'DEV-103',
    name: '地下库A区出入口半球摄像机',
    type: '红外半球网络摄像机',
    ipAddress: '192.168.2.45',
    status: 'offline',
    location: '地下车库负一层A区',
  },
  {
    id: 'DEV-104',
    name: '中控大厅人证合一访客终端',
    type: '访客智能一体机',
    ipAddress: '192.168.3.12',
    status: 'online',
    location: '中控一楼接待前台',
  }
];

export const initialAlgorithmConfig: AlgorithmConfig = {
  similarityThreshold: 0.82,
  minFaceSize: 60,
  qualityInspection: true,
  vectorExtraction: false,
  blacklistAlert: true,
  whitelistAlert: true,
  alignmentModel: 'high_precision',
};
