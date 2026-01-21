// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  
  console.log('云函数被调用', event);
  
  // 示例：数据库操作
  const db = cloud.database();
  
  try {
    // 查询测试集合
    const testRes = await db.collection('test').limit(5).get();
    
    return {
      code: 0,
      message: '云函数调用成功',
      data: {
        openid: wxContext.OPENID,
        appid: wxContext.APPID,
        request: event,
        testCount: testRes.data.length
      }
    };
  } catch (err) {
    console.error('云函数执行出错', err);
    
    return {
      code: -1,
      message: '云函数执行失败',
      error: err.message
    };
  }
};
