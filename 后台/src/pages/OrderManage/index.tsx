import React, { useEffect, useState } from 'react'
import { Table, Tag, Space, Modal, Form, Input, Button, Select, Descriptions } from 'antd'
import { SearchOutlined, EyeOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { orderApi } from '../../api'
import { Order } from '../../types'

const OrderManage: React.FC = () => {
  const [orderList, setOrderList] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null)
  const [statusFilter, setStatusFilter] = useState<number | null>(null)

  useEffect(() => {
    loadOrders()
  }, [statusFilter])

  const loadOrders = async () => {
    setLoading(true)
    try {
      const params = statusFilter !== null ? { status: statusFilter } : {}
      const data = await orderApi.getList(params)
      setOrderList(data.list || [])
    } catch (error) {
      console.error('加载订单列表失败', error)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetail = async (orderId: string) => {
    try {
      const order = await orderApi.getDetail(orderId)
      setCurrentOrder(order)
      setDetailVisible(true)
    } catch (error) {
      console.error('加载订单详情失败', error)
    }
  }

  const handleUpdateStatus = async (orderId: string, status: number) => {
    Modal.confirm({
      title: '确认操作',
      content: '确定要更新订单状态吗？',
      onOk: async () => {
        try {
          await orderApi.updateStatus(orderId, status)
          Modal.success({
            title: '操作成功',
            content: '订单状态已更新',
          })
          loadOrders()
        } catch (error) {
          Modal.error({
            title: '操作失败',
            content: '更新订单状态失败',
          })
        }
      },
    })
  }

  const orderStatusMap: Record<number, { text: string; color: string }> = {
    0: { text: '待付款', color: 'orange' },
    1: { text: '已付款', color: 'blue' },
    2: { text: '已发货', color: 'purple' },
    3: { text: '已收货', color: 'green' },
    4: { text: '已退款', color: 'default' },
    5: { text: '已取消', color: 'default' },
  }

  const columns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      width: 180,
    },
    {
      title: '收货人',
      dataIndex: 'receiverName',
      width: 100,
    },
    {
      title: '联系电话',
      dataIndex: 'receiverPhone',
      width: 130,
    },
    {
      title: '订单金额',
      dataIndex: 'totalAmount',
      width: 100,
      render: (amount: number) => `¥${amount.toFixed(2)}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status: number) => (
        <Tag color={orderStatusMap[status]?.color}>
          {orderStatusMap[status]?.text}
        </Tag>
      ),
    },
    {
      title: '支付方式',
      dataIndex: 'paymentMethod',
      width: 100,
      render: (method: string) => {
        const map: Record<string, string> = {
          wechat: '微信支付',
          alipay: '支付宝',
        }
        return map[method] || method
      },
    },
    {
      title: '下单时间',
      dataIndex: 'createTime',
      width: 160,
      render: (time: Date) => new Date(time).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 200,
      render: (_: any, record: Order) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record._id)}
          >
            详情
          </Button>
          {record.status === 1 && (
            <Button
              type="link"
              icon={<CheckCircleOutlined />}
              onClick={() => handleUpdateStatus(record._id, 2)}
            >
              发货
            </Button>
          )}
          {record.status === 2 && (
            <Button
              type="link"
              icon={<CheckCircleOutlined />}
              onClick={() => handleUpdateStatus(record._id, 3)}
            >
              确认收货
            </Button>
          )}
          {record.status === 0 && (
            <Button
              type="link"
              danger
              icon={<CloseCircleOutlined />}
              onClick={() => handleUpdateStatus(record._id, 5)}
            >
              取消
            </Button>
          )}
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Select
            placeholder="筛选订单状态"
            style={{ width: 200 }}
            allowClear
            onChange={(value) => setStatusFilter(value)}
          >
            <Select.Option value={0}>待付款</Select.Option>
            <Select.Option value={1}>已付款</Select.Option>
            <Select.Option value={2}>已发货</Select.Option>
            <Select.Option value={3}>已收货</Select.Option>
            <Select.Option value={4}>已退款</Select.Option>
            <Select.Option value={5}>已取消</Select.Option>
          </Select>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={orderList}
        loading={loading}
        rowKey="_id"
        scroll={{ x: 1200 }}
      />

      <Modal
        title="订单详情"
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailVisible(false)}>
            关闭
          </Button>,
        ]}
        width={800}
      >
        {currentOrder && (
          <Descriptions bordered column={2}>
            <Descriptions.Item label="订单号" span={2}>
              {currentOrder.orderNo}
            </Descriptions.Item>
            <Descriptions.Item label="订单金额" span={2}>
              ¥{currentOrder.totalAmount.toFixed(2)}
            </Descriptions.Item>
            <Descriptions.Item label="实付金额" span={2}>
              ¥{currentOrder.payAmount.toFixed(2)}
            </Descriptions.Item>
            <Descriptions.Item label="优惠金额" span={2}>
              ¥{currentOrder.discountAmount.toFixed(2)}
            </Descriptions.Item>
            <Descriptions.Item label="订单状态">
              <Tag color={orderStatusMap[currentOrder.status]?.color}>
                {orderStatusMap[currentOrder.status]?.text}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="支付方式">
              {currentOrder.paymentMethod === 'wechat' ? '微信支付' : '支付宝'}
            </Descriptions.Item>
            <Descriptions.Item label="收货人">
              {currentOrder.receiverName}
            </Descriptions.Item>
            <Descriptions.Item label="联系电话">
              {currentOrder.receiverPhone}
            </Descriptions.Item>
            <Descriptions.Item label="收货地址" span={2}>
              {currentOrder.receiverAddress}
            </Descriptions.Item>
            <Descriptions.Item label="下单时间" span={2}>
              {new Date(currentOrder.createTime).toLocaleString('zh-CN')}
            </Descriptions.Item>
            {currentOrder.payTime && (
              <Descriptions.Item label="付款时间" span={2}>
                {new Date(currentOrder.payTime).toLocaleString('zh-CN')}
              </Descriptions.Item>
            )}
            {currentOrder.remark && (
              <Descriptions.Item label="备注" span={2}>
                {currentOrder.remark}
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default OrderManage
