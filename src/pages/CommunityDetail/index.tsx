import Taro, { useState } from '@tarojs/taro';
import { View } from '@tarojs/components';
import { AtAvatar, AtIcon, AtFloatLayout, AtTextarea, AtButton } from 'taro-ui'


import './index.scss';
import Comment from './Modules/Comment';

const CommunityDetail = () => {

  const [title, setTitle] = useState("这里是文章标题");
  const [nickname, setNickname] = useState("昵称");
  const [articleDate, setArticleDate] = useState("2023-06-05");

  const [atFloatLayoutStatus, setAtFloatLayoutStatus] = useState(false);
  const changeAtFloatLayoutStatus = (status) => {
    setAtFloatLayoutStatus(atFloatLayoutStatus => status);
  }
  // 回复弹窗关闭事件
  const atFloatLayoutOnClose = () => {
    // 初始化当前回复用户临时信息
  }

  const [content, setContent] = useState<any>();
  const contentChange = (value, event) => {
    setContent(content => value);
  }

  const send = () => {
    console.log("send:", title, content)
  }

  return (
    <View className='index'>
      <View className='at-article article'>
        <View className='at-article__h1'>{title}</View>

        <View className='user'>
          <View className='avatar'>
            <AtAvatar circle image='https://jdc.jd.com/img/200'></AtAvatar>
          </View>
          <View className='at-article__info'>
            <View className='nickname'>{nickname}</View>
            <View className='article-date'>{articleDate}</View>
          </View>
        </View>

        <View className='at-article__p'>这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文这里是正文</View>
        <View className='reply'>
          <View onClick={changeAtFloatLayoutStatus}>
            <AtIcon className='message-icon' value='message' size='20' color='#999'></AtIcon>
            回复
          </View>
        </View>
      </View>
      <Comment></Comment>
      <AtFloatLayout isOpened={atFloatLayoutStatus} onClose={atFloatLayoutOnClose} title={"回复：" + nickname}>
        <View className='content'>
          <AtTextarea
            height={300}
            value={content}
            onChange={contentChange}
            maxLength={400}
            placeholder='请输入回复内容'
          />
        </View>
        <View className='send-btn'>
          <AtButton type='primary' onClick={send}>回复</AtButton>
        </View>
      </AtFloatLayout>
    </View>
  )
}

export default CommunityDetail;