import Taro, { useState, useEffect } from '@tarojs/taro';
import { View, Block, Image } from '@tarojs/components';
import '../index.scss';

const Goods = () => {
    const img = "https://heshenghui.zhiheworld.com/images_tmp/goods.png";
    return (
        <View className='index-goods-warp'>
            <View className='goods'>
                <Image className='image' src={img}></Image>
                <View className='title'>3125c</View>
                <View className='desc'>3 EYED TIGER CAM MICKEY LSVECS</View>
                <View className='money'>￥650.00</View>
            </View>
            <View className='goods'>
                <Image className='image' src={img}></Image>
                <View className='title'>3125c</View>
                <View className='desc'>3 EYED TIGER CAM MICKEY LSVECS LSVECSLSVECS</View>
                <View className='money'>￥650.00</View>
            </View>
            <View className='goods'>
                <Image className='image' src={img}></Image>
                <View className='title'>3125c</View>
                <View className='desc'>3 EYED TIGER CAM MICKEY LSVECS LSVECSLSVECS</View>
                <View className='money'>￥650.00</View>
            </View>
            <View className='goods'>
                <Image className='image' src={img}></Image>
                <View className='title'>3125c</View>
                <View className='desc'>3 EYED TIGER CAM MICKEY LSVECS LSVECSLSVECS</View>
                <View className='money'>￥650.00</View>
            </View>
            <View className='goods'>
                <Image className='image' src={img}></Image>
                <View className='title'>3125c</View>
                <View className='desc'>3 EYED TIGER CAM MICKEY LSVECS LSVECSLSVECS</View>
                <View className='money'>￥650.00</View>
            </View>
        </View>
    );
}

export default Goods;