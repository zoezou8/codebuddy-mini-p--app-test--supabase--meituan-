import axios from 'axios'
import { message } from 'antd'

// CloudBase环境配置
const ENV_ID = 'cloud1-1gcs61tp64834ac3'
const REGION = 'ap-shanghai'

// 创建axios实例
const request = axios.create({
  baseURL: `https://${ENV_ID}.${REGION}.tcb.qcloud.la`,
  timeout: 30000,
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 可以在这里添加token等认证信息
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code !== 0) {
      message.error(res.message || '请求失败')
      return Promise.reject(new Error(res.message || '请求失败'))
    }
    return res
  },
  (error) => {
    message.error(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default request
