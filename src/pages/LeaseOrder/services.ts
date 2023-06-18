import request from '@/utils/request';
import Api from '@/config/api';

/**
 * 获取预约列表信息
 */
export const orderDetail = (data) => request.get(Api.leaseOrderDetail, data);