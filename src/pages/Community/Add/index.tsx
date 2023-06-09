import Taro, { useState } from '@tarojs/taro';
import { View } from '@tarojs/components';
import { AtInput, AtTextarea, AtButton } from 'taro-ui'


import './index.scss';

const DetailAdd = () => {

    const [title, setTitle] = useState<any>();
    const titleChange = (value, event) => {
        setTitle(title=>value);
    }

    const [content, setContent] = useState<any>();
    const contentChange = (value, event) => {
        setContent(content=>value);
    }

    const send = () => {
        console.log("send:", title, content)
    }

    return (
        <View className='container'>
            <View className='title'>
                <AtInput
                    name='title'
                    type='text'
                    placeholder='请输入标题'
                    value={title}
                    onChange={titleChange}
                />
            </View>
            <View className='content'>
                <AtTextarea
                    height={800}
                    value={content}
                    onChange={contentChange}
                    maxLength={400}
                    placeholder='请输入文章内容'
                />
            </View>
            <View className='send-btn'>
                <AtButton type='primary' onClick={send}>发布</AtButton>
            </View>
        </View>
    );
}

export default DetailAdd;