import request from '@/utils/request';
import Api from '@/config/api';


/**
 * 1.1 寄卖商品列表goods
 */
export const getSearchGoods = (payload: ISearchGoodsParams) => request.post(Api.consignmenMygoods, payload);


/**
 *chargepay
 */
export const postPay = (payload: any) => request.post(Api.chargepay, payload);

/**
 * 1.1 寄卖商品列表goods
 */
export const getConsignmenCategorys = (payload: any) => request.get(Api.consignmenCategorys, payload);

/**
1.    我的信息baseinfo
User/baseinfo
必需参数：
openid:用户唯一标识
返回
{
       "res": "succ",
       "data": {
              "id": "6",
              "nickname": "mryang",
              "face": "http://aa.jpg",
              "mobile": "18122121212",
              "birthday": "2011-01-02",
              "sex": "0",
       }
}

 */
export const createUserInfo = (payload: any) => request.post(Api.userInfoModify, payload);

export const getMeInfo = (payload?: {}) => request.get(Api.meInfo, payload);

export default {};
