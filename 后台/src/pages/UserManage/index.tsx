import React, { useEffect, useState } from 'react'
import { Table, Avatar, Space, Tag, Input, Select } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { userApi } from '../../api'
import { User } from '../../types'

const { Search } = Input

const UserManage: React.FC = () => {
  const [userList, setUserList] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    loadUsers()
  }, [searchKeyword, statusFilter])

  const loadUsers = async () => {
    setLoading(true)
    try {
      const params: any = {}
      if (searchKeyword) {
        params.keyword = searchKeyword
      }
      if (statusFilter !== 'all') {
        params.status = statusFilter
      }
      const data = await userApi.getList(params)
      setUserList(data.list || [])
    } catch (error) {
      console.error('加载用户列表失败', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      title: '头像',
      dataIndex: 'avatar',
      width: 80,
      render: (avatar?: string) => (
        <Avatar src={avatar} icon={avatar ? undefined : <span>用户</span>} />
      ),
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      width: 120,
      render: (nickname?: string) => nickname || '未设置',
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      width: 130,
      render: (phone?: string) => phone || '-',
    },
    {
      title: '余额',
      dataIndex: 'balance',
      width: 100,
      render: (balance: number) => `¥${balance.toFixed(2)}`,
    },
    {
      title: '积分',
      dataIndex: 'points',
      width: 100,
    },
    {
      title: '优惠券',
      dataIndex: 'coupons',
      width: 100,
      render: (coupons: number) => (
        <Tag color="orange">{coupons}张</Tag>
      ),
    },
    {
      title: '注册时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: Date) => new Date(time).toLocaleString('zh-CN'),
    },
    {
      title: 'OpenID',
      dataIndex: '_openid',
      width: 200,
      ellipsis: true,
    },
  ]

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Search
            placeholder="搜索用户昵称或手机号"
            allowClear
            enterButton
            style={{ width: 300 }}
            onSearch={setSearchKeyword}
            prefix={<SearchOutlined />}
          />
          <Select
            defaultValue="all"
            style={{ width: 150 }}
            onChange={setStatusFilter}
          >
            <Select.Option value="all">全部状态</Select.Option>
            <Select.Option value="active">活跃</Select.Option>
            <Select.Option value="inactive">不活跃</Select.Option>
          </Select>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={userList}
        loading={loading}
        rowKey="_id"
        scroll={{ x: 1200 }}
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />
    </div>
  )
}

export default UserManage
