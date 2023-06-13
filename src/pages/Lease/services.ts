import request from '@/utils/request';
import Api from '@/config/api';

/**
 * 	2.  实验项目详细信息experimentdetail
Lease/experimentdetail
必需参数：
eid:实验项目id

 */
export const getExperimentDetailService = (payload: { eid: string }) => request.get(Api.experimentDetail, payload);

export default {};
