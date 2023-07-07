import Taro, { useState, useEffect,useDidShow } from '@tarojs/taro';
import { View, Text, Image } from '@tarojs/components';
import { AtTabs, AtTabsPane, AtFab } from 'taro-ui'

import './index.scss';
import "taro-ui/dist/style/components/fab.scss";
import "taro-ui/dist/style/components/icon.scss";
import { getChannel } from './services';
import Recomend from './Modules/recomenda';

import {csend } from '@/static/images';

const Community = () => {

  const [currentChildTab, setCurrentChildTab] = useState(0);
  const [currentChildTabData, setCurrentChildTabData] = useState<any>([]);

  const handleClickChildTab = (value) => {
    setCurrentChildTab(value);
  }

  const channel= () => {
    getChannel().then((result) => {
      result = result.list;
      for (let index in result) {
        result[index]['title'] = result[index]['name'];
      }
      setCurrentChildTabData(result)
    })
  }
  useEffect(()=> {
    channel();
    console.log('useEffect');
  },[])
  // useDidShow(()=>{
  //   channel();
  // })
  // 发布新内容
  const dumpSendPage = () => {
    let cid = currentChildTabData[currentChildTab].id;
    Taro.navigateTo({
      url: "/pages/Community/Add/index?cid="+cid
    });
  }

  return (
    <View className='comunity-warp'>
      <View className='header'>
        <AtTabs
          current={currentChildTab}
          scroll
          tabList={currentChildTabData}
          onClick={handleClickChildTab}>
             {currentChildTabData.map((item,i)=>(
            <AtTabsPane class='community-font-color' key={item.id} current={currentChildTab} index={i}>
              {/* <View > */}
                  <Recomend key={"Recomend_"+item.id} cid={item.id}></Recomend>
              {/* </View> */}
            </AtTabsPane>
          ))}
        </AtTabs>
      </View>
      <View className='content'>
     
      </View>
      <View className='fab-btn'>
        <AtFab onClick={dumpSendPage}>
          {/* <Text className='at-fab__icon at-icon at-icon-add'></Text> */}
          <Image src={csend} style={"width:30px;height:31px"}></Image>
        </AtFab>
      </View>
    </View>
  );
}

export default Community;