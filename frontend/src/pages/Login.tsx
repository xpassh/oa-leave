import React, { useState } from 'react'
import { Button, Form, Input, message } from 'antd'
import api from '../api'

export default function Login(){
  const [loading, setLoading] = useState(false)

  const onFinish = async (vals: any) => {
    setLoading(true)
    try{
      const res = await api.post('/auth/login', vals)
      const token = res.data.token
      localStorage.setItem('token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      message.success('Logged in')
    }catch(err){
      message.error('Login failed')
    }finally{setLoading(false)}
  }

  return (
    <Form onFinish={onFinish} style={{ maxWidth: 400 }}>
      <Form.Item name="username" rules={[{ required: true }]}>
        <Input placeholder="username" />
      </Form.Item>
      <Form.Item name="password" rules={[{ required: true }]}>
        <Input.Password placeholder="password" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>Login</Button>
      </Form.Item>
    </Form>
  )
}
