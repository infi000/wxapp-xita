import { getWindowHeight } from '../utils/app';
import { getUserInfo, getMeInfo } from './services';

export default {
  namespace: 'main',
  state: {
    windowHeight:getWindowHeight(),
    isLogIn:false,
    wxUserInfo:{},
    openid:'',
    userInfo: {}
  },
  reducers: {
    updateIsLogIn: (state, {payload}) =>{
      state.isLogIn = payload;
    },
    updateWxUserInfo: (state, { payload }) => {
      state.wxUserInfo = payload;
    },
    updateOpenid: (state, { payload }) => {
      state.openid = payload;
    },
    updateUserInfo: (state, { payload }) => {
      state.userInfo = payload;
    },
  },
  effects: {
    *getUserInfo({}, { call, put, select }) {
      const res = yield call(getUserInfo);
      // const res2 = yield call(getMeInfo);
      yield put({ type: 'updateUserInfo', payload: {...res} });
    },
  }
};
