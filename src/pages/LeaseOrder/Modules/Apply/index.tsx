import Taro, { useState, useEffect, useDidShow, useRouter } from '@tarojs/taro';
import { View, Swiper, SwiperItem, Image, Picker } from '@tarojs/components';
import { AtList, AtListItem, AtInput, AtButton, AtInputNumber } from 'taro-ui'


import './index.scss';
import "taro-ui/dist/style/components/button.scss";


const Apply = (props) => {

    return (
        <View className='Apply-warp'>
            <View className='name'>用户：{props.name}</View>
            <View className='btn'>
                <View className='btn-s'>
                    <AtButton size='small' type='secondary'>拒绝</AtButton>
                </View>
                <View  className='btn-s'>
                    <AtButton size='small' type='primary'>通过</AtButton>
                </View>
            </View>
        </View>
    )
}

export default Apply;