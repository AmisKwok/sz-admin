<template>
  <div class="table-box">
    <ProTable
      ref="proTableRef"
      title="点赞统计"
      :indent="20"
      :columns="columns"
      :search-columns="searchColumns"
      :request-api="getTableList"
      row-key="id"
    >
    </ProTable>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ProTable from '@/components/ProTable/index.vue';
import { getLikeListApi } from '@/api/modules/like/like';
import type { ColumnProps, ProTableInstance, SearchProps } from '@/components/ProTable/interface';
import type { LikeQuery, LikeRow } from '@/api/types/like/like';

defineOptions({
  name: 'LikeStatisticsView'
});

const proTableRef = ref<ProTableInstance>();

// 表格配置项
const columns: ColumnProps<LikeRow>[] = [
  { prop: 'id', label: 'ID', width: 90 },
  { prop: 'ipAddress', label: 'IP地址', width: 150 },
  { prop: 'likeCount', label: '点赞数', width: 90 },
  { prop: 'createTime', label: '创建时间' },
  { prop: 'updateTime', label: '更新时间' }
];

// 搜索条件项
const searchColumns: SearchProps[] = [
  { prop: 'ipAddress', label: 'IP地址', el: 'input' },
  { prop: 'likeCount', label: '点赞数', el: 'input' }
];

// 获取table列表
const getTableList = (params: LikeQuery) => {
  return getLikeListApi(params);
};
</script>