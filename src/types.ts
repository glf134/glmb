export enum ActiveTab {
  DeviceManagement = 'device-management',
  FaceManagement = 'face-management',
  LicensePlate = 'license-plate',
  CustomAssets = 'custom-assets',
  Overview = 'overview',
  ModelCenter = 'model-center',
  HttpTool = 'http-tool',
  McpTool = 'mcp-tool',
  TagMaintenance = 'tag-maintenance',
  MobileDemo = 'mobile-demo',
}

export enum DashboardView {
  FaceLibrarySettings = 'face-library-settings',
}

export interface FaceArchive {
  id: string; // e.g. FA-20260621-001
  name: string;
  category: 'normal' | 'blacklist' | 'whitelist'; // 普通人脸, 黑名单, 白名单
  remarks: string;
  createTime: string;
  avatarUrl?: string;
  qualityScore?: number;
  status: 'indexed' | 'pending' | 'failed' | 'inactive'; // 已入库, 待索引, 索引失败, 未启用
  sampleCount: number;
}

export interface PhotoSample {
  id: string;
  faceId: string;
  faceName: string;
  imageUrl: string;
  qualityScore: number; // e.g. 85.5
  confidence: number; // e.g. 0.98
  createTime: string;
  status: 'passed' | 'failed'; // 已通过检测 / 异常照片
}

export interface SystemDevice {
  id: string;
  name: string;
  type: string; // e.g. "抓拍机", "半球摄像机"
  ipAddress: string;
  status: 'online' | 'offline';
  location: string;
}

export interface AlgorithmConfig {
  similarityThreshold: number; // e.g. 0.82
  minFaceSize: number; // e.g. 60px
  qualityInspection: boolean;
  vectorExtraction: boolean;
  blacklistAlert: boolean;
  whitelistAlert: boolean;
  alignmentModel: 'high_precision' | 'balanced' | 'fast';
}
