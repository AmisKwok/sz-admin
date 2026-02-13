import http from '@/api';
import { ADMIN_MODULE } from '@/api/helper/prefix';
import type { IPage } from '@/api/types';
import type { LikeQuery, LikeRow } from '@/api/types/like/like';

/**
 * 查询点赞统计列表
 * @param params
 * @returns {*}
 */
export const getLikeListApi = (params: LikeQuery) => {
  return http.get<IPage<LikeRow>>(ADMIN_MODULE + `/like/list`, params);
};
