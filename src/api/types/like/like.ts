// 点赞统计查询参数
export interface LikeQuery {
  current?: number;
  limit?: number;
  ipAddress?: string;
  likeCount?: number;
}

// 点赞统计数据行
export interface LikeRow {
  id: number;
  ipAddress: string;
  likeCount: number;
  createTime: string;
  updateTime: string;
}

// 点赞统计响应数据
export interface LikeResponse {
  current: number;
  limit: number;
  totalPage: number;
  total: number;
  rows: LikeRow[];
}
