import Taro, { scope, Component, useState, useDidShow, useEffect, showToast } from '@tarojs/taro';
import { View, Block, ScrollView, Picker } from '@tarojs/components';
import { AtButton, AtImagePicker, AtInput, AtInputNumber, AtList, AtListItem, AtRadio } from 'taro-ui';
import Uploader from '@/components/Uploader';

import { useSelector, useDispatch } from '@tarojs/redux';
import { createUserInfo, getClassifySearch, getMeInfo, postPay } from './services';
import { isArray } from 'lodash';

import './index.scss';
import { showSuccessToast } from '@/utils/util';
import UploadHead from './modules/UploadHead';

const defaultForm: { [key: string]: any } = {};

const ConsignmentCreate = () => {
  const dispatch = useDispatch();
  const { categorys } = useSelector((state) => state.ConsignmentCreate);
  // title:商品名称
  // thumbinal:商品预览图,文件域
  // des:商品描述
  // price:商品价格
  // chargefee:手续费
  // uphone:联系手机号
  // gcid:商品分类id
  // pics[]:寄卖商品详情图，文件域
  const [form, setForm] = useState(defaultForm);
  const handleUpdateForm = (opt: any) => {
    console.log(opt);
    setForm((params) => {
      return { ...params, ...opt };
    });
    if (opt['price']) {
      handleUpdateForm({ chargefee: (Number(opt['price']) * 0.05).toFixed(2) });
    }
  };
  const handleSubmit = () => {
    // console.log(form);
    // return
    createUserInfo({ ...form }).then((d) => {
      dispatch({ type: 'main/getUserInfo', payload:{}});
      Taro.showToast({
        title: '提交成功',
        icon: 'success',
        duration: 2000,
      });
      // 返回上一级页面。
      setTimeout(() => {
        Taro.navigateBack({ delta: 1 });
      }, 2000);
    });
  };
  const handleCancel = () => {
    Taro.navigateBack({
      delta: 1,
      success: function (res) { },
    });
    return;
  };
  useEffect(() => {
    getMeInfo().then((d) => {
      console.log(d);
      setForm({
        nickname: d.nickname,
        mobile: d.mobile,
        sex: d.sex,
        birthday: d.birthday,
      })
    })
  }, []);
  // 必需参数：
  // openid:用户唯一标识
  // 非必需参数：
  //        sex:性别，1男，2女
  //        birthday:生日，格式yyyy-mm-dd;例如：2020-01-01
  //        mobile:手机号

  console.log('form', form);
  return (
    <View className='goodgoods-wrap'>
      <View className='myvip-wrap'>
        <AtInput
          className='goods-input'
          name='nickname'
          title='昵称'
          value={ form.nickname }
          onChange={(e) => handleUpdateForm({ nickname: e })} 
        />
        <AtInput
          className='goods-input'
          name='mobile'
          title='手机号'
          type='number'
          value={ form.mobile }
          onChange={(e) => handleUpdateForm({ mobile: e })}
        />
        <View className='at-row  at-row__align--center'>
          <View className='at-col at-col-1 at-col--auto'>生日:</View>
          <View className='at-col'>
            <Picker mode='date' onChange={(e: any) => handleUpdateForm({ birthday: e.target.value })} value={form.birthday}>
              <AtList>
                  <AtListItem title='请选择时间' extraText={form.birthday} />
                </AtList>
            </Picker>
          </View>
        </View>
        <View className='at-row  at-row__align--center'>
          <View className='at-col at-col-1 at-col--auto'>性别:</View>
          <View className='at-col'>
            <AtRadio
              options={[{ label: '男', value: '1' }, { label: '女', value: '2' }]}
              value={form.sex}
              onClick={(e) => handleUpdateForm({ sex: e })}
            />
          </View>
        </View>
        <View>
          头像
          <UploadHead length={1} ftype='1' />
        </View>
        <View>
          自拍头像
          <UploadHead length={1} ftype='2' />
        </View>

        <View className='edit-btn-wrap'>
          <View className='btn-submit'>
            <AtButton type='primary' size='small' onClick={handleSubmit}>
              提交
            </AtButton>
          </View>

          <AtButton size='small' onClick={handleCancel}>
            取消
          </AtButton>
        </View>

      </View>
    </View>
  );
};
export default ConsignmentCreate;
