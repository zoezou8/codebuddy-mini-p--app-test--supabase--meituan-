// 商品类型
export interface Goods {
  _id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  categoryId: string
  stock: number
  status: number
  isSpecialOffer: boolean
  sales: number
  monthlySales?: number
  specs?: Spec[]
  createTime: Date
}

export interface Spec {
  name: string
  options: string[]
}

// 订单类型
export interface Order {
  _id: string
  orderNo: string
  status: number
  totalAmount: number
  payAmount: number
  discountAmount: number
  paymentMethod: string
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  items: OrderItem[]
  remark?: string
  createTime: Date
  payTime?: Date
  updateTime?: Date
}

export interface OrderItem {
  goodsId: string
  goodsName: string
  goodsImage: string
  specs: Record<string, any>
  price: number
  quantity: number
  amount: number
}

// 用户类型
export interface User {
  _id: string
  _openid: string
  nickname?: string
  avatar?: string
  phone?: string
  balance: number
  points: number
  coupons: number
  createTime: Date
}

// 分类类型
export interface Category {
  _id: string
  name: string
  icon?: string
  sort: number
  status: number
  createTime: Date
}

// 统计数据类型
export interface Statistics {
  totalOrders: number
  totalSales: number
  totalUsers: number
  totalGoods: number
  dailySales: DailySale[]
}

export interface DailySale {
  date: string
  amount: number
  orders: number
}
