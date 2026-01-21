import React, { useEffect, useState } from 'react'
import { Card, Row, Col, Statistic } from 'antd'
import { ShoppingOutlined, ShoppingCartOutlined, UserOutlined, DollarOutlined } from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'
import { statisticsApi } from '../../api'
import { Statistics as StatisticsType } from '../../types'

const Dashboard: React.FC = () => {
  const [statistics, setStatistics] = useState<StatisticsType | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadStatistics()
  }, [])

  const loadStatistics = async () => {
    setLoading(true)
    try {
      const data = await statisticsApi.getData()
      setStatistics(data)
    } catch (error) {
      console.error('加载统计数据失败', error)
    } finally {
      setLoading(false)
    }
  }

  // 销售趋势图配置
  const salesChartOption = {
    title: {
      text: '销售趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: statistics?.dailySales?.map(item => item.date) || []
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '销售额',
        type: 'line',
        data: statistics?.dailySales?.map(item => item.amount) || [],
        smooth: true,
        itemStyle: {
          color: '#1890ff'
        }
      }
    ]
  }

  // 订单量图配置
  const ordersChartOption = {
    title: {
      text: '订单量',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: statistics?.dailySales?.map(item => item.date) || []
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '订单量',
        type: 'bar',
        data: statistics?.dailySales?.map(item => item.orders) || [],
        itemStyle: {
          color: '#52c41a'
        }
      }
    ]
  }

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card loading={loading}>
            <Statistic
              title="总订单数"
              value={statistics?.totalOrders || 0}
              prefix={<ShoppingCartOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card loading={loading}>
            <Statistic
              title="总销售额"
              value={statistics?.totalSales || 0}
              prefix={<DollarOutlined />}
              precision={2}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card loading={loading}>
            <Statistic
              title="用户总数"
              value={statistics?.totalUsers || 0}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card loading={loading}>
            <Statistic
              title="商品总数"
              value={statistics?.totalGoods || 0}
              prefix={<ShoppingOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="销售趋势" loading={loading}>
            <ReactECharts option={salesChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="订单量" loading={loading}>
            <ReactECharts option={ordersChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard
