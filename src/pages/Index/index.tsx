import Taro, { useState, useEffect, useDidShow, useRouter } from '@tarojs/taro';
import { View, Swiper, SwiperItem, Image, Text, Video } from '@tarojs/components';
import { AtSearchBar } from 'taro-ui'
import { currentDate, showToast } from '@/utils/util';
import { useSelector, useDispatch } from '@tarojs/redux';

import './index.scss';
// const more = "@/static/images/more.gif";
import {IndexMore} from '../../static/images';
import Goods from './Modules/Goods'



const Index = () => {
    const dispatch = useDispatch();
    // 俱乐部海报1
    const [posterOne, setPosterOne] = useState<any>('https://heshenghui.zhiheworld.com/images_tmp/haibao_top.gif')
    const [posterTwo, setPosterTwo] = useState<any>('https://heshenghui.zhiheworld.com/images_tmp/haibao.gif')
    const [clubOne, setClubOne] = useState<any>('https://heshenghui.zhiheworld.com/images_tmp/zulin.gif')
    const [clubTwo, setClubTwo] = useState<any>('https://heshenghui.zhiheworld.com/images_tmp/julebu.gif')

    // 计算swiper高度
    const [swiperHeight, setSwiperHeight] = useState<any>(0)
    const computeImgHeight = (e) => {
        var winWid = wx.getSystemInfoSync().windowWidth;      //获取当前屏幕的宽度
        var imgh=e.detail.height; //图片高度
        var imgw=e.detail.width;
        var swiperH = winWid * imgh / imgw + "px"           //等比设置swiper的高度。  
        setSwiperHeight(swiperH);
    }

    // 搜索框开始
    const [searchVal, setSearchVal] = useState<any>('');
    const searchChange = (value) =>{
        setSearchVal(value);
    }
    const searchClick = () => {
        console.log("搜索")
        Taro.showLoading({
            title: 'loading',
        })
        setTimeout(function () {
            Taro.hideLoading()
        }, 2000)
    }
    // 搜索框结束
    // 轮播图开始
    const [swiperImages, setSwiperImages] = useState<any>([
        {pic:'https://heshenghui.zhiheworld.com/images_tmp/swiper.gif', desc:'这里是介绍内容这里是介绍内容', btn:'立即查看'},
        {pic:'https://heshenghui.zhiheworld.com/images_tmp/swiper.gif', desc:'这里是介绍内容', btn:'立即查看'},
    ])
    // 轮播图结束
    // 跳转商城
    const dumpShop = () => {
        Taro.navigateTo({
            url: "/pages/GoodGoods/index"
        })
    }
    // 跳转预约列表
    const dumpLease = () => {
        dispatch({type: 'tabbar/updateCurrentNavIndex', payload: 2})
    }

    return (
        <View className='index-warp'>
            <AtSearchBar
                actionName='搜一下'
                value={searchVal}
                onChange={searchChange}
                onActionClick={searchClick}
            />
            <View>
                <Swiper
                    style={`height:${swiperHeight}`}
                    indicatorColor='#999'
                    indicatorActiveColor='#333'
                    circular
                    indicatorDots
                    autoplay>
                    {swiperImages.map((item, index) => (
                        <SwiperItem key={index}>
                            <View>
                                <Image className='index-swiper-img' src={item.pic} mode="widthFix" onLoad={computeImgHeight} />
                                <Text className='index-swiper-desc'>{item.desc}</Text>
                                <Text className='index-swiper-btn'>{item.btn}</Text>
                            </View>
                        </SwiperItem>
                    ))}
                </Swiper>
            </View>
            <View className='index-poster-one'>
                <Image className='index-poster-one-img' src={posterOne} mode="widthFix" />
            </View>
            <View>
                <Video
                    className='index-video'
                    src='https://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400'
                    controls={true}
                    autoplay={false}
                    // poster='https://misc.aotu.io/booxood/mobile-video/cover_900x500.jpg'
                    initialTime={0}
                    id='video'
                    loop={false}
                    muted={true}
                />
            </View>
            <View className='index-club-one'>
                <Image className='index-club-one-img' src={clubOne} mode="widthFix" />
                <View className='more' onClick={dumpLease}>
                    <Text>更多</Text>
                    <View className='at-icon at-icon-search'></View>
                </View>
            </View>
            <View className='index-club-two'>
                <Image className='index-club-one-img' src={clubTwo} mode="widthFix" />
            </View>
            <View className='index-poster-one'>
                <Image className='index-poster-one-img' src={posterTwo} mode="widthFix" onClick={dumpShop} />
            </View>
            <View className='index-goods'>
                <Goods></Goods>
            </View>
        </View>
    );
}

export default Index;
