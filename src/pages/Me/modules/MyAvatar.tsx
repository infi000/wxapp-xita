import Taro from '@tarojs/taro';
import { View, Button, Block } from '@tarojs/components';
import { AtAvatar, AtIcon } from 'taro-ui';
import { useSelector, useDispatch } from '@tarojs/redux';

import { logIn } from '@/utils/auth';

import '../index.scss';

const MyAvatar = () => {
  const { isLogIn, wxUserInfo, userInfo } = useSelector((state) => state.main);
  const dispatch = useDispatch();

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

  console.log('userInfo', userInfo);
  return (
    <View className='my-avatar-con'>
      <View className='at-row at-row__align--center  my-avatar-top'>
        {isLogIn ? (
          <Block key={JSON.stringify(userInfo)}>
            <View className='at-col  at-col-3'>
              <AtAvatar circle image={userInfo.face}></AtAvatar>
            </View>
            <View className='at-col'>{userInfo.nickname}</View>
          </Block>
        ) : (
            <Button onClick={handleLogIn}>
            授权登录
          </Button>
        )}
      </View>
      <View className='at-row at-row--wrap  my-avatar-bottom'>
        <View className='at-col at-col-6'>
          <View>{userInfo.ta || '0'}</View>
          <View className='my-avatar-desc'>我的铊币</View>
        </View>
        <View className='at-col at-col-6'>
          <View>lv:{userInfo.level} ({userInfo.levelscore || '-'}分)</View>
          <View className='my-avatar-desc'>等级积分</View>
        </View>
      </View>
    </View>
  );
};

export default MyAvatar;
