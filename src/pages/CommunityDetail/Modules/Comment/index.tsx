import Taro, { Component, useState } from '@tarojs/taro';
import { View, Text, Image, RichText, Editor, Button } from '@tarojs/components';
import { AtAvatar, AtIcon, AtFloatLayout, AtTextarea, AtButton } from 'taro-ui'

import "taro-ui/dist/style/components/article.scss";

import './index.scss';

const Comment = () => {

    // 当前回复用户临时信息

    const [message, setMessage] = useState("这个是一级评论，这个是一级评论，这个是一级评论，这个是一级评论");

    const [atFloatLayoutStatus, setAtFloatLayoutStatus] = useState(false);
    const changeAtFloatLayoutStatus = (event) => {
        // console.log("changeAtFloatLayoutStatus:", event)

        setAtFloatLayoutStatus(atFloatLayoutStatus => event);
    }
    // 回复弹窗关闭事件
    const atFloatLayoutOnClose = () => {
        // 初始化当前回复用户临时信息
        console.log("回复弹窗关闭：初始化当前回复用户临时信息");
    }

    const [content, setContent] = useState<any>();
    const contentChange = (value, event) => {
        setContent(content => value);
    }

    const send = () => {
        console.log("send:", content)
    }

    return (
        <View className='index'>
            <View className='at-article comment'>
                <View className='comment-header'>
                    <View className='user'>
                        <AtAvatar circle image='https://jdc.jd.com/img/200' size='small'></AtAvatar>
                        <Text className='at-article__info nickname'>Nickname</Text>
                    </View>
                    <Text className='at-article__info comment-date'>2023-06-06 12:58:29</Text>
                </View>
                <View className='at-article__p level-1-comment'><b>微信用户: </b>{message}</View>
                <View className='at-article__p level-2-comment'>

                    <View><b>微信用户2: </b>dasdasdasdasdsa</View>
                    <View><b>微信用户2: </b>dasdasdasdasdsa</View>
                </View>
                <View className='reply'>
                    <View data-user={"微信用户"} onClick={changeAtFloatLayoutStatus}>
                        <AtIcon className='message-icon' value='message' size='17' color='#999'></AtIcon>
                        回复
                    </View>
                </View>
            </View>
            <View className='at-article comment'>
                <View className='comment-header'>
                    <View className='user'>
                        <AtAvatar circle image='https://jdc.jd.com/img/200' size='small'></AtAvatar>
                        <Text className='at-article__info nickname'>Nickname</Text>
                    </View>
                    <Text className='at-article__info comment-date'>2023-06-06 12:58:29</Text>
                </View>
                <View className='at-article__p level-1-comment'><b>微信用户: </b>{message}</View>
                <View className='at-article__p level-2-comment'>
                    <b>微信用户2: </b>dasdasdasdasdsa
                </View>
                <View className='reply'>
                    <View onClick={changeAtFloatLayoutStatus}>
                        <AtIcon className='message-icon' value='message' size='17' color='#999'></AtIcon>
                        回复
                    </View>
                </View>
            </View>
            <AtFloatLayout isOpened={atFloatLayoutStatus} onClose={atFloatLayoutOnClose} title="回复">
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
    );
}

export default Comment;