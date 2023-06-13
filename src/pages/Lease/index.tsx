import Taro, { useState, useEffect, useRouter, useDidShow } from '@tarojs/taro';
import { View, Swiper, SwiperItem, Image, Picker } from '@tarojs/components';
import { AtList, AtListItem, AtInput, AtButton } from 'taro-ui'
import { useSelector, useDispatch } from '@tarojs/redux';


import './index.scss';
import LeaseRadio from './Modules/LeaseRadio';
import LeaseTools from './Modules/tools';
import Residue from './Modules/residue';

const img = "https://img11.360buyimg.com/babel/s700x360_jfs/t1/4776/39/2280/143162/5b9642a5E83bcda10/d93064343eb12276.jpg!q90!cc_350x180";
const Lease = () => {
    const router = useRouter();
    const { experimentsDetail } = useSelector((state) => state.goodsShow);
    const dispatch = useDispatch();

    const [id, setId] = useState(0); // 项目ID
    const [title, setTitle] = useState(''); // 标题
    const [swiperImg, setSwiperImg] = useState<any>([]); // 图片信息
    const [explain, setExplain] = useState(''); // 说明信息
    const [rooms, setRooms] = useState<any>([]); // 房间信息
    const [tools, setTools] = useState<any>([]); // 工具信息
    const [dateSel, setDateSel] = useState(''); // 选择的日期
    const [startTimeSel, setStartTimeSel] = useState(''); // 选择开始时间
    const [endTimeSel, setEndTimeSel] = useState(''); // 选择结束时间
    const [phone, setPhone] = useState(''); // 手机号
    const [remark, setRemark] = useState(''); // 备注信息

    const [residue, setResidue] = useState<any>([]); // 当日时间段剩余信息

    const [timerDesc, setTimerDesc] = useState('总计120分钟，请选择起始时间'); // 时间说明文案

    const getData = () => {
        // setTitle("实验项目内容标题");
        // setSwiperImg([img, img, img]);
        setExplain("实验押金：500元，使用后归还");
        setRooms([
            { name: '水晶', money: 800, timer: 120, status: 'LeaseRadio-warp' },
            { name: '木屋', money: 800, timer: 120, status: 'LeaseRadio-warp' },
            { name: '大床', money: 800, timer: 120, status: 'LeaseRadio-warp' },
            { name: '水晶', money: 800, timer: 120, status: 'LeaseRadio-warp' },
            { name: '木屋', money: 800, timer: 120, status: 'LeaseRadio-warp' },
            { name: '大床', money: 800, timer: 120, status: 'LeaseRadio-warp' }
        ]);

        setTools([
            { name: '水晶', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋1', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋2', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋3', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋4', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋5', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋6', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
            { name: '木屋7', pic: "https://storage.360buyimg.com/mtd/home/111543234387022.jpg", status: 'LeaseTools-warp' },
        ]);

        setResidue([
            { num: '余1', money: 800, timer: "7:00", status: 'Residue-warp' },
            { num: '余2', money: 800, timer: "9:00", status: 'Residue-warp' },
            { num: '余3', money: 800, timer: "11:00", status: 'Residue-warp' },
            { num: '余4', money: 800, timer: "13:00", status: 'Residue-warp' },
            { num: '余5', money: 800, timer: "15:00", status: 'Residue-warp' },
            { num: '余7', money: 800, timer: "17:00", status: 'Residue-warp' }
        ]);
    }

    // 选择房间
    const roomClick = (event) => {

        let index = event.currentTarget.dataset.index;
        console.log(index);
        const _rooms = [] as any[];
        for (let i = 0; i < rooms.length; i++) {
            if (i == index) {
                rooms[i].status = 'LeaseRadio-warp-selector';
            } else {
                rooms[i].status = 'LeaseRadio-warp';
            }
            _rooms.push(rooms[i])
        }

        setRooms([..._rooms]);
        console.log(rooms)
    }

    // 选择工具
    const toolsClick = (event) => {

        let index = event.currentTarget.dataset.index;
        console.log(index);
        const _tools = [] as any[];
        for (let i = 0; i < tools.length; i++) {
            if (i == index) {
                tools[i].status = 'LeaseTools-warp-selector';
            } else {
                tools[i].status = 'LeaseTools-warp';
            }
            _tools.push(tools[i])
        }

        setTools([..._tools]);
    }

     // 选择工具
     const residueClick = (event) => {

        let index = event.currentTarget.dataset.index;
        console.log(index);
        const _residue = [] as any[];
        for (let i = 0; i < residue.length; i++) {
            if (i == index) {
                residue[i].status = 'Residue-warp-selector';
            } else {
                residue[i].status = 'Residue-warp';
            }
            _residue.push(residue[i])
        }

        setTools([..._residue]);
    }

    // 选择预约日期
    const onDateChange = e => {
        setDateSel(e.detail.value)
    }
    // 选择预约时间
    const onStartTimeChange = e => {
        setStartTimeSel(e.detail.value)
    }
    const onEndTimeChange = e => {
        setEndTimeSel(e.detail.value)
    }

    // 预留信息
    const phoneChange = (value) => {
        setPhone(value);
        return value
    }
    const remarkChange = (value) => {
        setRemark(value);
        return value
    }

    // useEffect(() => {
    //     console.log("2345678",router.params)
    //     getData();
    //     setId(parseInt(router.params.id));
    //     setTitle(router.params.title);
    //     setSwiperImg(JSON.parse(router.params.swiper));
    // }, [])

    useDidShow(() => {
        const { params } = router;
        console.log("experimentsDetail:", params)
        const {eid} = params;
        dispatch({ type: 'lease/getExperimentDetail', payload: { eid } });
        // getData({eid,title, desc});
        console.log("experimentsDetail:", experimentsDetail)
    })

    return (
        <View className='lease-warp'>
            <View className='at-article lease-title'>
                <View className='at-article__h2'>
                    {experimentsDetail.title}
                </View>
            </View>
            <View>
                <Swiper
                    className='test-h'
                    indicatorColor='#999'
                    indicatorActiveColor='#333'
                    circular
                    indicatorDots
                    autoplay>
                    {swiperImg.map((item, index) => (
                        <SwiperItem key={index}>
                            <View className='demo-text-1'>
                                <Image className='lease-swiper-img' src={item.pic} mode="aspectFit" />
                            </View>
                        </SwiperItem>
                    ))}
                </Swiper>
            </View>
            <View className='at-article lease-explain'>
                <View className='at-article__info'>
                    {explain}
                </View>
            </View>
            <View className='at-article lease-title'>
                <View className='at-article__h2 lease-h2'>
                    <View className='lease-h2-icon'></View>房间
                </View>
                <View className='lease-rooms'>
                    {rooms.map((item, index) => (
                        <View key={index} onClick={roomClick} data-index={index}>
                            <LeaseRadio name={item.name} money={item.money} timer={item.timer} status={item.status}></LeaseRadio>
                        </View>
                    ))}
                </View>
            </View>

            <View className='at-article lease-title'>
                <View className='at-article__h2 lease-h2'>
                    <View className='lease-h2-icon'></View>工具套装
                </View>
                <View className='lease-rooms'>
                    {tools.map((item, index) => (
                        <View key={index} onClick={toolsClick} data-index={index}>
                            <LeaseTools name={item.name} pic={item.pic} status={item.status}></LeaseTools>
                        </View>
                    ))}
                </View>
            </View>
            <View className='at-article lease-title'>
                <View className='at-article__h2 lease-h2'>
                    <View className='lease-h2-icon'></View>预约时间
                </View>
                <View className='lease-rooms'>
                    <Picker className='lease-selector-date' mode='date' onChange={onDateChange}>
                        <AtList>
                            <AtListItem title='请选择预约日期' extraText={dateSel} />
                        </AtList>
                    </Picker>
                </View>
                <View className='lease-rooms'>
                    {residue.map((item, index) => (
                        <View key={index} onClick={residueClick} data-index={index}>
                            <Residue num={item.num} money={item.money} timer={item.timer} status={item.status}></Residue>
                        </View>
                    ))}
                </View>
                {/* <View className='lease-selector-timer'>
                    <View className='at-article lease-explain'>
                        <View className='at-article__info'>
                            {timerDesc}
                        </View>
                    </View>
                    <Picker className='lease-selector-date' mode='time' onChange={onStartTimeChange}>
                        <AtList>
                            <AtListItem title='请选择预约开始时间' extraText={startTimeSel} />
                        </AtList>
                    </Picker>
                    <Picker mode='time' onChange={onEndTimeChange}>
                        <AtList>
                            <AtListItem title='请选择预约结束时间' extraText={endTimeSel} />
                        </AtList>
                    </Picker>
                </View> */}
                <View className='at-article lease-title'>
                    <View className='at-article__h2 lease-h2'>
                        <View className='lease-h2-icon'></View>预留信息
                    </View>
                    <View className='lease-selector-timer'>
                        <AtInput
                            name='phone'
                            border={false}
                            title='手机号码'
                            type='phone'
                            placeholder='手机号码'
                            value={phone}
                            onChange={phoneChange}
                        />
                        <AtInput
                            name='remark'
                            title='备注'
                            type='text'
                            placeholder='请填写备注信息'
                            value={remark}
                            onChange={remarkChange}
                        />
                    </View>
                </View>
            </View>
            <View className='lease-sub-info'>
                <View className='title'>{title}</View>
                <AtButton className='sub-btn' type='primary'>提交</AtButton>
            </View>
        </View>
    );
}

export default Lease;