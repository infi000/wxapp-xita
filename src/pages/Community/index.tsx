import Taro, { useState, useEffect,useDidShow } from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import { AtTabs, AtTabsPane, AtFab, AtToast } from 'taro-ui'

// import Recomend from './Modules/recomend';
import Recomend from './Modules/recomenda';

import './index.scss';

import { getChannel } from './services';


const Community = () => {

  const [loading, setLoading] = useState(false)

  const [currentChildTab, setCurrentChildTab] = useState(0);
  const [currentChildTabData, setCurrentChildTabData] = useState([]);

  const handleClickChildTab = (value) => {
    setCurrentChildTab(value);
  }

  const channel= () => {
    setLoading(true);
    getChannel().then((result) => {
      result = result.list;
      for (let index in result) {
        result[index]['title'] = result[index]['name'];
      }
      setCurrentChildTabData(result)
      setLoading(false);
    })
  }

  useEffect(() => {
    // channel();
  }, [currentChildTabData]);
  // useDidShow(()=>{
  //   console.log('123123123');
  //   channel();
  // })
useEffect(()=> {
  channel();
  console.log('useEffect');
},[])
  // useReachBottom(()=>{
  //   console.log("分页")
  // })

  // 发布新内容
  const dumpSendPage = () => {
    Taro.navigateTo({
      url: "/pages/Community/Add/index?cid="+currentChildTab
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
            <AtTabsPane key={item.id} current={currentChildTab} index={i}>
              <View style='font-size:18px; width: 100%; height: 100vh;overflow-y: auto;'>
                  <Recomend key={"Recomend_"+item.id} cid={item.id}></Recomend>
              </View>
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
      <AtToast isOpened={loading} text={"加载中"} icon="{icon}"></AtToast>
    </View>
  );
}

export default Community;