import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from 'antd'
import MainLayout from './components/Layout/MainLayout'
import Dashboard from './pages/Dashboard'
import GoodsManage from './pages/GoodsManage'
import OrderManage from './pages/OrderManage'
import UserManage from './pages/UserManage'

const { Content } = Layout

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <MainLayout>
          <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/goods" element={<GoodsManage />} />
              <Route path="/orders" element={<OrderManage />} />
              <Route path="/users" element={<UserManage />} />
            </Routes>
          </Content>
        </MainLayout>
      </Layout>
    </BrowserRouter>
  )
}

export default App
