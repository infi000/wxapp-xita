import Taro, { scope, Component, useState, useDidShow, useEffect } from '@tarojs/taro';
import { View, Block, ScrollView } from '@tarojs/components';
import { useSelector, useDispatch } from '@tarojs/redux';
import { getClassifySearch } from './services';
import { isArray } from 'lodash';

import './index.scss';
import List from './modules/List';

const Consignment = () => {
  const dispatch = useDispatch();

  const onScrollToLower = (e) => {
    console.log("onScrollToLoweronScrollToLoweronScrollToLower");
    dispatch({ type: 'Consignment/getPageGoods'});
  }
  useEffect(() => {
    dispatch({ type: 'Consignment/getSearchGoods' });
  },[])
  return (
    <View className='goodgoods-wrap'>
      <ScrollView scrollY scrollWithAnimation style={{ height: '100%' }} onScrollToLower={onScrollToLower}>
          <List />
      </ScrollView>
    </View>
  );
};
export default Consignment;
