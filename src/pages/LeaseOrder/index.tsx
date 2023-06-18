import Taro, { useState, useEffect, useDidShow, useRouter } from '@tarojs/taro';
import { View, Image, Text, Button } from '@tarojs/components';
import { AtCard, AtList, AtListItem, AtTag, AtButton, AtIcon, AtBadge, AtActionSheet, AtModal, AtModalHeader, AtModalContent, AtModalAction } from 'taro-ui'


import './index.scss';
import Tools from './Modules/OrderTools';
import Apply from './Modules/Apply';
import {orderDetail} from './services'

const img = "https://img11.360buyimg.com/babel/s700x360_jfs/t1/4776/39/2280/143162/5b9642a5E83bcda10/d93064343eb12276.jpg!q90!cc_350x180";

const LeaseOrder = () => {
    const router = useRouter();

    // 变量
    const [applyListStatus, setApplyListStatus] = useState(false);
    const [addToolStatus, setAddToolStatus] = useState(false);
    const [shareStatus, setShareStatus] = useState(false);
    const [uid, setUid] = useState(4);
    // 接口数据
    const [orderInfo, setOrderInfo] = useState<any>({});

    // 打开申请列表弹层
    const openApplyList = () => {
        setApplyListStatus(true);
    }
    const closeApplyList = () => {
        setApplyListStatus(false);
    }

    // 打开添加工具弹层
    const openAddTool = () => {
        setAddToolStatus(true);
    }
    const closeAddTool = () => {
        setAddToolStatus(false);
    }

    // 打开分享弹层
    const openShare = () => {
        setShareStatus(true);
    }
    const closeShare = () => {
        setShareStatus(false);
    }

    useDidShow(() => {
        // url参数
        // setOrderId(router.params.orderId);
        // 获取用户信息
        var value = Taro.getStorageSync('wxUserInfo'); 
        setUid(value.id)

        // 获取订单信息
        orderDetail({oid: router.params.orderId}).then((res)=>{
            // console.log("订单结果：", res)
            setOrderInfo(res);
        });  
    })

    return (
        <View className='LeaseOrder-warp'>
            <View className='LeaseOrder-title'>
                <View className='lease-before-icon'></View>确认订单
            </View>
            <View className='LeaseOrder-orderinfo'>
                <View className='order-info'>
                    <View className='image'>
                        <Image className='image-img' src={img} mode="aspectFit" />
                    </View>
                    <View className='text'>
                        <View className='title'>{orderInfo.prebook.etitle}-{orderInfo.prebook.eptitle}</View>
                        <View className='money'>金额：￥{orderInfo.prebook.epprice}*{orderInfo.prebook.duration/60}</View>
                    </View>
                </View>
                <View className='LeaseOrder-tools'>
                    <Tools name="押金" num="1" price={orderInfo.deposit}></Tools>
                    {orderInfo.prebook.tools.map((item, index) => (
                        <Tools key={index} name={"工具: "+item.title} num="1" price={item.price}></Tools>
                    ))}
                </View>
                <View className='LeaseOrder-countPrice'>
                    <Text>商品小计：<Text className='price'>￥{orderInfo.total}</Text></Text>
                </View>
            </View>
            <View className='LeaseOrder-sale'>
                <AtList hasBorder={false}>
                    <AtListItem hasBorder={false} title='会员优惠' extraText='暂无可用' arrow='right' />
                    {/* <AtListItem hasBorder={false} title='积分购买' extraText='暂无可用' arrow='right' /> */}
                </AtList>
            </View>
            {orderInfo.ostatus >= 1? (
            <View className='LeaseOrder-people'>
                <View className='start-people'>
                    <Text className='title'>发起人：</Text>张三
                </View>
                <View className='start-people'>
                    <Text className='title'>参与人：</Text>
                    <View className='join'>
                        <AtTag className='tag'>李四</AtTag>
                        <AtTag className='tag'>王五</AtTag>
                        <AtTag className='tag'>周六</AtTag>
                        <AtTag className='tag'>赵七</AtTag>
                        <AtTag className='tag'>李四</AtTag>
                        <AtTag className='tag'>王五</AtTag>
                        <AtTag className='tag'>周六</AtTag>
                        <AtTag className='tag'>赵七</AtTag>
                        <AtTag className='tag'>李四</AtTag>
                        <AtTag className='tag'>王五</AtTag>
                        <AtTag className='tag'>周六</AtTag>
                        <AtTag className='tag'>赵七</AtTag>
                    </View>
                </View>
            </View>
            ):''}

            {orderInfo.ostatus == 0? (
                <View className='LeaseOrder-footer'>
                    <View className='title'>订单金额：￥{orderInfo.totalpay}</View>
                    <AtButton className='sub-btn'  type='primary'>立即预约</AtButton>
                </View>
            
            ):''}

            {orderInfo.ostatus == 1 && uid!=orderInfo.uid? (
                <View className='LeaseOrder-footer-apply'>
                    <AtButton full={true} circle={true} type='primary'>申请加入</AtButton>
                </View>
            ):''}

            {orderInfo.ostatus == 1 && uid==orderInfo.uid? (
                <View className='LeaseOrder-footer'>
                    <View className='foot-btn-q'>
                        <AtBadge dot>
                            <AtButton size='small' full={true} circle={true} type='primary' onClick={openApplyList}>申请列表</AtButton>
                        </AtBadge>
                    </View>
                    <View className='foot-btn'>
                        <AtButton size='small' full={true} circle={true} type='primary' onClick={openAddTool}>增加工具箱</AtButton>
                    </View>
                    <View className='foot-btn-q'>
                        <AtButton size='small' full={true} circle={true} type='primary' onClick={openShare}>
                            <AtIcon value='share' size='20'></AtIcon>分享
                        </AtButton>
                    </View>
                </View>
            ):''}

            

            {/*  */}
            {/* 申请列表弹层 */}
            <AtModal isOpened={applyListStatus}>
                <AtModalHeader>申请列表</AtModalHeader>
                <AtModalContent>
                    <View className='apply-list'>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>
                        <Apply name='老六'></Apply>

                    </View>
                </AtModalContent>
                <AtModalAction> <Button onClick={closeApplyList}>取消</Button> </AtModalAction>
            </AtModal>

            {/* 添加工具弹窗 */}
            <AtModal isOpened={addToolStatus}>
                <AtModalHeader>添加工具</AtModalHeader>
                <AtModalContent>
                    <AtCard
                        className='LeaseOrder-tools'
                        note='小Tips'
                        extra='额外信息'
                        title='这是个标题'
                        thumb='http://www.logoquan.com/upload/list/20180421/logoquan15259400209.PNG'
                    >
                        这也是内容区 可以随意定义功能
                    </AtCard>
                    <AtCard
                        className='LeaseOrder-tools'
                        note='小Tips'
                        extra='额外信息'
                        title='这是个标题'
                        thumb='http://www.logoquan.com/upload/list/20180421/logoquan15259400209.PNG'
                    >
                        这也是内容区 可以随意定义功能
                    </AtCard>
                    <AtCard
                        className='LeaseOrder-tools'
                        note='小Tips'
                        extra='额外信息'
                        title='这是个标题'
                        thumb='http://www.logoquan.com/upload/list/20180421/logoquan15259400209.PNG'
                    >
                        这也是内容区 可以随意定义功能
                    </AtCard>
                    <AtCard
                        className='LeaseOrder-tools'
                        note='小Tips'
                        extra='额外信息'
                        title='这是个标题'
                        thumb='http://www.logoquan.com/upload/list/20180421/logoquan15259400209.PNG'
                    >
                        这也是内容区 可以随意定义功能
                    </AtCard>
                </AtModalContent>
                <AtModalAction> <Button onClick={closeAddTool}>取消</Button> </AtModalAction>
            </AtModal>

            {/* 分享弹窗 */}
            <AtActionSheet isOpened={shareStatus} cancelText='取消' title='分享' onClose={closeShare}>
                {/* <AtActionSheetItem> */}
                <View className='share'>
                    <AtButton type='primary' size='small'>分享到微信好友</AtButton>
                </View>
                <View className='share'>
                    <AtButton type='primary' size='small'>分享到社区</AtButton>
                </View>
                {/* </AtActionSheetItem> */}
            </AtActionSheet>
        </View>
    )
}

export default LeaseOrder;