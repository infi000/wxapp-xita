import Taro from '@tarojs/taro';

import {ImgError} from '../static/images/index';

export function showErrorToast(msg) {
  console.log("msg",msg);
  Taro.showToast({
    title: msg||'错误',
    icon: 'none',
  })
}
export function showSuccessToast(msg) {
  Taro.showToast({
    title: msg,
    icon: 'success',
  })
}
export function showToast(msg) {
  Taro.showToast({
    title: msg,
    icon: 'none',
  })
}


export function redirect(url) {

  //判断页面是否需要登录
  if (false) {
    Taro.redirectTo({
      url: '/pages/auth/login/login'
    });
    return false;
  } else {
    Taro.redirectTo({
      url: url
    });
  }
}


export function isEmpty(params) {
  if(params === ''){
    return true
  }
  if(params === undefined){
    return true
  }
  if(params === null){
    return true
  }
  return false;
}

/**
 * 获取当前日期
 * @returns 
 */
export function currentDate() {
    var now = new Date();
    var year = now.getFullYear();     //获取完整的年份(4位,1970-????)
    var month = now.getMonth() + 1 < 10 ? '0' + (now.getMonth() + 1) : now.getMonth() + 1 ;     //获取当前月份(0-11,0代表1月)
    var day = now.getDate() < 10 ? '0' + now.getDate() : now.getDate();

    return year+"-"+month+"-"+day;
}
/**
 * 获取当前小时
 * @returns 
 */
export function currentHour() {
  var now = new Date();
  var hour = now.getHours()

  return hour;
}