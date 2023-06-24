import Taro, { useState, useEffect, useDidShow, useRouter, useShareAppMessage } from '@tarojs/taro';
import { View, Image, Text, Button, ScrollView } from '@tarojs/components';
import { AtRadio, AtList, AtListItem, AtTag, AtButton, AtIcon, AtBadge, AtActionSheet, AtModal, AtModalHeader, AtModalContent, AtModalAction } from 'taro-ui'


import './index.scss';
import Tools from './Modules/OrderTools';
import Apply from './Modules/Apply';
import { orderDetail, applyJoin, applyJoinList, applyCheckPass, applyCheckUnPass } from './services'
import { sendContent } from '../Community/Add/services';
import { getToolsService } from '../Lease/services';

const img = "https://img11.360buyimg.com/babel/s700x360_jfs/t1/4776/39/2280/143162/5b9642a5E83bcda10/d93064343eb12276.jpg!q90!cc_350x180";

const LeaseOrder = () => {
    const router = useRouter();

    // 变量
    const [applyListStatus, setApplyListStatus] = useState(false);
    const [addToolStatus, setAddToolStatus] = useState(false);
    const [shareStatus, setShareStatus] = useState(false);
    const [uid, setUid] = useState(4);
    const [selectTool, setSelectTool] = useState<any>();
    const [pageType, setPageType] = useState<any>(0);
    // 接口数据
    const [orderInfo, setOrderInfo] = useState<any>({});
    const [applyList, setApplyList] = useState<any>([]);
    const [tools, setTools] = useState<any>([]);

    // 打开申请列表弹层
    const openApplyList = () => {
        // 审核通过订单获取申请列表数据
        applyJoinList({ bid: orderInfo.bid }).then((result) => {
            console.log("申请预约列表：", result);
            setApplyList(result.prebookusers);
        })

        setApplyListStatus(true);
    }
    const closeApplyList = () => {
        setApplyListStatus(false);
    }

    // 打开添加工具弹层
    const openAddTool = () => {
        getToolsService().then((res) => {
            console.log("工具箱列表：", res)
            let _tools = [] as any
            for(let i=0; i<res.toolboxs.length; i++){
                _tools.push({value: res.toolboxs[i].id, label: res.toolboxs[i].title, desc:res.toolboxs[i].des})
            }
            setTools(_tools);
        });
        setAddToolStatus(true);
    }
    const closeAddTool = () => {
        setAddToolStatus(false);
    }
    // 选择工具
    const selectToolFunc = (value) => {
        console.log("选择的工具：", value);
        setSelectTool(value);
    }
    // TODO 支付新加工具钱
    const payToolMyPrice = () =>{
        console.log("选择的工具：", selectTool);
        
        console.log("支付")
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
        setPageType(router.params.pageType?router.params.pageType:0);
        // 获取用户信息
        var value = Taro.getStorageSync('wxUserInfo');
        console.log("222222222", value);
        setUid(value.id)

        // 获取订单信息 router.params.orderId
        orderDetail({ oid: router.params.orderId }).then((res) => {
            setOrderInfo(res);
        });

    })

    // 申请加入
    const applyJoinFunc = () => {
        applyJoin({ bid: orderInfo.bid }).then((res) => {
            Taro.showToast({
                title: '申请成功',
                icon: 'success',
                duration: 2000
            })
        })
    }

    const pass = (event) => {
        console.log(event)
        let jid = event.currentTarget.dataset.jid;
        applyCheckPass({ jid: jid }).then((res) => {
            Taro.showToast({
                title: '成功',
                icon: 'success',
                duration: 2000
            })
        })
        closeApplyList();
    }

    const unpass = (event) => {
        console.log(event)
        let jid = event.currentTarget.dataset.jid;
        applyCheckUnPass({ jid: jid }).then((res) => {
            Taro.showToast({
                title: '成功',
                icon: 'success',
                duration: 2000
            })
        })
        closeApplyList();
    }
    useShareAppMessage((res) => {
        console.log('拦截转发', res)
        if (res.from === 'button') {
            // 来自页面内转发按钮
            console.log(res.target)
        }
        return {
            title: orderInfo.prebook.etitle,
            path: '/pages/LeaseOrder/index?orderId=' + router.params.orderId,
            imageUrl: img
        }
    })

    // 发帖
    const shareCommunity = async () => {

        let ret = {
            community_id: 13,
            title: orderInfo.prebook.etitle,
            content: '预约邀请分享',
            image: '/pages/LeaseOrder/index?orderId=' + router.params.orderId,
        };

        // 获取文件地址后，提交后台
        let sendRes = await sendContent(ret);
        if (sendRes) {
            Taro.showToast({
                title: '发布成功',
                duration: 2000,
                icon: 'success',
                mask: true,
            })

        } else {
            Taro.showToast({
                title: '发布失败',
                duration: 2000,
                icon: 'success',
                mask: true,
            })
        }
    }

    return (
        <View className='LeaseOrder-warp'>
            <View className='LeaseOrder-title'>
                <View className='lease-before-icon'></View>
                {pageType == 0?'确认订单':'订单信息'}
            </View>
            <View className='LeaseOrder-orderinfo'>
                <View className='order-info'>
                    <View className='image'>
                        <Image className='image-img' src={orderInfo.prebook.thumbinal} mode="aspectFit" />
                    </View>
                    <View className='text'>
                        <View className='title'>{orderInfo.prebook.etitle}-{orderInfo.prebook.eptitle}</View>
                        <View className='money'>金额：￥{orderInfo.prebook.epprice}*{orderInfo.prebook.duration / 60}</View>
                    </View>
                </View>
                <View className='LeaseOrder-tools'>
                    <Tools name="项目" num={orderInfo.prebook.duration / 60} price={orderInfo.deposit*orderInfo.prebook.duration / 60}></Tools>
                    {orderInfo.prebook.tools.map((item, index) => (
                        <Tools key={index} name={"工具押金: " + item.title} num="1" price={item.price}></Tools>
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
            {/*  TODO ostatus >= 1  */}
            {orderInfo.ostatus >= 0 ? (
                <View className='LeaseOrder-people'>
                    <View className='start-people'>
                        <Text className='title'>发起人：</Text>{orderInfo.uname}
                    </View>
                    <View className='start-people'>
                        <Text className='title'>参与人：</Text>
                        <View className='join'>
                            {orderInfo.prebook.prebookusers.map((item, index) => (
                                item.vstatus == 1 ? (
                                    <AtTag key={index} className='tag'>{item.uname}</AtTag>
                                ) : ''
                            ))}
                        </View>
                    </View>
                </View>
            ) : ''}

            {/* TODO ostatus=0 */}
            {orderInfo.ostatus == 0 && pageType == 0 ? (
                <View className='LeaseOrder-footer'>
                    <View className='title'>订单金额：￥{orderInfo.totalpay}</View>
                    <AtButton className='sub-btn' type='primary'>立即预约</AtButton>
                </View>

            ) : ''}
            {/* TODO ostatus=1 */}
            {orderInfo.ostatus == 1 && uid != orderInfo.uid && pageType == 0 ? (
                <View className='LeaseOrder-footer-apply'>
                    <AtButton full={true} circle={true} onClick={applyJoinFunc} type='primary'>申请加入</AtButton>
                </View>
            ) : ''}

            {orderInfo.ostatus == 1 && uid==orderInfo.uid  && pageType == 0? (
            <View className='LeaseOrder-footer'>
                <View className='foot-btn-q'>
                    <AtBadge >
                        {/* dot */}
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
            <AtModal isOpened={applyListStatus} onClose={closeApplyList}>
                <AtModalHeader>申请列表</AtModalHeader>
                <AtModalContent>
                    <View className='apply-list'>
                        {applyList.map((item, index) => (
                            item.vstatus == 0 ? (
                                <Apply key={index} jid={item.id} pass={pass} unpass={unpass} name={item.uname}></Apply>
                            ) : ''
                        ))}

                    </View>
                </AtModalContent>
                <AtModalAction> <Button onClick={closeApplyList}>取消</Button> </AtModalAction>
            </AtModal>

            {/* 添加工具弹窗 */}
            <AtModal isOpened={addToolStatus} onClose={closeAddTool}>
                <AtModalHeader>添加工具</AtModalHeader>
                <AtModalContent>
                    <AtList>
                    {tools.map((item, index) => (
                        <AtRadio
                            options={tools}
                            value={selectTool}
                            onClick={selectToolFunc}
                        />
                    ))}
                        
                        

                    </AtList>
                </AtModalContent>
                <AtModalAction> <Button onClick={closeAddTool}>取消</Button> <Button onClick={payToolMyPrice}>确定</Button></AtModalAction>
            </AtModal>

            {/* 分享弹窗 */}
            <AtActionSheet isOpened={shareStatus} cancelText='取消' title='分享' onClose={closeShare}>
                {/* <AtActionSheetItem> */}
                <View className='share'>
                    <Button type='primary' size='mini' openType={"share"}>分享微信好友</Button>
                </View>
                <View className='share'>
                    <Button type='default' size='mini' onClick={shareCommunity}>分享我的社区</Button>
                </View>
                {/* </AtActionSheetItem> */}
            </AtActionSheet>
        </View>
    )
}

export default LeaseOrder;