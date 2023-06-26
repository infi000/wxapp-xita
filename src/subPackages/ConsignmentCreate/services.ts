import request from '@/utils/request';
import Api from '@/config/api';


/**
 * 1.1 寄卖商品列表goods
 */
export const getSearchGoods = (payload: ISearchGoodsParams) => request.get(Api.consignmenMygoods, payload);

/**
 * 1.1 寄卖商品列表goods
 */
export const getConsignmenCategorys = (payload: any) => request.get(Api.consignmenCategorys, payload);

/**
 * 1.1 寄卖商品列表goods
 */
export const createGoods = (payload: any) => request.get(Api.consignmenGoodsadd, payload);


export default {};
