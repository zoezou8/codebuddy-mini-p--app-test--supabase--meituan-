import React, { useEffect, useState } from 'react'
import { Table, Button, Space, Modal, Form, Input, InputNumber, Upload, message, Image, Tag } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { goodsApi } from '../../api'
import { Goods } from '../../types'

const GoodsManage: React.FC = () => {
  const [goodsList, setGoodsList] = useState<Goods[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingGoods, setEditingGoods] = useState<Goods | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    loadGoods()
  }, [])

  const loadGoods = async () => {
    setLoading(true)
    try {
      const data = await goodsApi.getList()
      setGoodsList(data.list || [])
    } catch (error) {
      message.error('加载商品列表失败')
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingGoods(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = (record: Goods) => {
    setEditingGoods(record)
    form.setFieldsValue(record)
    setModalVisible(true)
  }

  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该商品吗？',
      onOk: async () => {
        try {
          await goodsApi.delete(id)
          message.success('删除成功')
          loadGoods()
        } catch (error) {
          message.error('删除失败')
        }
      },
    })
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (editingGoods) {
        await goodsApi.update(editingGoods._id, values)
        message.success('更新成功')
      } else {
        await goodsApi.create(values)
        message.success('创建成功')
      }
      setModalVisible(false)
      loadGoods()
    } catch (error) {
      message.error('提交失败')
    }
  }

  const columns = [
    {
      title: '商品图片',
      dataIndex: 'image',
      width: 100,
      render: (image: string) => <Image src={image} width={80} height={80} />,
    },
    {
      title: '商品名称',
      dataIndex: 'name',
      width: 200,
    },
    {
      title: '价格',
      dataIndex: 'price',
      width: 100,
      render: (price: number) => `¥${price.toFixed(2)}`,
    },
    {
      title: '原价',
      dataIndex: 'originalPrice',
      width: 100,
      render: (price?: number) => price ? `¥${price.toFixed(2)}` : '-',
    },
    {
      title: '库存',
      dataIndex: 'stock',
      width: 100,
    },
    {
      title: '销量',
      dataIndex: 'sales',
      width: 100,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status: number) => (
        <Tag color={status === 1 ? 'green' : 'red'}>
          {status === 1 ? '上架' : '下架'}
        </Tag>
      ),
    },
    {
      title: '特惠',
      dataIndex: 'isSpecialOffer',
      width: 80,
      render: (isSpecial: boolean) => (
        <Tag color={isSpecial ? 'orange' : 'default'}>
          {isSpecial ? '是' : '否'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      fixed: 'right',
      width: 150,
      render: (_: any, record: Goods) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record._id)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加商品
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={goodsList}
        loading={loading}
        rowKey="_id"
        scroll={{ x: 1200 }}
      />

      <Modal
        title={editingGoods ? '编辑商品' : '添加商品'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="商品名称"
            rules={[{ required: true, message: '请输入商品名称' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="description"
            label="商品描述"
            rules={[{ required: true, message: '请输入商品描述' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item
            name="price"
            label="价格"
            rules={[{ required: true, message: '请输入价格' }]}
          >
            <InputNumber min={0} precision={2} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="originalPrice" label="原价">
            <InputNumber min={0} precision={2} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="stock"
            label="库存"
            rules={[{ required: true, message: '请输入库存' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="isSpecialOffer" valuePropName="checked" initialValue={false}>
            <input type="checkbox" /> 特惠商品
          </Form.Item>

          <Form.Item name="status" label="状态" initialValue={1}>
            <select style={{ width: '100%', padding: '8px' }}>
              <option value={1}>上架</option>
              <option value={0}>下架</option>
            </select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default GoodsManage
