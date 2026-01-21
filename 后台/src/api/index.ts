import request from '../utils/request'
import { Goods, Order, User, Category, Statistics } from '../types'

// 商品相关API
export const goodsApi = {
  // 获取商品列表
  getList: (params?: any) => {
    return request.get('/goods', { params })
  },

  // 获取商品详情
  getDetail: (id: string) => {
    return request.get(`/goods/${id}`)
  },

  // 创建商品
  create: (data: Partial<Goods>) => {
    return request.post('/goods', data)
  },

  // 更新商品
  update: (id: string, data: Partial<Goods>) => {
    return request.put(`/goods/${id}`, data)
  },

  // 删除商品
  delete: (id: string) => {
    return request.delete(`/goods/${id}`)
  },
}

// 订单相关API
export const orderApi = {
  // 获取订单列表
  getList: (params?: any) => {
    return request.get('/orders', { params })
  },

  // 获取订单详情
  getDetail: (id: string) => {
    return request.get(`/orders/${id}`)
  },

  // 更新订单状态
  updateStatus: (id: string, status: number) => {
    return request.put(`/orders/${id}/status`, { status })
  },

  // 订单发货
  ship: (id: string, trackingNumber: string) => {
    return request.put(`/orders/${id}/ship`, { trackingNumber })
  },
}

// 用户相关API
export const userApi = {
  // 获取用户列表
  getList: (params?: any) => {
    return request.get('/users', { params })
  },

  // 获取用户详情
  getDetail: (id: string) => {
    return request.get(`/users/${id}`)
  },

  // 更新用户信息
  update: (id: string, data: Partial<User>) => {
    return request.put(`/users/${id}`, data)
  },
}

// 分类相关API
export const categoryApi = {
  // 获取分类列表
  getList: (params?: any) => {
    return request.get('/categories', { params })
  },

  // 创建分类
  create: (data: Partial<Category>) => {
    return request.post('/categories', data)
  },

  // 更新分类
  update: (id: string, data: Partial<Category>) => {
    return request.put(`/categories/${id}`, data)
  },

  // 删除分类
  delete: (id: string) => {
    return request.delete(`/categories/${id}`)
  },
}

// 统计相关API
export const statisticsApi = {
  // 获取统计数据
  getData: () => {
    return request.get('/statistics')
  },
}
