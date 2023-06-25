/* eslint-disable @typescript-eslint/camelcase */
// import Taro from '@tarojs/taro';
import Taro, { useDidShow } from '@tarojs/taro';
import { View, Swiper, SwiperItem, Image, Button } from '@tarojs/components';
import { useSelector, useDispatch } from '@tarojs/redux';
import GoodsList from '@/components/GoodsList';
import { isArray, toNumber, slice, isString } from 'lodash';
import { logIn } from '@/utils/auth';

import '../index.scss';
import SelecotModall from './SelecotModall';

const { useState, useEffect, useMemo } = Taro;
const defaultChooseModal = {
  show: false,
  data: {
    price: '',
    pickets: [],
  },
};
interface IProps {}
/**
 * 商品展示
 */
const GoodsDetail = (props: IProps) => {
  const { detail, relatedGoods, buysRecordList, isfav, gid } = useSelector((state) => state.ConsignmentShow);
  const { isLogIn } = useSelector((state) => state.main);
  const [chooseModal, setChooseModal] = useState(defaultChooseModal);

  // const { gid } = props;
  const dispatch = useDispatch();
  const buysList = useMemo(() => {
    const { buys = [] } = buysRecordList;
    if (isArray(buys)) {
      return buys.length > 5 ? slice(buys, 0, 5) : buys;
    }
    return [];
  }, [buysRecordList]);
  const handleShowBuysPage = () => {
    dispatch({ type: 'ConsignmentShow/updateIsShowBuysPaget', payload: true });
  };
  const handleGetUnfav = () => {
    dispatch({ type: 'ConsignmentShow/getUnfav' });
  };
  const handleGetFav = () => {
    dispatch({ type: 'ConsignmentShow/getFav' });
  };
  const handleSaveBuy = () => {
    dispatch({ type: 'ConsignmentShow/createOrder' });
  };
  const handleLogIn = () => {
    // eslint-disable-next-line no-undef
    wx.getUserProfile({
      desc: '用于完善会员资料', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
      success: (res) => {
        console.log(res);
        logIn({dispatch,userInfo: res.userInfo});
      }
    })
  };
  const handleToChoose = () => {
    const {price, ispicket, dates } = detail || {};
    if(ispicket !== '1'){
      handleSaveBuy();
      return;
    }
    const params = {
      show: true,
      data: {
        price,
        pickets:dates.pickets
      },
    };
    setChooseModal(params);
  };
  const handleSelecotModalSubmit = (params: {price: string;times: string;dates: string;num: number}) =>{
    setChooseModal(defaultChooseModal);
    console.log("params",params);
    dispatch({ type: 'ConsignmentShow/createPicketOrder',params });
  }
  // useEffect(() => {
  //   // dispatch({ type: 'ConsignmentShow/updateGid', payload: gid });
  //   dispatch({ type: 'ConsignmentShow/getDetail' });
  //   dispatch({ type: 'ConsignmentShow/getPageBuysRecord', payload: { refresh: true } });
  //   dispatch({ type: 'ConsignmentShow/getRelatedGoods' });
  //   dispatch({ type: 'ConsignmentShow/getIsfav' });
  // }, [gid]);
  return (
    <View className='goodsshow-wrap'>
      {/* 商品图片价格描述 */}
      <Swiper className='swiper-con' indicatorColor='#999' indicatorActiveColor='#ddd' circular indicatorDots autoplay>
        {detail.pics &&
          Array.isArray(detail.pics)&&
          detail.pics.map((item) => {
            const { clothcolor, id, pic } = item;
            return (
              <SwiperItem key={id}>
                <View className='swiper-img-con'>
                  <Image lazyLoad style='width: 100%;height: 100%' src={pic} />
                </View>
              </SwiperItem>
            );
          })}
      </Swiper>
      <View className='goodsshow-con' style={{ paddingTop: 0 }}>
        <View className='price-desc-con'>
          <View className='price-con'>¥{detail.price}</View>
          <View className='desc-con'>{detail.title}</View>
        </View>
      </View>
      {/* 购买须知 */}
      <View className='goodsshow-con goods-warning-con'>
        <View className='at-col at-col-5 goods-warning-title'>商品描述</View>
        {detail.des}
      </View>

      {/* 购买出售 */}
      <View className='footer-con at-row'>
        <View className='at-col at-col-4 '>
        </View>
        <View className='at-col at-col-4 '>{/* <View className='sale-btn' >出售</View> */}</View>
        <View className='at-col at-col-4'>
          {isLogIn ? (
            <View className='buy-btn' onClick={handleToChoose}>
              购买
            </View>
          ) : (
            <Button
              className='buy-btn'
              disabled
            >
              购买
            </Button>
          )}
        </View>
      </View>
    </View>
  );
};

export default GoodsDetail;
