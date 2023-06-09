import Taro, { useState, useReachBottom, useEffect,useDidShow } from '@tarojs/taro';
import { View, Text, ScrollView } from '@tarojs/components';
import { AtTabs, AtTabsPane, AtFab } from 'taro-ui'

import Recomend from './Modules/recomend';

import './index.scss';
import { getChannel } from './services';

const Community = () => {
  const state = {
    currentChildTab: 0,
  };

  const [currentChildTab, setCurrentChildTab] = useState(state.currentChildTab);
  const [currentChildTabData, setCurrentChildTabData] = useState([]);

  const handleClickChildTab = (value) => {
    setCurrentChildTab(value);
  }

  const channel= async() => {
    await getChannel().then((result) => {
      for (let index in result) {
        result[index]['title'] = result[index]['name'];
      }
      setCurrentChildTabData(result)
    })
  }

  useEffect(() => {
    // channel();
  }, [currentChildTabData]);
  useDidShow(()=>{
    channel();
  })

  // 发布新内容
  const dumpSendPage = () => {
    Taro.navigateTo({
      url: "/pages/Community/Add/index"
    });
  }

  return (
    <View className='index'>
      <View className='header'>
        <AtTabs
          current={currentChildTab}
          scroll
          tabList={currentChildTabData}
          onClick={handleClickChildTab}>
             {currentChildTabData.map((item,i)=>(
            <AtTabsPane key={item.id} current={currentChildTab} index={i}>
              {/* <View key={"View_"+item.id} style='font-size:18px; width: 100%; overflow: hidden;'> */}
                <ScrollView key={"ScrollView_"+item.id}>
                  <Recomend key={"Recomend_"+item.id} cid={item.id}></Recomend>
                </ScrollView>
              {/* </View> */}
            </AtTabsPane>
          ))}
        </AtTabs>
      </View>
      <View className='content'>
     
      </View>
      <View className='fab-btn'>
        <AtFab onClick={dumpSendPage}>
          <Text className='at-fab__icon at-icon at-icon-add'></Text>
        </AtFab>
      </View>

    </View>
  );
}

export default Community;